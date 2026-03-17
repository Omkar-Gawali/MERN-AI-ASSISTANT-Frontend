import React, { useState } from "react";
import ChatSidebar from "../components/ChatSidebar";
import ChatWindow from "../components/ChatWindow";

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    setSidebarOpen(false); // auto-close sidebar on mobile after selecting
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        .cp-root {
          font-family: 'Sora', sans-serif;
          display: flex;
          height: calc(100vh - 58px);
          overflow: hidden;
          background: #f0f2f5;
          position: relative;
        }

        /* ── Sidebar ── */
        .cp-sidebar {
          width: 300px;
          min-width: 300px;
          height: 100%;
          overflow: hidden;
          flex-shrink: 0;
          transition: transform 0.25s ease, width 0.25s ease;
          z-index: 100;
        }

        /* ── Main ── */
        .cp-main {
          flex: 1;
          height: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        /* ── Mobile toggle bar ── */
        .cp-mobile-bar {
          display: none;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 1rem;
          background: #ffffff;
          border-bottom: 1.5px solid #e2e8f0;
          flex-shrink: 0;
        }

        .cp-toggle-btn {
          font-family: 'Sora', sans-serif;
          font-size: 0.82rem;
          font-weight: 600;
          color: #475569;
          background: #f8fafc;
          border: 1.5px solid #e2e8f0;
          border-radius: 8px;
          padding: 0.35rem 0.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: border-color 0.15s, color 0.15s;
        }

        .cp-toggle-btn:hover {
          color: #5382ff;
          border-color: rgba(83,130,255,0.3);
        }

        .cp-chat-title {
          font-size: 0.82rem;
          font-weight: 600;
          color: #0f172a;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          flex: 1;
        }

        /* ── Overlay for mobile sidebar ── */
        .cp-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.4);
          z-index: 99;
          backdrop-filter: blur(2px);
        }

        /* ── Placeholder ── */
        .cp-placeholder {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          background: #f0f2f5;
          padding-bottom: 4rem;
        }
        .cp-placeholder-icon {
          width: 64px; height: 64px;
          border-radius: 18px;
          background: linear-gradient(135deg, #1a1a2e, #0f3460);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.8rem;
          box-shadow: 0 6px 20px rgba(83,130,255,0.25);
        }
        .cp-placeholder h5 {
          font-size: 1rem; font-weight: 600; color: #475569; margin: 0;
        }
        .cp-placeholder p {
          font-size: 0.82rem; color: #94a3b8; margin: 0;
          text-align: center; max-width: 220px; line-height: 1.5;
        }

        /* ════════════════════════════════
           MOBILE  (≤ 768px)
        ════════════════════════════════ */
        @media (max-width: 768px) {

          /* Show the top bar */
          .cp-mobile-bar { display: flex; }

          /* Sidebar slides in from left as a drawer */
          .cp-sidebar {
            position: fixed;
            top: 58px;
            left: 0;
            height: calc(100vh - 58px);
            width: 280px;
            min-width: 280px;
            transform: translateX(-100%);
            box-shadow: 4px 0 24px rgba(0,0,0,0.15);
          }

          .cp-sidebar.open {
            transform: translateX(0);
          }

          /* Show overlay when sidebar is open */
          .cp-overlay.open { display: block; }

          /* Main fills full width */
          .cp-main {
            width: 100%;
          }
        }
      `}</style>

      <div className="cp-root">
        {/* Mobile overlay */}
        <div
          className={`cp-overlay ${sidebarOpen ? "open" : ""}`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar */}
        <div className={`cp-sidebar ${sidebarOpen ? "open" : ""}`}>
          <ChatSidebar onSelectChat={handleSelectChat} />
        </div>

        {/* Main */}
        <div className="cp-main">
          {/* Mobile top bar */}
          <div className="cp-mobile-bar">
            <button
              className="cp-toggle-btn"
              onClick={() => setSidebarOpen((v) => !v)}
            >
              ☰ Chats
            </button>
            {selectedChat && (
              <span className="cp-chat-title">
                {selectedChat.title || "Chat"}
              </span>
            )}
          </div>

          {selectedChat ? (
            <ChatWindow chat={selectedChat} />
          ) : (
            <div className="cp-placeholder">
              <div className="cp-placeholder-icon">🤖</div>
              <h5>No chat selected</h5>
              <p>Pick a conversation from the sidebar or start a new one.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
