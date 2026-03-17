// src/components/ChatSidebar.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { authHeader } from "../utils/auth";

const API = process.env.REACT_APP_API_URL;

const toSentenceCase = (str) => {
  if (!str) return "";
  const trimmed = str.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
};

const buildChatTitle = (chat) => {
  if (!chat) return "New chat";
  if (chat.title && chat.title !== "New Chat" && chat.title !== "Chat") {
    return toSentenceCase(chat.title);
  }
  const firstUserMsg = chat.messages?.find((m) => m.role === "user");
  let text = firstUserMsg?.content || chat.messages?.[0]?.content || "New chat";
  text = text.replace(/\s+/g, " ").trim();
  text = toSentenceCase(text);
  return text.length > 34 ? text.slice(0, 34) + "…" : text;
};

const formatTime = (date) => {
  const d = new Date(date);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) {
    return d.toLocaleString("en-IN", {
      hour12: true,
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  return d.toLocaleString("en-IN", { day: "numeric", month: "short" });
};

export default function ChatSidebar({ onSelectChat }) {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [search, setSearch] = useState("");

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
        { headers: authHeader() },
      );
      setChats((prev) => [data, ...prev]);
      setActiveChat(data._id);
      onSelectChat(data);
    } catch (e) {
      console.error(e);
    }
  };

  const filtered = chats.filter((chat) =>
    buildChatTitle(chat).toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        .cs-root {
          font-family: 'Sora', sans-serif;
          display: flex;
          flex-direction: column;
          height: 100%;
          background: #ffffff;
          border-right: 1.5px solid #e2e8f0;
        }

        /* ── Header ── */
        .cs-header {
          padding: 1.1rem 1rem 0.75rem;
          border-bottom: 1.5px solid #f1f5f9;
          background: #ffffff;
        }

        .cs-header-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.75rem;
        }

        .cs-title {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #94a3b8;
          margin: 0;
        }

        .cs-new-btn {
          font-family: 'Sora', sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: #ffffff;
          background: linear-gradient(135deg, #5382ff 0%, #3b5bdb 100%);
          border: none;
          border-radius: 8px;
          padding: 0.35rem 0.85rem;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 2px 8px rgba(83,130,255,0.3);
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .cs-new-btn:hover {
          opacity: 0.9;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(83,130,255,0.4);
        }

        /* ── Search ── */
        .cs-search-wrap {
          position: relative;
        }

        .cs-search-icon {
          position: absolute;
          left: 0.65rem;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.75rem;
          color: #94a3b8;
          pointer-events: none;
        }

        .cs-search {
          font-family: 'Sora', sans-serif;
          font-size: 0.82rem;
          width: 100%;
          border: 1.5px solid #e2e8f0;
          border-radius: 9px;
          padding: 0.45rem 0.75rem 0.45rem 2rem;
          background: #f8fafc;
          color: #0f172a;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }

        .cs-search:focus {
          border-color: #5382ff;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(83,130,255,0.1);
        }

        .cs-search::placeholder { color: #cbd5e1; }

        /* ── List ── */
        .cs-list {
          flex: 1;
          overflow-y: auto;
          padding: 0.5rem 0;
          scrollbar-width: thin;
          scrollbar-color: #e2e8f0 transparent;
        }

        .cs-list::-webkit-scrollbar { width: 4px; }
        .cs-list::-webkit-scrollbar-track { background: transparent; }
        .cs-list::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 99px; }

        /* ── Chat item ── */
        .cs-item {
          display: block;
          width: 100%;
          text-align: left;
          border: none;
          background: transparent;
          padding: 0.7rem 1rem;
          cursor: pointer;
          border-radius: 0;
          transition: background 0.15s;
          position: relative;
          border-bottom: 1px solid #f8fafc;
        }

        .cs-item:hover {
          background: #f8fafc;
        }

        .cs-item.active {
          background: linear-gradient(135deg, rgba(83,130,255,0.1) 0%, rgba(59,91,219,0.07) 100%);
          border-left: 3px solid #5382ff;
        }

        .cs-item.active .cs-item-title {
          color: #3b5bdb;
        }

        .cs-item-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .cs-item-title {
          font-size: 0.84rem;
          font-weight: 600;
          color: #0f172a;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          flex: 1;
          min-width: 0;
          font-family: 'Sora', sans-serif;
        }

        .cs-item-time {
          font-size: 0.7rem;
          color: #94a3b8;
          white-space: nowrap;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .cs-item-preview {
          font-size: 0.76rem;
          color: #94a3b8;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-top: 0.2rem;
          font-family: 'Sora', sans-serif;
        }

        /* ── Empty state ── */
        .cs-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 2rem 1rem;
          color: #94a3b8;
        }

        .cs-empty-icon {
          font-size: 1.75rem;
          margin-bottom: 0.25rem;
          opacity: 0.5;
        }

        .cs-empty p {
          font-size: 0.8rem;
          text-align: center;
          margin: 0;
          line-height: 1.5;
        }

        /* ── Footer count ── */
        .cs-footer {
          padding: 0.6rem 1rem;
          border-top: 1.5px solid #f1f5f9;
          font-size: 0.7rem;
          color: black;
          font-family: 'Sora', sans-serif;
        }
      `}</style>

      <div className="cs-root">
        {/* Header */}
        <div className="cs-header">
          <div className="cs-header-top">
            <p className="cs-title">Conversations</p>
            <button className="cs-new-btn" onClick={handleNewChat}>
              ＋ New chat
            </button>
          </div>

          {/* Search */}
          <div className="cs-search-wrap">
            <span className="cs-search-icon">🔍</span>
            <input
              className="cs-search"
              placeholder="Search chats…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* List */}
        <div className="cs-list">
          {filtered.length === 0 ? (
            <div className="cs-empty">
              <div className="cs-empty-icon">💬</div>
              <p>
                {search
                  ? "No chats match your search."
                  : 'No chats yet.\nClick "+ New chat" to begin.'}
              </p>
            </div>
          ) : (
            filtered.map((chat) => {
              const lastMsg =
                chat.messages?.length > 0
                  ? chat.messages[chat.messages.length - 1].content
                  : "Start the chat";

              return (
                <button
                  key={chat._id}
                  className={`cs-item ${activeChat === chat._id ? "active" : ""}`}
                  onClick={() => {
                    setActiveChat(chat._id);
                    onSelectChat(chat);
                  }}
                >
                  <div className="cs-item-row">
                    <span className="cs-item-title">
                      {buildChatTitle(chat)}
                    </span>
                    <span className="cs-item-time">
                      {formatTime(chat.updatedAt)}
                    </span>
                  </div>
                  <div className="cs-item-preview">{lastMsg}</div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        {chats.length > 0 && (
          <div className="cs-footer">
            {filtered.length} of {chats.length} conversation
            {chats.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>
    </>
  );
}
