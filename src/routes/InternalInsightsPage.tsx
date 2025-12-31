import React, { useEffect, useState } from "react";

import { ErrorBanner } from "../components/common/ErrorBanner";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { KpiGrid } from "../internal_insights/KpiGrid";
import { MetricExplorer } from "../internal_insights/MetricExplorer";
import { InternalKpis, getKpis, seedDemo } from "../services/insightsInternalApi";

export const InternalInsightsPage: React.FC = () => {
  const [kpis, setKpis] = useState<InternalKpis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await getKpis();
        setKpis(res);
      } catch (e) {
        console.error(e);
        setError("Unable to load KPIs right now. Showing demo values.");
        setKpis({
          depositsTrend: [100, 103, 106.5, 110.2],
          loansTrend: [80, 81.5, 83, 85],
          nplProxy: 2.4,
          digitalAdoption: 0.62,
          fraudAlertsSummary: { open: 12, critical: 2 },
          supportVolume: { tickets: 340, avgHandleTimeSec: 290 },
        });
      } finally {
        setIsLoading(false);
      }
  };

  useEffect(() => {
    load();
  }, []);

  const onSeedDemo = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await seedDemo();
      await load();
    } catch (e) {
      console.error(e);
      setError("Unable to load demo data right now.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Internal Insights</h1>
          <p className="text-sm text-slate-600">Bank-wide KPIs and metric exploration (demo).</p>
        </div>

        <button
          type="button"
          onClick={onSeedDemo}
          disabled={isLoading}
          className="rounded-md bg-white px-3 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 disabled:opacity-50"
        >
          Load Demo Data
        </button>
      </div>

      <ErrorBanner message={error} onClose={() => setError(null)} />
      {isLoading && <LoadingSpinner />}

      {kpis && <KpiGrid kpis={kpis} />}

      <div className="pt-2">
        <h2 className="text-lg font-medium text-slate-900">Metric Explorer</h2>
        <p className="text-sm text-slate-600">Explore a metric over time with optional segmentation.</p>
        <div className="mt-3">
          <MetricExplorer />
        </div>
      </div>
    </div>
  );
};
