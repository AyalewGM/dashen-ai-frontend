import React, { useMemo } from "react";

import { SimpleBarChart, SimpleLineChart } from "../components/common/SimpleCharts";
import { CustomerSummary } from "../services/insightsCustomerApi";

export const SpendingCharts: React.FC<{
  summary: CustomerSummary;
  trendChart?: { labels: string[]; series: { name: string; data: number[] }[] } | null;
}> = ({ summary, trendChart = null }) => {
  const labels = useMemo(() => summary.topCategories.map((c) => c.category), [summary.topCategories]);
  const data = useMemo(() => summary.topCategories.map((c) => c.amount), [summary.topCategories]);

  // Demo trend derived from spend
  const trendLabels = trendChart?.labels || ["W1", "W2", "W3", "W4"];
  const trend =
    trendChart?.series?.[0]?.data ||
    [summary.monthSpend / 4 * 0.9, summary.monthSpend / 4 * 1.1, summary.monthSpend / 4 * 0.95, summary.monthSpend / 4 * 1.05].map((v) =>
      Math.round(v),
    );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-medium text-slate-900">Spending by Category</h3>
        <div className="mt-3">
          <SimpleBarChart labels={labels} data={data} />
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <h3 className="text-sm font-medium text-slate-900">Spending Trend</h3>
        <div className="mt-3">
          <SimpleLineChart labels={trendLabels} data={trend} />
        </div>
      </div>
    </div>
  );
};
