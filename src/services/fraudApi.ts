import { httpClient } from "./httpClient";

export type RiskLevel = "low" | "medium" | "high";

export interface TransactionEventPayload {
  eventId: string;
  sessionId?: string;
  customerId?: string;
  timestamp: string;
  amount: number;
  currency: string;
  channel: string;
  merchant?: string | null;
  location?: {
    country?: string | null;
    city?: string | null;
  } | null;
  device?: {
    deviceId?: string | null;
    ip?: string | null;
  } | null;
  eventType: string;
}

export interface FraudScoreRequestPayload {
  event: TransactionEventPayload;
}

export interface FraudScoreResponsePayload {
  riskScore: number;
  riskLevel: RiskLevel;
  reasons: string[];
  recommendedAction: string;
  explanation?: string | null;
  metadata: {
    engine: string;
    latencyMs: number;
  };
}

export interface FraudAlertsRequestPayload {
  events: TransactionEventPayload[];
}

export interface AlertPayload {
  alertId: string;
  severity: RiskLevel;
  summary: string;
  supportingSignals: string[];
  timestamp: string;
}

export interface FraudAlertsResponsePayload {
  topAlerts: AlertPayload[];
  metadata: {
    engine: string;
    latencyMs: number;
  };
}

export const scoreFraud = async (
  payload: FraudScoreRequestPayload,
): Promise<FraudScoreResponsePayload> => {
  const { data } = await httpClient.post<FraudScoreResponsePayload>("/api/fraud/score", payload);
  return data;
};

export const getFraudAlerts = async (
  payload: FraudAlertsRequestPayload,
): Promise<FraudAlertsResponsePayload> => {
  const { data } = await httpClient.post<FraudAlertsResponsePayload>("/api/fraud/alerts", payload);
  return data;
};
