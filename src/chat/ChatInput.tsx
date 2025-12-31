import React from "react";

import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<Props> = ({ value, onChange, onSubmit, disabled }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
      <Textarea
        className="min-h-[44px] flex-1 resize-none"
        rows={2}
        placeholder="Type a message... (Enter to send, Shift+Enter for new line)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />
      <Button type="submit" disabled={disabled} className="h-[44px]">
        Send
      </Button>
    </form>
  );
};
