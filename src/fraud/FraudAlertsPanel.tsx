import React, { useMemo } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { AlertPayload, TransactionEventPayload } from "../services/fraudApi";
import { generateDemoEvents } from "./DemoEvents";

interface Props {
  onGenerate: (payload: { events: TransactionEventPayload[] }) => Promise<void>;
  isLoading: boolean;
  alerts: AlertPayload[] | null;
  error: string | null;
  setError: (msg: string | null) => void;
  setEventsPayload: React.Dispatch<React.SetStateAction<TransactionEventPayload[]>>;
  eventsPayload: TransactionEventPayload[];
  metadata?: { engine: string; latencyMs: number } | null;
}

const badgeClass = (severity: "low" | "medium" | "high") => {
  if (severity === "low") return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
  if (severity === "medium") return "bg-amber-50 text-amber-800 ring-1 ring-amber-200";
  return "bg-red-50 text-red-700 ring-1 ring-red-200";
};

const nowIso = () => new Date().toISOString();

export const FraudAlertsPanel: React.FC<Props> = ({
  onGenerate,
  isLoading,
  alerts,
  error,
  setError,
  eventsPayload,
  setEventsPayload,
  metadata,
}) => {
  const handleLoadDemo = () => {
    setEventsPayload(generateDemoEvents(8));
    setError(null);
  };

  const handleQuickAddRow = () => {
    setEventsPayload((prev) => [
      ...prev,
      {
        eventId: crypto.randomUUID(),
        timestamp: nowIso(),
        amount: 100,
        currency: "ETB",
        channel: "mobile",
        eventType: "transfer",
      },
    ]);
  };

  const handleUpdate = (idx: number, patch: Partial<TransactionEventPayload>) => {
    setEventsPayload((prev) => prev.map((e, i) => (i === idx ? { ...e, ...patch } : e)));
  };

  const handleDelete = (idx: number) => {
    setEventsPayload((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async () => {
    if (isLoading) return;
    await onGenerate({ events: eventsPayload });
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Generate Alerts</h2>
          <p className="text-sm text-slate-600">Analyze recent activity and surface top anomalies for review.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="h-fit rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleLoadDemo}
            disabled={isLoading}
          >
            Load Demo Events
          </button>
          <button
            type="button"
            className="h-fit rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleQuickAddRow}
            disabled={isLoading}
          >
            + Row
          </button>
        </div>
      </div>

      <div className="mt-4">
        <ErrorBanner message={error} onClose={() => setError(null)} />

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-3 py-2">Event type</th>
                <th className="px-3 py-2">Channel</th>
                <th className="px-3 py-2">Amount</th>
                <th className="px-3 py-2">Timestamp</th>
                <th className="px-3 py-2"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {eventsPayload.length === 0 ? (
                <tr>
                  <td className="px-3 py-3 text-slate-500" colSpan={5}>
                    No events. Click “Load Demo” or “+ Row”.
                  </td>
                </tr>
              ) : (
                eventsPayload.map((e, idx) => (
                  <tr key={e.eventId || idx}>
                    <td className="px-3 py-2">
                      <select
                        className="w-full rounded-md border border-slate-300 px-2 py-1"
                        value={e.eventType}
                        onChange={(ev) => handleUpdate(idx, { eventType: ev.target.value })}
                        disabled={isLoading}
                      >
                        <option value="transfer">transfer</option>
                        <option value="card_payment">card_payment</option>
                        <option value="login">login</option>
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <select
                        className="w-full rounded-md border border-slate-300 px-2 py-1"
                        value={e.channel}
                        onChange={(ev) => handleUpdate(idx, { channel: ev.target.value })}
                        disabled={isLoading}
                      >
                        <option value="mobile">mobile</option>
                        <option value="web">web</option>
                        <option value="atm">atm</option>
                        <option value="branch">branch</option>
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <input
                        className="w-28 rounded-md border border-slate-300 px-2 py-1"
                        type="number"
                        value={e.amount}
                        onChange={(ev) => handleUpdate(idx, { amount: Number(ev.target.value) })}
                        disabled={isLoading}
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        className="w-[280px] rounded-md border border-slate-300 px-2 py-1"
                        value={e.timestamp}
                        onChange={(ev) => handleUpdate(idx, { timestamp: ev.target.value })}
                        disabled={isLoading}
                      />
                    </td>
                    <td className="px-3 py-2 text-right">
                      <button
                        type="button"
                        className="text-xs font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50"
                        onClick={() => handleDelete(idx)}
                        disabled={isLoading}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          className="mt-3 w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          onClick={handleSubmit}
          disabled={isLoading || eventsPayload.length === 0}
        >
          Generate Alerts
        </button>

        {isLoading && <LoadingSpinner />}

        {alerts && (
          <div className="mt-4 space-y-3">
            <div className="text-xs text-slate-400">
              Engine: {metadata?.engine} · Latency: {metadata?.latencyMs} ms
            </div>

            {alerts.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                No alerts detected for the provided events.
              </div>
            ) : (
              alerts.map((a) => (
                <div key={a.alertId} className="rounded-lg border border-slate-200 bg-white p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{a.summary}</div>
                      <div className="mt-1 text-xs text-slate-500">{a.timestamp}</div>
                    </div>
                    <div className={`h-fit rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(a.severity)}`}>
                      {a.severity.toUpperCase()}
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="text-xs font-medium text-slate-700">Supporting signals</div>
                    {a.supportingSignals.length === 0 ? (
                      <div className="text-xs text-slate-500">None</div>
                    ) : (
                      <ul className="mt-1 list-disc pl-5 text-xs text-slate-600">
                        {a.supportingSignals.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
