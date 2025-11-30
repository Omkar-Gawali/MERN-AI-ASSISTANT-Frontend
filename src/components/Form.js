import React, { useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const Form = () => {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      alert("Please enter text.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const { data } = await axios.post(`${API_URL}/api/ask-ai`, { prompt });
      setResult(data.reply);
    } catch (err) {
      setResult("Error: Something went wrong.");
      console.error(err);
    }

    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    alert("Copied to clipboard!");
  };

  const formatResult = (text) => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements = [];
    let listBuffer = [];

    lines.forEach((line, idx) => {
      line = line.trim();
      if (!line) {
        if (listBuffer.length) {
          elements.push(
            <ul key={`ul-${idx}`} className="list-group list-group-flush mb-2">
              {listBuffer.map((item, i) => (
                <li key={i} className="list-group-item p-1 border-0">
                  {item}
                </li>
              ))}
            </ul>
          );
          listBuffer = [];
        }
        elements.push(<br key={`br-${idx}`} />);
        return;
      }

      // Headings
      if (/^#+/.test(line)) {
        if (listBuffer.length) {
          elements.push(
            <ul key={`ul-${idx}`} className="list-group list-group-flush mb-2">
              {listBuffer.map((item, i) => (
                <li key={i} className="list-group-item p-1 border-0">
                  {item}
                </li>
              ))}
            </ul>
          );
          listBuffer = [];
        }
        const level = line.match(/^#+/)[0].length;
        const content = line.replace(/^#+\s*/, "");
        elements.push(
          React.createElement(
            `h${level}`,
            { key: `h-${idx}`, className: "fw-bold mt-3 text-primary" },
            content
          )
        );
        return;
      }

      // Bold terms (e.g., **Web Mining**)
      if (line.includes("**")) {
        const parts = line.split(/(\*\*.*?\*\*)/g);
        elements.push(
          <p key={`p-${idx}`} className="mb-2">
            {parts.map((part, i) =>
              /\*\*(.*?)\*\*/.test(part) ? (
                <strong key={i}>{part.replace(/\*\*/g, "")}</strong>
              ) : (
                part
              )
            )}
          </p>
        );
        return;
      }

      // Bullet or numbered lists
      if (
        line.startsWith("- ") ||
        line.startsWith("* ") ||
        line.match(/^\d+\./)
      ) {
        const item = line.replace(/^(-|\*|\d+\.)\s/, "");
        listBuffer.push(item);
        return;
      }

      // Flush list if previous line was list and current line is normal
      if (listBuffer.length) {
        elements.push(
          <ul key={`ul-${idx}`} className="list-group list-group-flush mb-2">
            {listBuffer.map((item, i) => (
              <li key={i} className="list-group-item p-1 border-0">
                {item}
              </li>
            ))}
          </ul>
        );
        listBuffer = [];
      }

      // Normal paragraph
      elements.push(
        <p key={`p-${idx}`} className="mb-2">
          {line}
        </p>
      );
    });

    // Flush remaining list
    if (listBuffer.length) {
      elements.push(
        <ul key={`ul-last`} className="list-group list-group-flush mb-2">
          {listBuffer.map((item, i) => (
            <li key={i} className="list-group-item p-1 border-0">
              {item}
            </li>
          ))}
        </ul>
      );
    }

    return elements;
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h2 className="text-center mb-4 fw-bold text-primary">
                AI Text Assistant
              </h2>

              {/* Textarea */}
              <textarea
                className="form-control mb-3 p-3"
                rows="5"
                placeholder="Enter your text..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />

              {/* Generate Button */}
              <button
                className="btn btn-primary w-100 py-2 fw-semibold"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm"></span>
                ) : (
                  "Generate"
                )}
              </button>

              {/* Dynamic Formatted AI Response */}
              {result && (
                <div className="card bg-light mt-4 shadow-sm border-0">
                  <div className="card-header d-flex justify-content-between align-items-center">
                    <h5 className="m-0 fw-bold">AI Response</h5>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={handleCopy}
                    >
                      Copy
                    </button>
                  </div>

                  <div
                    className="card-body"
                    style={{
                      maxHeight: "500px",
                      overflowY: "auto",
                      fontSize: "0.95rem",
                      lineHeight: "1.6",
                    }}
                  >
                    {formatResult(result)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form;
