import React from "react";

export const TypingIndicator: React.FC = () => (
  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
    <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-muted-foreground" />
    <span>Assistant is thinking...</span>
  </div>
);
