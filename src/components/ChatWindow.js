import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { authHeader } from "../utils/auth";

const API = process.env.REACT_APP_API_URL;

export default function ChatWindow({ chat }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const scrollRef = useRef();
  const textareaRef = useRef();

  useEffect(() => {
    if (chat) {
      (async () => {
        try {
          const { data } = await axios.get(`${API}/api/chats/${chat._id}`, {
            headers: authHeader(),
          });
          setMessages(data.messages || []);
          setTimeout(
            () => scrollRef.current?.scrollIntoView({ behavior: "smooth" }),
            50,
          );
        } catch (err) {
          console.error(err);
        }
      })();
    }
  }, [chat]);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 140) + "px";
    }
  }, [input]);

  const send = async () => {
    if (!input.trim() || !chat || sending) return;
    const userMsg = input.trim();
    setSending(true);
    setInput("");

    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setTimeout(
      () => scrollRef.current?.scrollIntoView({ behavior: "smooth" }),
      50,
    );

    try {
      const { data } = await axios.post(
        `${API}/api/chats/${chat._id}/message`,
        { content: userMsg },
        { headers: authHeader() },
      );
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.assistantMessage || "" },
      ]);
      setTimeout(
        () => scrollRef.current?.scrollIntoView({ behavior: "smooth" }),
        50,
      );
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ Something went wrong. Please try again.",
        },
      ]);
    }

    setSending(false);
  };

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const formatMessage = (msg) => {
    if (!msg) return "";
    let text = msg.replace(/\r\n/g, "\n").trim();

    text = text.replace(/^=+$/gm, "");
    text = text.replace(/^-+$/gm, "");

    const tableRegex = /\|(.+?)\|\n\|([-\s|:]+)\|\n([\s\S]*?)(?=\n\n|$)/g;
    text = text.replace(
      tableRegex,
      (match, headerLine, separatorLine, bodyLines) => {
        const headers = headerLine
          .split("|")
          .map((h) => h.trim())
          .filter(Boolean);
        const rows = bodyLines
          .split("\n")
          .map((r) =>
            r
              .split("|")
              .map((c) => c.trim())
              .filter(Boolean),
          )
          .filter((r) => r.length > 0);
        const thead =
          "<thead><tr>" +
          headers.map((h) => `<th>${h}</th>`).join("") +
          "</tr></thead>";
        const tbody =
          "<tbody>" +
          rows
            .map(
              (r) => "<tr>" + r.map((c) => `<td>${c}</td>`).join("") + "</tr>",
            )
            .join("") +
          "</tbody>";
        return `<div class="cw-table-wrap"><table class="cw-table">${thead}${tbody}</table></div>`;
      },
    );

    text = text.replace(/^### (.*)$/gim, "<p class='cw-h3'>$1</p>");
    text = text.replace(/^## (.*)$/gim, "<p class='cw-h2'>$1</p>");
    text = text.replace(/^# (.*)$/gim, "<p class='cw-h1'>$1</p>");
    text = text.replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>");
    text = text.replace(/\*(.*?)\*/gim, "<em>$1</em>");
    text = text.replace(
      /```([\s\S]*?)```/g,
      `<pre class='cw-codeblock'><code>$1</code></pre>`,
    );
    text = text.replace(/`([^`]+)`/g, "<code class='cw-code'>$1</code>");
    text = text.replace(/^\s*[-*] (.*)$/gim, "<li>$1</li>");
    text = text.replace(/(<li>[\s\S]*?<\/li>)/gim, "<ul class='cw-ul'>$1</ul>");
    text = text.replace(/\n/g, "<br/>");
    text = text.replace(/(<br\/>\s*)+(?=<div class="cw-table-wrap">)/g, "");

    return text;
  };

  const isEmpty = messages.length === 0;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        .cw-root {
          font-family: 'Sora', sans-serif;
          display: flex;
          flex-direction: column;
          height: calc(100vh - 58px);
          overflow: hidden;
          background: #f0f2f5;
        }

        /* Scrollable area — min-height:0 is the KEY for flex scroll */
        .cw-messages {
          flex: 1 1 0;
          min-height: 0;
          overflow-y: auto;
          padding: 1.5rem 1rem 1rem;
          scrollbar-width: thin;
          scrollbar-color: #e2e8f0 transparent;
        }
        .cw-messages::-webkit-scrollbar { width: 5px; }
        .cw-messages::-webkit-scrollbar-track { background: transparent; }
        .cw-messages::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 99px; }

        .cw-empty {
          flex: 1 1 0;
          min-height: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding-bottom: 4rem;
        }
        .cw-empty-icon {
          width: 56px; height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, #1a1a2e, #0f3460);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.6rem;
          box-shadow: 0 4px 16px rgba(83,130,255,0.25);
        }
        .cw-empty h5 { font-size: 0.95rem; font-weight: 600; color: #475569; margin: 0; }
        .cw-empty p  { font-size: 0.8rem; color: #94a3b8; margin: 0; }

        .cw-row {
          display: flex;
          margin-bottom: 0.85rem;
          max-width: 760px;
          margin-left: auto;
          margin-right: auto;
          gap: 0.6rem;
        }
        .cw-row.user      { justify-content: flex-end; }
        .cw-row.assistant { justify-content: flex-start; align-items: flex-end; }

        .cw-avatar {
          width: 28px; height: 28px;
          border-radius: 50%;
          font-size: 0.7rem; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .cw-avatar.ai {
          background: linear-gradient(135deg, #5382ff, #3b5bdb);
          color: #fff;
          box-shadow: 0 2px 8px rgba(83,130,255,0.35);
          margin-bottom: 28px;
        }

        .cw-assistant-wrap {
          display: flex;
          flex-direction: column;
          max-width: min(72%, 600px);
        }

        .cw-bubble {
          padding: 0.7rem 1rem;
          border-radius: 16px;
          font-size: 0.88rem;
          line-height: 1.65;
          word-break: break-word;
        }
        .cw-bubble.user {
          max-width: min(72%, 600px);
          background: linear-gradient(135deg, #5382ff 0%, #3b5bdb 100%);
          color: #fff;
          border-bottom-right-radius: 4px;
          box-shadow: 0 2px 10px rgba(83,130,255,0.3);
        }
        .cw-bubble.assistant {
          background: #ffffff;
          color: #1e293b;
          border-bottom-left-radius: 4px;
          border: 1.5px solid #e2e8f0;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        /* Force all text inside assistant bubble to be dark */
.cw-bubble.assistant { color: #1e293b; }
.cw-bubble.assistant p,
.cw-bubble.assistant li,
.cw-bubble.assistant span:not(.cw-code),
.cw-bubble.assistant div:not(.cw-codeblock) { color: #1e293b; }

.cw-codeblock,
.cw-codeblock *,
.cw-codeblock code {
  color: #e2e8f0 !important;
  background: none;
}

        .cw-bubble.user strong,
        .cw-bubble.user em { color: rgba(255,255,255,0.9); }

        .cw-copy-bar { display: flex; padding: 0.3rem 0.1rem 0; }
        .cw-copy-btn {
          font-family: 'Sora', sans-serif;
          font-size: 0.7rem; font-weight: 600;
          color: #64748b;
          background: transparent;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          padding: 0.2rem 0.65rem;
          cursor: pointer;
          transition: color 0.15s, border-color 0.15s, background 0.15s;
          display: flex; align-items: center; gap: 0.25rem;
        }
        .cw-copy-btn:hover { color: #5382ff; border-color: rgba(83,130,255,0.3); background: rgba(83,130,255,0.05); }
        .cw-copy-btn.copied { color: #16a34a; border-color: rgba(74,222,128,0.4); background: rgba(74,222,128,0.07); }

        .cw-h1 { font-size: 1.1rem; font-weight: 700; color: #0f172a; margin: 0.75rem 0 0.25rem; }
        .cw-h2 { font-size: 1rem;   font-weight: 700; color: #0f172a; margin: 0.6rem 0 0.2rem; }
        .cw-h3 { font-size: 0.92rem; font-weight: 600; color: #0f172a; margin: 0.5rem 0 0.15rem; }

        .cw-codeblock {
          background: #0f172a;
          border-radius: 10px; padding: 0.75rem 1rem;
          font-size: 0.8rem; overflow-x: auto; margin: 0.5rem 0;
          font-family: 'Fira Mono', monospace; line-height: 1.6;
        }
        .cw-codeblock code { color: #e2e8f0; background: none; }

        .cw-code {
          background: rgba(83,130,255,0.08); color: #3b5bdb;
          border-radius: 4px; padding: 0.1rem 0.35rem;
          font-size: 0.82em; font-family: monospace;
        }
        .cw-bubble.user .cw-code { background: rgba(255,255,255,0.2); color: #fff; }
        .cw-ul { padding-left: 1.2rem; margin: 0.3rem 0 0.5rem; }
        .cw-ul li { margin-bottom: 0.2rem; color: #1e293b; }

        .cw-table-wrap { overflow-x: auto; margin: 0.5rem 0; border-radius: 8px; border: 1px solid #e2e8f0; }
        .cw-table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
        .cw-table th { background: #1a1a2e; color: #fff; padding: 0.5rem 0.75rem; font-weight: 600; text-align: left; }
        .cw-table td { padding: 0.45rem 0.75rem; border-bottom: 1px solid #f1f5f9; color: #334155; }
        .cw-table tr:last-child td { border-bottom: none; }
        .cw-table tr:nth-child(even) td { background: #f8fafc; }

        .cw-typing { display: flex; gap: 4px; align-items: center; padding: 0.5rem 0.6rem; }
        .cw-typing span {
          width: 7px; height: 7px; border-radius: 50%;
          background: #94a3b8;
          animation: cw-bounce 1.2s infinite ease-in-out;
        }
        .cw-typing span:nth-child(2) { animation-delay: 0.2s; }
        .cw-typing span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes cw-bounce {
          0%, 80%, 100% { transform: scale(0.75); opacity: 0.5; }
          40%            { transform: scale(1); opacity: 1; }
        }

        /* INPUT BAR — flex-shrink:0 pins it at the bottom always */
        .cw-inputbar {
          flex-shrink: 0;
          background: #ffffff;
          border-top: 1.5px solid #e2e8f0;
          padding: 0.85rem 1rem 0.9rem;
          box-shadow: 0 -2px 12px rgba(0,0,0,0.05);
        }
        .cw-inputbar-inner {
          max-width: 760px;
          margin: 0 auto;
          display: flex; align-items: flex-end; gap: 0.6rem;
          background: #ffffff;
          border: 2px solid #475569;
          border-radius: 14px;
          padding: 0.6rem 0.75rem;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.07);
        }
        .cw-inputbar-inner:focus-within {
          border-color: #5382ff;
          box-shadow: 0 0 0 3px rgba(83,130,255,0.15);
        }
        .cw-textarea {
          font-family: 'Sora', sans-serif;
          font-size: 0.9rem;
          flex: 1; border: none; outline: none;
          background: transparent;
          resize: none;
          color: #0f172a;
          line-height: 1.55;
          min-height: 22px; max-height: 140px;
          overflow-y: auto; scrollbar-width: thin;
        }
        .cw-textarea::placeholder { color: #94a3b8; font-size: 0.88rem; }

        .cw-send-btn {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #5382ff, #3b5bdb);
          border: none; color: #fff;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; flex-shrink: 0;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 3px 10px rgba(83,130,255,0.35);
          font-size: 1rem;
        }
        .cw-send-btn:hover:not(:disabled) { opacity: 0.9; transform: scale(1.06); box-shadow: 0 4px 14px rgba(83,130,255,0.45); }
        .cw-send-btn:disabled { opacity: 0.45; cursor: not-allowed; transform: none; }

        .cw-hint { text-align: center; font-size: 0.7rem; color: #94a3b8; margin-top: 0.4rem; margin-bottom: 0; }
      `}</style>

      <div className="cw-root">
        {isEmpty ? (
          <div className="cw-empty">
            <div className="cw-empty-icon">🤖</div>
            <h5>How can I help you today?</h5>
            <p>Type a message below to start the conversation.</p>
          </div>
        ) : (
          <div className="cw-messages">
            {messages.map((m, i) => (
              <div key={i} className={`cw-row ${m.role}`}>
                {m.role === "assistant" && (
                  <div className="cw-avatar ai">AI</div>
                )}
                {m.role === "assistant" ? (
                  <div className="cw-assistant-wrap">
                    <div className="cw-bubble assistant">
                      <div
                        className="cw-message-content"
                        dangerouslySetInnerHTML={{
                          __html: formatMessage(m.content),
                        }}
                      />
                    </div>
                    <div className="cw-copy-bar">
                      <button
                        className={`cw-copy-btn ${copiedIndex === i ? "copied" : ""}`}
                        onClick={() => handleCopy(m.content, i)}
                      >
                        {copiedIndex === i ? "✓ Copied" : "⎘ Copy"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="cw-bubble user">{m.content}</div>
                )}
              </div>
            ))}

            {sending && (
              <div className="cw-row assistant">
                <div className="cw-avatar ai">AI</div>
                <div className="cw-assistant-wrap">
                  <div className="cw-bubble assistant">
                    <div className="cw-typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={scrollRef} />
          </div>
        )}

        <div className="cw-inputbar">
          <div className="cw-inputbar-inner">
            <textarea
              ref={textareaRef}
              className="cw-textarea"
              rows={1}
              placeholder="Message AI Assistant…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button
              className="cw-send-btn"
              onClick={send}
              disabled={sending || !input.trim()}
              title="Send (Enter)"
            >
              {sending ? (
                <span
                  className="spinner-border"
                  style={{ width: 14, height: 14, borderWidth: 2 }}
                />
              ) : (
                "↑"
              )}
            </button>
          </div>
          <p className="cw-hint">Enter to send · Shift+Enter for new line</p>
        </div>
      </div>
    </>
  );
}
