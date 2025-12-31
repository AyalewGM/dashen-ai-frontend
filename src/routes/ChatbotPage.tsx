import React from "react";

import { ChatWindow } from "../chat/ChatWindow";

export const ChatbotPage: React.FC = () => {
  return (
    <div className="flex h-[70vh] flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashen Concierge AI</h1>
          <p className="text-sm text-muted-foreground">
            Multilingual virtual assistant for Dashen Bank customers.
          </p>
        </div>
      </div>
      <ChatWindow />
    </div>
  );
};
