import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { useSession } from "../context/SessionContext";
import { sendVoiceQuery } from "../services/voiceApi";

import { RecorderControls } from "./RecorderControls";
import { TranscriptView } from "./TranscriptView";

type Status = "idle" | "recording" | "processing";

const pickMimeType = (): string | undefined => {
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/ogg;codecs=opus",
    "audio/ogg",
  ];

  for (const c of candidates) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mr: any = window.MediaRecorder;
    if (mr && typeof mr.isTypeSupported === "function" && mr.isTypeSupported(c)) {
      return c;
    }
  }
  return undefined;
};

export const VoiceAssistantPanel: React.FC = () => {
  const { sessionId } = useSession();

  const storageKey = `dashen_voice_state_v1:${sessionId}`;

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [reply, setReply] = useState<string | null>(null);
  const [ttsAudioUrl, setTtsAudioUrl] = useState<string | null>(null);
  const [responseLanguage, setResponseLanguage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        transcript?: string | null;
        reply?: string | null;
        ttsAudioUrl?: string | null;
        responseLanguage?: string | null;
      };
      setTranscript(typeof parsed.transcript === "string" ? parsed.transcript : null);
      setReply(typeof parsed.reply === "string" ? parsed.reply : null);
      setTtsAudioUrl(typeof parsed.ttsAudioUrl === "string" ? parsed.ttsAudioUrl : null);
      setResponseLanguage(typeof parsed.responseLanguage === "string" ? parsed.responseLanguage : null);
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  useEffect(() => {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          transcript,
          reply,
          ttsAudioUrl,
          responseLanguage,
        }),
      );
    } catch {
      // ignore
    }
  }, [storageKey, transcript, reply, ttsAudioUrl, responseLanguage]);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  const isRecording = status === "recording";
  const isProcessing = status === "processing";

  const statusLabel = useMemo(() => {
    if (status === "recording") return "Recording…";
    if (status === "processing") return "Processing…";
    return "Idle";
  }, [status]);

  const cleanupStream = useCallback(() => {
    if (streamRef.current) {
      for (const t of streamRef.current.getTracks()) t.stop();
      streamRef.current = null;
    }
    recorderRef.current = null;
    chunksRef.current = [];
  }, []);

  const startRecording = useCallback(async () => {
    setError(null);
    setTranscript(null);
    setReply(null);
    setTtsAudioUrl(null);
    setResponseLanguage(null);

    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setError("Microphone recording is not supported in this browser.");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = pickMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (evt: BlobEvent) => {
        if (evt.data && evt.data.size > 0) chunksRef.current.push(evt.data);
      };

      recorder.onerror = () => {
        setError("Recording failed. Please try again.");
        cleanupStream();
        setStatus("idle");
      };

      recorder.onstop = async () => {
        try {
          setStatus("processing");

          const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
          if (!blob || blob.size === 0) {
            setError("No audio captured. Please try recording again.");
            setStatus("idle");
            cleanupStream();
            return;
          }

          const res = await sendVoiceQuery(blob, sessionId);
          setTranscript(res.transcript);
          setReply(res.reply);
          setTtsAudioUrl(res.ttsAudioUrl ?? null);
          setResponseLanguage(res.language ?? null);
        } catch (e) {
          console.error(e);
          setError("Unable to process your voice message right now. Please try again.");
        } finally {
          setStatus("idle");
          cleanupStream();
        }
      };

      recorder.start();
      setStatus("recording");
    } catch (e) {
      console.error(e);
      setError(
        "Microphone permission was denied or unavailable. Please allow microphone access and try again.",
      );
      cleanupStream();
      setStatus("idle");
    }
  }, [cleanupStream, sessionId, storageKey]);

  const stopRecording = useCallback(() => {
    try {
      if (!recorderRef.current) return;
      if (recorderRef.current.state === "inactive") return;
      recorderRef.current.stop();
      setStatus("processing");
    } catch (e) {
      console.error(e);
      setError("Unable to stop recording. Please try again.");
      cleanupStream();
      setStatus("idle");
    }
  }, [cleanupStream]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight">Voice Assistant</h2>
          <p className="text-sm text-muted-foreground">
            Record a short message and send it to the assistant.
          </p>
        </div>
        <div className="text-xs font-medium text-muted-foreground">Status: {statusLabel}</div>
      </div>

      <ErrorBanner message={error} onClose={() => setError(null)} />

      <RecorderControls
        isRecording={isRecording}
        isProcessing={isProcessing}
        onStart={startRecording}
        onStop={stopRecording}
      />

      <TranscriptView
        transcript={transcript}
        reply={reply}
        language={responseLanguage}
        ttsAudioUrl={ttsAudioUrl}
      />

      <div className="text-xs text-muted-foreground">Session: {sessionId}</div>
    </div>
  );
};
