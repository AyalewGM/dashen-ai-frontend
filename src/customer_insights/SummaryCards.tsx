import React from "react";

import { CustomerSummary } from "../services/insightsCustomerApi";

const Card: React.FC<{ title: string; value: string; subtitle?: string }> = ({ title, value, subtitle }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
    <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{title}</div>
    <div className="mt-2 text-2xl font-semibold text-slate-900">{value}</div>
    {subtitle && <div className="mt-1 text-xs text-slate-500">{subtitle}</div>}
  </div>
);

export const SummaryCards: React.FC<{ summary: CustomerSummary }> = ({ summary }) => {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card title="Month Spend" value={`${summary.monthSpend.toFixed(2)} ETB`} />
      <Card title="Month Income" value={`${summary.monthIncome.toFixed(2)} ETB`} />
      <Card title="Net Savings" value={`${summary.netSavings.toFixed(2)} ETB`} />
    </div>
  );
};
