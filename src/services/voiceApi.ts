import { httpClient } from "./httpClient";

export interface VoiceQueryResponse {
  transcript: string;
  reply: string;
  language: string;
  ttsAudioUrl?: string | null;
}

export interface NotificationTemplate {
  id: string;
  title: string;
  body: string;
}

export interface SendNotificationPayload {
  templateId: string;
  channel: string;
  previewOnly: boolean;
}

export interface SendNotificationResponse {
  status: string;
  message: string;
}

export const sendVoiceQuery = async (
  audioBlob: Blob,
  sessionId: string,
): Promise<VoiceQueryResponse> => {
  const formData = new FormData();
  formData.append("audio_file", audioBlob, "audio.webm");
  formData.append("session_id", sessionId);

  const { data } = await httpClient.post<VoiceQueryResponse>("/api/voice/query", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

export const getNotificationTemplates = async (): Promise<NotificationTemplate[]> => {
  const { data } = await httpClient.get<NotificationTemplate[]>("/api/voice/templates");
  return data;
};

export const sendNotification = async (
  payload: SendNotificationPayload,
): Promise<SendNotificationResponse> => {
  const { data } = await httpClient.post<SendNotificationResponse>("/api/voice/send", payload);
  return data;
};
