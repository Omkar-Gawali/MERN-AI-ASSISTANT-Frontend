// src/components/ChatSidebar.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { authHeader } from "../utils/auth";

const API = process.env.REACT_APP_API_URL;

// ---------- helpers ----------

// sentence case: "difference between..." -> "Difference between..."
const toSentenceCase = (str) => {
  if (!str) return "";
  const trimmed = str.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
};

// (optional) title case – use if you prefer
// const toTitleCase = (str) =>
//   str
//     .toLowerCase()
//     .replace(/\b\w/g, (c) => c.toUpperCase());

// build a nice human-readable title for the chat
const buildChatTitle = (chat) => {
  if (!chat) return "New chat";

  // if backend already set a non-generic title, use it
  if (chat.title && chat.title !== "New Chat" && chat.title !== "Chat") {
    return toSentenceCase(chat.title);
    // or toTitleCase(chat.title) if you want Title Case
  }

  // prefer first user message as title
  const firstUserMsg = chat.messages?.find((m) => m.role === "user");
  let text = firstUserMsg?.content || chat.messages?.[0]?.content || "New chat";

  // clean up spaces and apply casing
  text = text.replace(/\s+/g, " ").trim();
  text = toSentenceCase(text); // or toTitleCase(text)

  // truncate if too long
  return text.length > 35 ? text.slice(0, 35) + "..." : text;
};

const formatTime = (date) => {
  const d = new Date(date);
  return d.toLocaleString("en-IN", {
    hour12: true,
    hour: "2-digit",
    minute: "2-digit",
    month: "short",
    day: "numeric",
  });
};

export default function ChatSidebar({ onSelectChat }) {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  const load = async () => {
    try {
      const { data } = await axios.get(`${API}/api/chats/all`, {
        headers: authHeader(),
      });
      setChats(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleNewChat = async () => {
    try {
      const { data } = await axios.post(
        `${API}/api/chats/new`,
        {},
        { headers: authHeader() }
      );
      setChats((prev) => [data, ...prev]);
      setActiveChat(data._id);
      onSelectChat(data);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="h-100 d-flex flex-column">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-2 px-1">
        <h5 className="fw-semibold mb-0">Chats</h5>
        <button className="btn btn-sm btn-primary px-3" onClick={handleNewChat}>
          + New
        </button>
      </div>

      {/* Chat list */}
      <div
        className="list-group flex-grow-1 shadow-sm rounded overflow-auto"
        style={{ maxHeight: "calc(100vh - 180px)" }}
      >
        {chats.length === 0 && (
          <div className="text-center text-muted py-4">
            No chats yet.
            <br />
            <small>Click “+ New” to start one.</small>
          </div>
        )}

        {chats.map((chat) => {
          const lastMsg =
            chat.messages?.length > 0
              ? chat.messages[chat.messages.length - 1].content
              : "Start the chat";

          return (
            <button
              key={chat._id}
              className={`list-group-item list-group-item-action border-0 py-3 ${
                activeChat === chat._id ? "active" : ""
              }`}
              onClick={() => {
                setActiveChat(chat._id);
                onSelectChat(chat);
              }}
              style={{
                borderBottom: "1px solid #f1f1f1",
                cursor: "pointer",
              }}
            >
              <div className="d-flex justify-content-between">
                <strong className="text-truncate" style={{ maxWidth: "70%" }}>
                  {buildChatTitle(chat)}
                </strong>
                <small className="text-muted">
                  {formatTime(chat.updatedAt)}
                </small>
              </div>

              <div className="text-muted text-truncate mt-1">{lastMsg}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
