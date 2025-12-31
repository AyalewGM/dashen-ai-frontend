import React, { useEffect, useState } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { BillsBreakdown } from "../customer_insights/BillsBreakdown";
import { InsightsChatPanel } from "../customer_insights/InsightsChatPanel";
import { SpendingCharts } from "../customer_insights/SpendingCharts";
import { SummaryCards } from "../customer_insights/SummaryCards";
import { CustomerInsightsQueryResponse, CustomerSummary, getSummary, queryInsights } from "../services/insightsCustomerApi";

export const MyMoneyInsightsPage: React.FC = () => {
  const [summary, setSummary] = useState<CustomerSummary | null>(null);
  const [trend, setTrend] = useState<CustomerInsightsQueryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await getSummary();
      setSummary(res);

      try {
        const end = new Date();
        const start = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        const tr = { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
        const trendRes = await queryInsights({ intent: "SPENDING_TREND", timeRange: tr });
        setTrend(trendRes);
      } catch (e) {
        console.warn("Unable to load trend chart; falling back to derived trend", e);
        setTrend(null);
      }
    } catch (e) {
      console.error(e);
      setError("Unable to load your insights right now. Showing demo values.");
      setSummary({
        monthSpend: 1350,
        monthIncome: 2200,
        netSavings: 850,
        topCategories: [
          { category: "groceries", amount: 450 },
          { category: "transport", amount: 260 },
          { category: "utilities", amount: 200 },
        ],
        billsThisMonth: { water: 120, electricity: 280, telecom: 150 },
      });
      setTrend(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    load();

    const handler = () => {
      load();
    };
    window.addEventListener("dashen_language_changed", handler);
    return () => window.removeEventListener("dashen_language_changed", handler);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">My Money Insights</h1>
          <p className="text-sm text-slate-600">Your personal spending and bills insights (demo).</p>
        </div>

        <button
          type="button"
          onClick={load}
          disabled={isLoading}
          className="rounded-md bg-white px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 disabled:opacity-50"
        >
          Refresh
        </button>
      </div>

      <ErrorBanner message={error} onClose={() => setError(null)} />
      {isLoading && <LoadingSpinner />}

      {summary && (
        <>
          <SummaryCards summary={summary} />
          <SpendingCharts summary={summary} trendChart={trend?.chartData || null} />
          <div className="grid gap-4 lg:grid-cols-2">
            <BillsBreakdown bills={summary.billsThisMonth} />
            <InsightsChatPanel />
          </div>
        </>
      )}
    </div>
  );
};
