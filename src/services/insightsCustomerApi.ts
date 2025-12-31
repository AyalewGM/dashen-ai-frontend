import { httpClient } from "./httpClient";

export interface CustomerSummary {
  monthSpend: number;
  monthIncome: number;
  netSavings: number;
  topCategories: { category: string; amount: number }[];
  billsThisMonth: Record<string, number>;
}

export type CustomerIntent = "SPENDING_TREND" | "BILLS_SUMMARY" | "SAVINGS_ADVICE" | "CATEGORY_BREAKDOWN";

export interface CustomerInsightsQueryRequest {
  intent?: CustomerIntent;
  question?: string;

  timeRange?: { start: string; end: string };
  filters?: Record<string, unknown>;
  customerId?: string;
}

export interface CustomerInsightsQueryResponse {
  answerText: string;
  chartData?: { labels: string[]; series: { name: string; data: number[] }[] };
  tableData?: Array<Record<string, unknown>>;
  metadata?: { latencyMs?: number };
}

export const getSummary = async (): Promise<CustomerSummary> => {
  const res = await httpClient.get<CustomerSummary>("/api/customer/insights/summary");
  return res.data;
};

export const queryInsights = async (payload: CustomerInsightsQueryRequest): Promise<CustomerInsightsQueryResponse> => {
  const res = await httpClient.post<CustomerInsightsQueryResponse>("/api/customer/insights/query", payload);
  return res.data;
};
