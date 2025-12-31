import React from "react";

import { InternalKpis } from "../services/insightsInternalApi";

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
    <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{title}</div>
    <div className="mt-2 text-sm text-slate-700">{children}</div>
  </div>
);

export const KpiGrid: React.FC<{ kpis: InternalKpis }> = ({ kpis }) => {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card title="Deposits Trend">{kpis.depositsTrend.join(", ")}</Card>
      <Card title="Loans Trend">{kpis.loansTrend.join(", ")}</Card>
      <Card title="NPL Proxy">{kpis.nplProxy}%</Card>
      <Card title="Digital Adoption">{Math.round(kpis.digitalAdoption * 100)}%</Card>
      <Card title="Fraud Alerts Summary">
        <pre className="whitespace-pre-wrap text-xs text-slate-600">{JSON.stringify(kpis.fraudAlertsSummary, null, 2)}</pre>
      </Card>
      <Card title="Support Volume">
        <pre className="whitespace-pre-wrap text-xs text-slate-600">{JSON.stringify(kpis.supportVolume, null, 2)}</pre>
      </Card>
    </div>
  );
};
