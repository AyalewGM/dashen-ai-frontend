import { httpClient } from "./httpClient";

export interface InternalKpis {
  depositsTrend: number[];
  loansTrend: number[];
  nplProxy: number;
  digitalAdoption: number;
  fraudAlertsSummary: { [k: string]: unknown };
  supportVolume: { [k: string]: unknown };
}

export interface InternalQueryRequest {
  metricName: string;
  timeRange: { start: string; end: string };
  segment?: Record<string, unknown> | null;
}

export interface InternalQueryResponse {
  chartData: { labels: string[]; series: { name: string; data: number[] }[] };
  narrativeSummary?: string;
  metadata?: { latencyMs?: number };
}

export const getKpis = async (): Promise<InternalKpis> => {
  const res = await httpClient.get<InternalKpis>("/api/internal/insights/kpis");
  return res.data;
};

export const queryMetric = async (payload: InternalQueryRequest): Promise<InternalQueryResponse> => {
  const res = await httpClient.post<InternalQueryResponse>("/api/internal/insights/query", payload);
  return res.data;
};

export const seedDemo = async (): Promise<{ status: string; counts: Record<string, number> }> => {
  const res = await httpClient.post<{ status: string; counts: Record<string, number> }>(
    "/api/internal/ingestion/seed-demo",
  );
  return res.data;
};
