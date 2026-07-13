"use client";

import { useState } from "react";
import Link from "next/link";

import ChatWindow from "./ChatWindow";
import MessageLimit from "./MessageLimit";

type Props = {
  id: string;
  personaName: string;
};

export default function ChatLayout({
  id,
  personaName,
}: Props) {

  const TOTAL_MESSAGES = 20;

  const [remainingMessages, setRemainingMessages] =
    useState(TOTAL_MESSAGES);

  return (
    <div className="chatContent">

      <div className="chatSidebar">

        <Link href={`/persona/${id}/feedback`}>
          <button className="rateButton">
            Rate Chat
          </button>
        </Link>

        <MessageLimit
          remaining={remainingMessages}
          total={TOTAL_MESSAGES}
        />

      </div>

      <div className="verticalDivider"></div>

      <ChatWindow
        personaName={personaName}
        remainingMessages={remainingMessages}
        setRemainingMessages={setRemainingMessages}
      />

    </div>
  );
}