import React, { useMemo, useState, useEffect } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { SimpleBarChart, SimpleLineChart } from "../components/common/SimpleCharts";
import { InternalQueryRequest, InternalQueryResponse, queryMetric } from "../services/insightsInternalApi";

const metricOptions = ["deposits", "loans", "npl_proxy", "digital_adoption", "fraud_alerts", "support_volume"];

const quickRange = (days: number) => {
  const end = new Date();
  const start = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
};

const ytdRange = () => {
  const end = new Date();
  const start = new Date(end.getFullYear(), 0, 1);
  return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
};

export const MetricExplorer: React.FC = () => {
  const [metricName, setMetricName] = useState(metricOptions[0]);
  const [rangeKey, setRangeKey] = useState<"30" | "180" | "ytd">("30");
  const [segmentType, setSegmentType] = useState<"" | "region" | "product" | "channel">("");
  const [segmentValue, setSegmentValue] = useState<string>("");
  const [chartKind, setChartKind] = useState<"line" | "bar">("line");

  const [result, setResult] = useState<InternalQueryResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const timeRange = useMemo(() => {
    if (rangeKey === "180") return quickRange(180);
    if (rangeKey === "ytd") return ytdRange();
    return quickRange(30);
  }, [rangeKey]);

  useEffect(() => {
    setChartKind(segmentType ? "bar" : "line");
  }, [segmentType]);

  const run = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const payload: InternalQueryRequest = {
        metricName,
        timeRange,
        segment: segmentType && segmentValue.trim() ? { type: segmentType, value: segmentValue.trim() } : null,
      };
      const res = await queryMetric(payload);
      setResult(res);
    } catch (e) {
      console.error(e);
      setError("Unable to query insights right now. Showing demo data.");
      setResult({
        chartData: {
          labels: ["W1", "W2", "W3", "W4"],
          series: [{ name: metricName, data: [10, 12, 11, 13] }],
        },
        narrativeSummary: "Demo fallback data.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-600">Metric</label>
          <select
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            value={metricName}
            onChange={(e) => setMetricName(e.target.value)}
          >
            {metricOptions.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600">Time range</label>
          <select
            className="mt-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            value={rangeKey}
            onChange={(e) => setRangeKey(e.target.value as "30" | "180" | "ytd")}
          >
            <option value="30">Last 30 days</option>
            <option value="180">Last 6 months</option>
            <option value="ytd">YTD</option>
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-600">Segment type (optional)</label>
          <select
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            value={segmentType}
            onChange={(e) => setSegmentType(e.target.value as any)}
          >
            <option value="">None</option>
            <option value="region">Region</option>
            <option value="product">Product</option>
            <option value="channel">Channel</option>
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-xs font-medium text-slate-600">Segment value</label>
          <input
            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            value={segmentValue}
            onChange={(e) => setSegmentValue(e.target.value)}
            placeholder="e.g. Addis Ababa"
            disabled={!segmentType}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600">Chart</label>
          <select
            className="mt-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
            value={chartKind}
            onChange={(e) => setChartKind(e.target.value as "line" | "bar")}
          >
            <option value="line">Line</option>
            <option value="bar">Bar</option>
          </select>
        </div>

        <button
          type="button"
          onClick={run}
          className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Run
        </button>
      </div>

      <div className="mt-4">
        <ErrorBanner message={error} onClose={() => setError(null)} />
        {isLoading && <LoadingSpinner />}

        {result && (
          <div className="space-y-3">
            {chartKind === "bar" ? (
              <SimpleBarChart labels={result.chartData.labels} data={result.chartData.series[0]?.data || []} />
            ) : (
              <SimpleLineChart labels={result.chartData.labels} data={result.chartData.series[0]?.data || []} />
            )}

            {result.narrativeSummary && (
              <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                <div className="text-xs font-medium uppercase tracking-wide text-slate-500">AI Analyst Note</div>
                <div className="mt-1">{result.narrativeSummary}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
