import React from "react";

interface Props {
  message: string | null;
  onClose?: () => void;
}

export const ErrorBanner: React.FC<Props> = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div className="mb-4 flex items-start justify-between gap-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-foreground">
      <span className="leading-relaxed">{message}</span>
      {onClose && (
        <button
          type="button"
          className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-foreground/80 hover:bg-destructive/10 hover:text-foreground"
          onClick={onClose}
        >
          Dismiss
        </button>
      )}
    </div>
  );
};
