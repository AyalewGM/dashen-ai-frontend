import { httpClient } from "./httpClient";

export interface ChatRequestPayload {
  sessionId: string;
  message: string;
}

export interface ChatMetadata {
  model: string;
  latencyMs: number;
  sourceDocs?: string[] | null;
}

export interface ChatResponsePayload {
  reply: string;
  language: string;
  metadata: ChatMetadata;
}

export const sendChatMessage = async (
  payload: ChatRequestPayload,
): Promise<ChatResponsePayload> => {
  const { data } = await httpClient.post<ChatResponsePayload>("/api/chat", payload);
  return data;
};
