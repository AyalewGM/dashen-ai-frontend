import React from "react";

interface Props {
  transcript: string | null;
  reply: string | null;
  language?: string | null;
  ttsAudioUrl?: string | null;
}

export const TranscriptView: React.FC<Props> = ({
  transcript,
  reply,
  language,
  ttsAudioUrl,
}) => {
  if (!transcript && !reply) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
        Record a short message to see the transcript and assistant reply.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transcript && (
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="text-xs font-medium text-slate-500">You said</div>
          <div className="mt-1 text-sm text-slate-800">{transcript}</div>
        </div>
      )}

      {reply && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-medium text-slate-500">Assistant</div>
            {language && (
              <div className="text-xs text-slate-400">lang: {language}</div>
            )}
          </div>
          <div className="mt-1 text-sm text-slate-900">{reply}</div>
        </div>
      )}

      {ttsAudioUrl && (
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="text-xs font-medium text-slate-500">Audio reply</div>
          <audio className="mt-2 w-full" controls src={ttsAudioUrl} />
        </div>
      )}
    </div>
  );
};
