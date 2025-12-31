import React from "react";

import { InternalKpis } from "../services/insightsInternalApi";

const fmtNumber = (n: number) => {
  if (!Number.isFinite(n)) return "-";
  return Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(n);
};

const pctChange = (prev: number, curr: number) => {
  if (!Number.isFinite(prev) || !Number.isFinite(curr) || prev === 0) return null;
  return ((curr - prev) / Math.abs(prev)) * 100;
};

const TrendPill: React.FC<{ value: number | null }> = ({ value }) => {
  if (value === null || !Number.isFinite(value)) return null;
  const positive = value >= 0;
  return (
    <span
      className={
        "ml-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 " +
        (positive
          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
          : "bg-rose-50 text-rose-700 ring-rose-200")
      }
    >
      {positive ? "+" : ""}
      {fmtNumber(value)}%
    </span>
  );
};

const KpiCard: React.FC<{ title: string; value: string; trendPct?: number | null; sub?: string }> = ({
  title,
  value,
  trendPct = null,
  sub,
}) => (
  <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
    <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{title}</div>
    <div className="mt-2 flex items-baseline gap-2">
      <div className="text-2xl font-semibold text-slate-900">{value}</div>
      <TrendPill value={trendPct} />
    </div>
    {sub && <div className="mt-1 text-xs text-slate-500">{sub}</div>}
  </div>
);

const last = (arr: number[]) => (arr.length ? arr[arr.length - 1] : NaN);
const prev = (arr: number[]) => (arr.length > 1 ? arr[arr.length - 2] : NaN);

const sumNumbers = (obj: { [k: string]: unknown } | null | undefined): number =>
  Object.values(obj || {}).reduce<number>(
    (acc, v) => (typeof v === "number" && Number.isFinite(v) ? acc + v : acc),
    0,
  );

export const KpiGrid: React.FC<{ kpis: InternalKpis }> = ({ kpis }) => {
  const depositsCurr = last(kpis.depositsTrend || []);
  const depositsPrev = prev(kpis.depositsTrend || []);
  const loansCurr = last(kpis.loansTrend || []);
  const loansPrev = prev(kpis.loansTrend || []);

  const fraudTotal = sumNumbers(kpis.fraudAlertsSummary);
  const supportTotal = sumNumbers(kpis.supportVolume);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <KpiCard
        title="Deposits"
        value={fmtNumber(depositsCurr)}
        trendPct={pctChange(depositsPrev, depositsCurr)}
        sub="Latest period"
      />
      <KpiCard
        title="Loans"
        value={fmtNumber(loansCurr)}
        trendPct={pctChange(loansPrev, loansCurr)}
        sub="Latest period"
      />
      <KpiCard title="NPL Proxy" value={`${fmtNumber(kpis.nplProxy)}%`} sub="Lower is better" />
      <KpiCard title="Digital Adoption" value={`${fmtNumber(Math.round((kpis.digitalAdoption || 0) * 100))}%`} />

      <KpiCard title="Fraud Alerts (Total)" value={fmtNumber(fraudTotal)} />
      <KpiCard title="Support Volume (Total)" value={fmtNumber(supportTotal)} />

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:col-span-2">
        <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Fraud Alerts Detail</div>
        <pre className="mt-2 whitespace-pre-wrap text-xs text-slate-600">{JSON.stringify(kpis.fraudAlertsSummary, null, 2)}</pre>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:col-span-2">
        <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Support Detail</div>
        <pre className="mt-2 whitespace-pre-wrap text-xs text-slate-600">{JSON.stringify(kpis.supportVolume, null, 2)}</pre>
      </div>
    </div>
  );
};
