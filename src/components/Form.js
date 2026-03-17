import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = process.env.REACT_APP_API_URL;

const Form = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef(null);

  // Auto-scroll to result when it appears
  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      toast.error("Please enter some text first.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const { data } = await axios.post(`${API_URL}/api/ask-ai`, { prompt });
      setResult(data.reply);
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setPrompt("");
    setResult("");
  };

  // Markdown-style formatter
  const formatResult = (text) => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements = [];
    let listBuffer = [];

    const flushList = (key) => {
      if (!listBuffer.length) return;
      elements.push(
        <ul
          key={`ul-${key}`}
          style={{ paddingLeft: "1.25rem", marginBottom: "0.75rem" }}
        >
          {listBuffer.map((item, i) => (
            <li key={i} style={{ marginBottom: "0.3rem", color: "#334155" }}>
              {item}
            </li>
          ))}
        </ul>,
      );
      listBuffer = [];
    };

    const renderInline = (line, key) => {
      if (!line.includes("**") && !line.includes("`")) return line;
      const parts = line.split(/(\*\*.*?\*\*|`[^`]+`)/g);
      return parts.map((part, i) => {
        if (/^\*\*(.*)\*\*$/.test(part))
          return (
            <strong key={i} style={{ color: "#0f172a" }}>
              {part.replace(/\*\*/g, "")}
            </strong>
          );
        if (/^`[^`]+`$/.test(part))
          return (
            <code
              key={i}
              style={{
                background: "#f1f5f9",
                color: "#5382ff",
                borderRadius: 5,
                padding: "0.1rem 0.35rem",
                fontSize: "0.85em",
                fontFamily: "monospace",
              }}
            >
              {part.replace(/`/g, "")}
            </code>
          );
        return part;
      });
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();

      if (!trimmed) {
        flushList(idx);
        return;
      }

      // Headings
      if (/^#+\s/.test(trimmed)) {
        flushList(idx);
        const level = trimmed.match(/^#+/)[0].length;
        const content = trimmed.replace(/^#+\s*/, "");
        const sizes = { 1: "1.2rem", 2: "1.05rem", 3: "0.95rem" };
        elements.push(
          <p
            key={`h-${idx}`}
            style={{
              fontSize: sizes[level] || "0.95rem",
              fontWeight: 700,
              color: "#0f172a",
              marginTop: "1rem",
              marginBottom: "0.25rem",
            }}
          >
            {content}
          </p>,
        );
        return;
      }

      // Horizontal rule
      if (/^---+$/.test(trimmed)) {
        flushList(idx);
        elements.push(
          <hr
            key={`hr-${idx}`}
            style={{ borderColor: "#e2e8f0", margin: "0.75rem 0" }}
          />,
        );
        return;
      }

      // Bullet / numbered list
      if (
        trimmed.startsWith("- ") ||
        trimmed.startsWith("* ") ||
        /^\d+\./.test(trimmed)
      ) {
        listBuffer.push(
          renderInline(trimmed.replace(/^(-|\*|\d+\.)\s/, ""), idx),
        );
        return;
      }

      flushList(idx);

      // Code block line (indented)
      if (line.startsWith("    ") || line.startsWith("\t")) {
        elements.push(
          <pre
            key={`pre-${idx}`}
            style={{
              background: "#f1f5f9",
              color: "#334155",
              borderRadius: 8,
              padding: "0.5rem 0.75rem",
              fontSize: "0.82rem",
              overflowX: "auto",
              marginBottom: "0.5rem",
              fontFamily: "monospace",
            }}
          >
            {trimmed}
          </pre>,
        );
        return;
      }

      elements.push(
        <p
          key={`p-${idx}`}
          style={{ marginBottom: "0.5rem", color: "#334155", lineHeight: 1.7 }}
        >
          {renderInline(trimmed, idx)}
        </p>,
      );
    });

    flushList("last");
    return elements;
  };

  const charCount = prompt.length;
  const wordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        .form-page {
          font-family: 'Sora', sans-serif;
          min-height: calc(100vh - 58px);
          background: #f0f2f5;
          padding: 2.5rem 1rem 3rem;
        }

        .form-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 4px 32px rgba(0,0,0,0.08);
          overflow: hidden;
        }

        .form-card-header {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%);
          padding: 1.75rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .form-card-header::after {
          content: '';
          position: absolute;
          width: 260px; height: 260px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(83,130,255,0.2) 0%, transparent 70%);
          top: -100px; right: -60px;
          pointer-events: none;
        }

        .form-card-header h2 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #fff;
          margin: 0;
          position: relative;
          z-index: 1;
        }

        .form-card-header p {
          font-size: 0.82rem;
          color: rgba(255,255,255,0.55);
          margin: 0.25rem 0 0;
          position: relative;
          z-index: 1;
        }

        .form-card-body { padding: 2rem; }

        /* Textarea */
        .prompt-textarea {
          font-family: 'Sora', sans-serif;
          font-size: 0.9rem;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          padding: 0.85rem 1rem;
          background: #f8fafc;
          color: #0f172a;
          resize: vertical;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
          width: 100%;
          line-height: 1.6;
        }

        .prompt-textarea:focus {
          border-color: #5382ff;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(83,130,255,0.12);
          outline: none;
        }

        .prompt-textarea::placeholder { color: #cbd5e1; }

        /* Counter */
        .input-meta {
          font-size: 0.72rem;
          color: #94a3b8;
          display: flex;
          justify-content: space-between;
          margin-top: 0.4rem;
          padding: 0 0.1rem;
        }

        /* Buttons */
        .btn-generate {
          font-family: 'Sora', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          background: linear-gradient(135deg, #5382ff 0%, #3b5bdb 100%);
          border: none;
          border-radius: 10px;
          padding: 0.72rem 1.5rem;
          color: #fff;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(83,130,255,0.35);
          flex: 1;
        }

        .btn-generate:hover:not(:disabled) {
          opacity: 0.92;
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(83,130,255,0.45);
          color: #fff;
        }

        .btn-generate:disabled { opacity: 0.6; cursor: not-allowed; }

        .btn-clear {
          font-family: 'Sora', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          color: #94a3b8;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          padding: 0.72rem 1.1rem;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
          cursor: pointer;
        }

        .btn-clear:hover {
          color: #f87171;
          border-color: rgba(248,113,113,0.4);
          background: rgba(248,113,113,0.06);
        }

        /* Result panel */
        .result-panel {
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          overflow: hidden;
          margin-top: 1.75rem;
          animation: fadeSlideUp 0.3s ease;
        }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .result-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.25rem;
          border-bottom: 1.5px solid #e2e8f0;
          background: #fff;
        }

        .result-header-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: #0f172a;
        }

        .result-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 5px #4ade80;
          flex-shrink: 0;
        }

        .btn-copy {
          font-family: 'Sora', sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: #5382ff;
          background: rgba(83,130,255,0.08);
          border: 1.5px solid rgba(83,130,255,0.2);
          border-radius: 7px;
          padding: 0.3rem 0.75rem;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
        }

        .btn-copy:hover {
          background: rgba(83,130,255,0.15);
          border-color: rgba(83,130,255,0.35);
        }

        .result-body {
          padding: 1.25rem 1.5rem;
          max-height: 520px;
          overflow-y: auto;
          font-size: 0.9rem;
          line-height: 1.7;
          scrollbar-width: thin;
          scrollbar-color: #e2e8f0 transparent;
        }

        .result-body::-webkit-scrollbar { width: 5px; }
        .result-body::-webkit-scrollbar-track { background: transparent; }
        .result-body::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 99px; }

        /* Loading skeleton */
        .skeleton-line {
          height: 14px;
          background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
          background-size: 200% 100%;
          border-radius: 6px;
          animation: shimmer 1.4s infinite;
          margin-bottom: 0.6rem;
        }

        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      <div className="form-page">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="form-card">
            {/* Header */}
            <div className="form-card-header">
              <h2>🤖 AI Text Assistant</h2>
              <p>Ask anything — get a clear, structured answer instantly</p>
            </div>

            {/* Body */}
            <div className="form-card-body">
              {/* Textarea */}
              <div className="mb-1">
                <textarea
                  className="prompt-textarea"
                  rows={5}
                  placeholder="Ask a question, paste text to summarize, request an explanation…"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.ctrlKey || e.metaKey))
                      handleSubmit(e);
                  }}
                />
              </div>

              <div className="input-meta">
                <span>
                  {wordCount} word{wordCount !== 1 ? "s" : ""}
                </span>
                <span>
                  {charCount} / 2000 characters &nbsp;·&nbsp; Ctrl+Enter to
                  submit
                </span>
              </div>

              {/* Action buttons */}
              <div className="d-flex gap-2 mt-3">
                <button
                  className="btn btn-generate"
                  onClick={handleSubmit}
                  disabled={loading || !prompt.trim()}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      />
                      Generating…
                    </>
                  ) : (
                    "Generate response →"
                  )}
                </button>

                {(prompt || result) && (
                  <button
                    className="btn-clear"
                    onClick={handleClear}
                    title="Clear all"
                  >
                    ✕ Clear
                  </button>
                )}
              </div>

              {/* Skeleton loader */}
              {loading && (
                <div
                  className="result-panel"
                  style={{ padding: "1.25rem 1.5rem" }}
                >
                  <div className="skeleton-line" style={{ width: "60%" }} />
                  <div className="skeleton-line" style={{ width: "90%" }} />
                  <div className="skeleton-line" style={{ width: "75%" }} />
                  <div className="skeleton-line" style={{ width: "85%" }} />
                  <div className="skeleton-line" style={{ width: "50%" }} />
                </div>
              )}

              {/* Result */}
              {result && !loading && (
                <div className="result-panel" ref={resultRef}>
                  <div className="result-header">
                    <div className="result-header-left">
                      <span className="result-dot" />
                      AI Response
                    </div>
                    <button className="btn-copy" onClick={handleCopy}>
                      {copied ? "✓ Copied!" : "Copy"}
                    </button>
                  </div>
                  <div className="result-body">{formatResult(result)}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Form;
