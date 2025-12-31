import React, { useEffect, useState } from "react";

import { useSession } from "../context/SessionContext";
import { useLanguage, type LanguageCode } from "../context/LanguageContext";
import { ErrorBanner } from "../components/common/ErrorBanner";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { sendChatMessage } from "../services/chatApi";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { ChatInput } from "./ChatInput";
import { ChatRole, MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  timestamp: Date;
}

type StoredChatMessage = Omit<ChatMessage, "timestamp"> & { timestamp: string };

const getDayPartKey = (): "morning" | "afternoon" | "evening" => {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
};

const buildGreeting = (language: LanguageCode): string => {
  const part = getDayPartKey();

  if (language === "am") {
    const dayPart = part === "morning" ? "እንደምን አደሩ" : part === "afternoon" ? "እንደምን አላችሁ" : "እንደምን አመሹ";
    return `ሰላም። ${dayPart}። እኔ የዳሸን ረዳት ነኝ። ወደ ዳሸን ባንክ እንኳን በደህና መጡ። ዛሬ እንዴት ልረዳዎት?`;
  }

  if (language === "om") {
    const dayPart = part === "morning" ? "Ganama nagaan" : part === "afternoon" ? "Bara galgalaa nagaan" : "Galgalatti nagaan";
    return `Akkam. ${dayPart}. Ani gargaaraa Dashen dha. Baga nagaan gara Baankii Dashen dhuftan. Har'a akkamitti isin gargaaru?`;
  }

  if (language === "ti") {
    const dayPart = part === "morning" ? "ንግሆ ደሓን" : part === "afternoon" ? "ድሕሪ ቀትሪ ደሓን" : "ምሸት ደሓን";
    return `ሰላም። ${dayPart}። ኣነ ሓጋዚ ዳሸን እየ። ናብ ባንክ ዳሸን እንቋዕ ብደሓን መጻእኩም። ሎሚ ብኸመይ ክሕግዝኩም?`;
  }

  if (language === "so") {
    const dayPart = part === "morning" ? "Subax wanaagsan" : part === "afternoon" ? "Galab wanaagsan" : "Fiid wanaagsan";
    return `Salaan. ${dayPart}. Waxaan ahay kaaliyaha Dashen. Ku soo dhawoow Bangiga Dashen. Sideen kuu caawin karaa maanta?`;
  }

  const dayPart = part === "morning" ? "Good morning" : part === "afternoon" ? "Good afternoon" : "Good evening";
  return `Hello. ${dayPart}. I am Dashen's assistant. Welcome to Dashen Bank. How can I assist you today?`;
};

const createSystemWelcome = (text: string): ChatMessage => ({
  id: "system-welcome",
  role: "system",
  text,
  timestamp: new Date(),
});

export const ChatWindow: React.FC = () => {
  const { sessionId } = useSession();
  const { language } = useLanguage();

  const storageKey = `dashen_chat_messages_v1:${sessionId}`;

  const loadMessages = (): ChatMessage[] => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return [createSystemWelcome(buildGreeting(language))];
      const parsed = JSON.parse(raw) as StoredChatMessage[];
      if (!Array.isArray(parsed) || parsed.length === 0) return [createSystemWelcome(buildGreeting(language))];
      const restored = parsed
        .filter((m) => m && typeof m.id === "string" && typeof m.role === "string" && typeof m.text === "string")
        .map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
      return restored.length ? restored : [createSystemWelcome(buildGreeting(language))];
    } catch {
      return [createSystemWelcome(buildGreeting(language))];
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => [createSystemWelcome(buildGreeting(language))]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setMessages(loadMessages());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  useEffect(() => {
    const greet = () => {
      setMessages((prev) => {
        const greetingText = buildGreeting(language);

        const hasUserOrAssistant = prev.some((m) => m.role === "user" || m.role === "assistant");
        const welcomeIdx = prev.findIndex((m) => m.id === "system-welcome");

        if (!hasUserOrAssistant) {
          if (welcomeIdx >= 0) {
            const next = [...prev];
            next[welcomeIdx] = { ...next[welcomeIdx], text: greetingText, timestamp: new Date() };
            return next;
          }
          return [createSystemWelcome(greetingText), ...prev];
        }

        // If a conversation already started, greet again in the newly selected language.
        return [...prev, { id: crypto.randomUUID(), role: "system", text: greetingText, timestamp: new Date() }];
      });
    };

    greet();
  }, [language]);

  useEffect(() => {
    try {
      const payload: StoredChatMessage[] = messages.map((m) => ({
        ...m,
        timestamp: m.timestamp.toISOString(),
      }));
      localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, storageKey]);

  const handleSubmit = async () => {
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    const now = new Date();
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", text: trimmed, timestamp: now };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setError(null);
    setIsSending(true);

    try {
      const response = await sendChatMessage({
        sessionId,
        message: trimmed,
      });
      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: response.reply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      console.error(err);
      setError("Unable to reach Dashen Concierge AI. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleClear = () => {
    setMessages([createSystemWelcome(buildGreeting(language))]);
    setError(null);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex flex-col">
          <span className="text-xs font-medium text-muted-foreground">Session</span>
          <span className="text-sm font-semibold tracking-tight">{sessionId.slice(0, 8)}…</span>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={handleClear}>
          New conversation
        </Button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((m) => (
          <MessageBubble key={m.id} role={m.role} text={m.text} timestamp={m.timestamp} />
        ))}
        {isSending && <TypingIndicator />}
      </div>

      <div className="border-t px-4 py-4">
        <ErrorBanner message={error} onClose={() => setError(null)} />
        {isSending && <LoadingSpinner />}
        <ChatInput value={input} onChange={setInput} onSubmit={handleSubmit} disabled={isSending} />
      </div>
    </Card>
  );
};
