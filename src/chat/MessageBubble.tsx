import React from "react";

export type ChatRole = "user" | "assistant" | "system";

interface Props {
  role: ChatRole;
  text: string;
  timestamp: Date;
}

export const MessageBubble: React.FC<Props> = ({ role, text, timestamp }) => {
  const isUser = role === "user";
  const isSystem = role === "system";
  const timeLabel = timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (isSystem) {
    return (
      <div className="my-2 flex justify-center">
        <div className="max-w-[85%] rounded-full bg-muted px-3 py-1 text-center text-xs text-muted-foreground ring-1 ring-border">
          {text}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className="flex max-w-[70%] flex-col gap-1">
        <div
          className={`rounded-2xl px-3 py-2 text-sm shadow-sm ring-1 ring-border ${
            isUser
              ? "bg-primary text-primary-foreground rounded-br-sm"
              : "bg-card text-card-foreground rounded-bl-sm"
          }`}
        >
          {text}
        </div>
        <span className="text-xs text-muted-foreground">{timeLabel}</span>
      </div>
    </div>
  );
};
