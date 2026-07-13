/**
 * Placeholder chat window component.  Use this to render chat messages
 * between a user and a persona.  The component is intentionally minimal and
 * does not include state management or networking logic.
 */

"use client";

import { useState } from "react";
import type { ChatMessage } from "../types";

type ChatWindowProps = {
  personaName: string;
  remainingMessages: number;
  setRemainingMessages: React.Dispatch<React.SetStateAction<number>>;
};

export default function ChatWindow({
  personaName,
  remainingMessages,
  setRemainingMessages,
}: ChatWindowProps) {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const handleSend = () => {

    if (!message.trim()) return;

    if (remainingMessages === 0) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    setRemainingMessages((prev) => prev - 1);

    setMessage("");

    // ===============================
    // AI integration will come later
    // ===============================
    //
    // const aiMessage: ChatMessage = {
    //   id: Date.now() + 1,
    //   sender: "ai",
    //   text: response.answer,
    // };
    //
    // setMessages((prev) => [...prev, aiMessage]);
  };

  return (
    <div className="chatMain">

      <div className="introSection">

        <h2>Hello, Anubhav</h2>

        <div className="botBubble">
          Welcome! I am {personaName}. How can I help you today?
        </div>

      </div>

      <div className="chatMessages">

        {messages.map((msg) => (

          <div
            key={msg.id}
            className={
              msg.sender === "user"
                ? "userMessageContainer"
                : "aiMessageContainer"
            }
          >

            <div
              className={
                msg.sender === "user"
                  ? "userBubble"
                  : "aiBubble"
              }
            >
              {msg.text}
            </div>

          </div>

        ))}

      </div>

      <div className="inputArea">

        <input
          type="text"
          className="messageInput"
          placeholder={
            remainingMessages === 0
              ? "Message limit reached"
              : "Type your message..."
          }
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={remainingMessages === 0}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button
          className="sendButton"
          onClick={handleSend}
          disabled={remainingMessages === 0}
        >
          Send
        </button>

      </div>

    </div>
  );
}