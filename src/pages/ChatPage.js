import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ChatSidebar from "../components/ChatSidebar";
import ChatWindow from "../components/ChatWindow";
import { removeToken, getToken } from "../utils/auth";

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="container-fluid p-2">
      <div className="row">
        <div className="col-md-3 p-2">
          <ChatSidebar onSelectChat={(c) => setSelectedChat(c)} />
        </div>

        <div className="col-md-9 border p-2">
          {selectedChat ? (
            <ChatWindow chat={selectedChat} />
          ) : (
            <div className="card p-5 text-center">
              Select or create a chat to start
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
