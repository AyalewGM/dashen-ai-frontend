import React from "react";

import { Button } from "../components/ui/button";

interface Props {
  isRecording: boolean;
  isProcessing: boolean;
  onStart: () => void;
  onStop: () => void;
}

export const RecorderControls: React.FC<Props> = ({
  isRecording,
  isProcessing,
  onStart,
  onStop,
}) => {
  const disabled = isProcessing;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        disabled={disabled}
        onClick={isRecording ? onStop : onStart}
        variant={isRecording ? "destructive" : "default"}
      >
        {isRecording ? "Stop Recording" : "Start Recording"}
      </Button>

      {isProcessing && (
        <span className="text-sm text-muted-foreground">Processing…</span>
      )}
    </div>
  );
};
