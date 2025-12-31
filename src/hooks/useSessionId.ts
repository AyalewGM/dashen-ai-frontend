import { useEffect, useState } from "react";

const STORAGE_KEY = "dashen.sessionId";

const generateSessionId = (): string => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `session_${Math.random().toString(36).slice(2)}`;
};

export const useSessionId = (): string => {
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    const existing = window.localStorage.getItem(STORAGE_KEY);
    if (existing) {
      setSessionId(existing);
      return;
    }
    const fresh = generateSessionId();
    window.localStorage.setItem(STORAGE_KEY, fresh);
    setSessionId(fresh);
  }, []);

  return sessionId;
};
