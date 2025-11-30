import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { authHeader } from "../utils/auth";

const API = process.env.REACT_APP_API_URL;

export default function ChatWindow({ chat }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef();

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
            50
          );
        } catch (err) {
          console.error(err);
        }
      })();
    }
  }, [chat]);

  const send = async () => {
    if (!input.trim() || !chat) return;
    setSending(true);

    try {
      const { data } = await axios.post(
        `${API}/api/chats/${chat._id}/message`,
        { content: input },
        { headers: authHeader() }
      );

      setMessages((prev) => [
        ...prev,
        { role: "user", content: input },
        { role: "assistant", content: data.assistantMessage || "" },
      ]);

      setInput("");
      setTimeout(
        () => scrollRef.current?.scrollIntoView({ behavior: "smooth" }),
        50
      );
    } catch (err) {
      console.error(err);
      alert("Error sending message");
    }

    setSending(false);
  };

  // ---------- CLEAN MARKDOWN FORMATTER ----------
  const formatMessage = (msg) => {
    if (!msg) return "";

    let text = msg.replace(/\r\n/g, "\n").trim();

    // ❌ Remove === or --- underline headings
    text = text.replace(/^=+$/gm, "");
    text = text.replace(/^-+$/gm, "");

    // ----------- TABLE SUPPORT -----------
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
              .filter(Boolean)
          )
          .filter((r) => r.length > 0);

        const thead =
          "<thead class='table-dark'><tr>" +
          headers.map((h) => `<th>${h}</th>`).join("") +
          "</tr></thead>";

        const tbody =
          "<tbody>" +
          rows
            .map(
              (r) => "<tr>" + r.map((c) => `<td>${c}</td>`).join("") + "</tr>"
            )
            .join("") +
          "</tbody>";

        return `
          <div class="table-responsive my-3">
            <table class="table table-bordered table-striped table-hover">
              ${thead}
              ${tbody}
            </table>
          </div>
        `;
      }
    );

    // ---------- HEADINGS ----------
    text = text.replace(
      /^### (.*)$/gim,
      "<h4 class='fw-bold mt-3 mb-2'>$1</h4>"
    );
    text = text.replace(
      /^## (.*)$/gim,
      "<h3 class='fw-bold mt-3 mb-2'>$1</h3>"
    );
    text = text.replace(/^# (.*)$/gim, "<h2 class='fw-bold mt-3 mb-2'>$1</h2>");

    // ---------- BOLD & ITALIC ----------
    text = text.replace(/\*\*(.*?)\*\*/gim, "<b>$1</b>");
    text = text.replace(/\*(.*?)\*/gim, "<i>$1</i>");

    // ---------- CODE BLOCKS ----------
    text = text.replace(
      /```([\s\S]*?)```/g,
      `<pre class='bg-dark text-white p-3 rounded'><code>$1</code></pre>`
    );

    // ---------- INLINE CODE ----------
    text = text.replace(/`([^`]+)`/g, "<code class='bg-light px-1'>$1</code>");

    // ---------- BULLET LISTS ----------
    text = text.replace(/^\s*[-*] (.*)$/gim, "<li>$1</li>");
    text = text.replace(/(<li>[\s\S]*?<\/li>)/gim, "<ul class='mb-2'>$1</ul>");

    // ---------- LINE BREAKS ----------
    text = text.replace(/\n/g, "<br/>");

    return text;
  };

  return (
    <div className="d-flex flex-column" style={{ height: "70vh" }}>
      <div
        className="border rounded p-3 mb-3 bg-white"
        style={{ overflowY: "auto", flex: 1 }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`mb-3 d-flex ${
              m.role === "user"
                ? "justify-content-end"
                : "justify-content-start"
            }`}
          >
            <div
              className={`p-3 rounded shadow-sm ${
                m.role === "user"
                  ? "bg-primary text-white"
                  : "bg-light text-dark"
              }`}
              style={{ maxWidth: "80%", whiteSpace: "pre-wrap" }}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: formatMessage(m.content),
                }}
              />
            </div>
          </div>
        ))}
        <div ref={scrollRef}></div>
      </div>

      <div className="input-group">
        <input
          className="form-control"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="btn btn-primary" onClick={send} disabled={sending}>
          {sending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}
