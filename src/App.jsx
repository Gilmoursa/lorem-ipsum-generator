import { useState, useCallback } from "react";
import { wordBanks, generate } from "./data/wordBanks";
import "./App.css";

const THEMES = Object.keys(wordBanks);
const TYPES = [
  { value: "paragraphs", label: "Paragraphs" },
  { value: "sentences", label: "Sentences" },
  { value: "words", label: "Words" },
];

const TYPE_LIMITS = {
  paragraphs: { min: 1, max: 20, default: 3 },
  sentences: { min: 1, max: 50, default: 5 },
  words: { min: 10, max: 500, default: 50 },
};

export default function App() {
  const [theme, setTheme] = useState("classic");
  const [type, setType] = useState("paragraphs");
  const [count, setCount] = useState(3);
  const [classicOpening, setClassicOpening] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [output, setOutput] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleTypeChange = (newType) => {
    setType(newType);
    setCount(TYPE_LIMITS[newType].default);
    setOutput(null);
  };

  const handleGenerate = useCallback(() => {
    const result = generate({ theme, type, count, classicOpening });
    setOutput(result);
    setCopied(false);
  }, [theme, type, count, classicOpening]);

  const handleCopy = useCallback(() => {
    const text = Array.isArray(output) ? output.join("\n\n") : output;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [output]);

  const limits = TYPE_LIMITS[type];
  const outputText = Array.isArray(output) ? output : output ? [output] : null;

  return (
    <div className={`app${darkMode ? " dark" : ""}`}>
      <header className="header">
        <div className="header-inner">
          <h1 className="title">Lorem Ipsum Generator</h1>
          <button
            className="dark-toggle"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Toggle dark mode"
            title={darkMode ? "Light mode" : "Dark mode"}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
        <p className="subtitle">Generate placeholder text in any style</p>
      </header>

      <main className="main">
        <section className="controls">
          <div className="control-group">
            <label className="control-label">Theme</label>
            <div className="button-row">
              {THEMES.map((t) => (
                <button
                  key={t}
                  className={`pill${theme === t ? " active" : ""}`}
                  onClick={() => setTheme(t)}
                >
                  {wordBanks[t].name}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label className="control-label">Generate</label>
            <div className="button-row">
              {TYPES.map(({ value, label }) => (
                <button
                  key={value}
                  className={`pill${type === value ? " active" : ""}`}
                  onClick={() => handleTypeChange(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group count-group">
            <label className="control-label" htmlFor="count-input">
              Count: <strong>{count}</strong>
            </label>
            <div className="count-row">
              <input
                id="count-input"
                type="range"
                min={limits.min}
                max={limits.max}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="slider"
              />
              <input
                type="number"
                min={limits.min}
                max={limits.max}
                value={count}
                onChange={(e) => {
                  const v = Math.min(limits.max, Math.max(limits.min, Number(e.target.value)));
                  setCount(v);
                }}
                className="count-number"
              />
            </div>
          </div>

          <div className="control-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={classicOpening}
                onChange={(e) => setClassicOpening(e.target.checked)}
              />
              Start with &ldquo;Lorem ipsum dolor sit amet&hellip;&rdquo;
            </label>
          </div>

          <button className="generate-btn" onClick={handleGenerate}>
            Generate
          </button>
        </section>

        {outputText && (
          <section className="output-section">
            <div className="output-header">
              <span className="output-meta">
                {count} {type} &middot; {wordBanks[theme].name}
              </span>
              <button className={`copy-btn${copied ? " copied" : ""}`} onClick={handleCopy}>
                {copied ? "Copied!" : "Copy to clipboard"}
              </button>
            </div>
            <div className="output-text">
              {outputText.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <p>
          Built by <strong>Austin Gilmour</strong> &mdash; open source on{" "}
          <a
            href="https://github.com/Gilmoursa/lorem-ipsum-generator"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
