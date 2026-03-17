import React, { useState } from "react";
import ChatSidebar from "../components/ChatSidebar";
import ChatWindow from "../components/ChatWindow";

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&display=swap');

        .cp-root {
          font-family: 'Sora', sans-serif;
          display: flex;
          height: calc(100vh - 58px);  /* exactly fills below navbar */
          overflow: hidden;            /* no page-level scroll ever */
          background: #f0f2f5;
        }

        /* ── Sidebar column ── */
        .cp-sidebar {
          width: 300px;
          min-width: 300px;
          max-width: 300px;
          height: 100%;
          overflow: hidden;
          flex-shrink: 0;
        }

        /* ── Main chat column ── */
        .cp-main {
          flex: 1;
          height: 100%;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        /* ── No-chat placeholder ── */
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
          font-size: 1rem;
          font-weight: 600;
          color: #475569;
          margin: 0;
        }

        .cp-placeholder p {
          font-size: 0.82rem;
          color: #94a3b8;
          margin: 0;
          text-align: center;
          max-width: 220px;
          line-height: 1.5;
        }
      `}</style>

      <div className="cp-root">
        {/* Sidebar */}
        <div className="cp-sidebar">
          <ChatSidebar onSelectChat={(c) => setSelectedChat(c)} />
        </div>

        {/* Main area */}
        <div className="cp-main">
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
