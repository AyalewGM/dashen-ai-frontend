import React from "react";

import { RiskLevel } from "../services/fraudApi";

interface Props {
  result: {
    riskScore: number;
    riskLevel: RiskLevel;
    reasons: string[];
    recommendedAction: string;
    explanation?: string | null;
    metadata: {
      engine: string;
      latencyMs: number;
    };
  };
}

const badgeClass = (level: RiskLevel) => {
  if (level === "low") return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
  if (level === "medium") return "bg-amber-50 text-amber-800 ring-1 ring-amber-200";
  return "bg-red-50 text-red-700 ring-1 ring-red-200";
};

export const FraudScoreResult: React.FC<Props> = ({ result }) => {
  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-slate-500">Risk score</div>
          <div className="text-3xl font-semibold text-slate-900">{result.riskScore}/100</div>
        </div>
        <div className={`h-fit rounded-full px-3 py-1 text-sm font-medium ${badgeClass(result.riskLevel)}`}>
          {result.riskLevel.toUpperCase()}
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <div>
          <div className="text-sm font-medium text-slate-800">Recommended action</div>
          <div className="text-sm text-slate-600">{result.recommendedAction}</div>
        </div>

        <div>
          <div className="text-sm font-medium text-slate-800">Reasons</div>
          {result.reasons.length === 0 ? (
            <div className="text-sm text-slate-600">No risk signals detected.</div>
          ) : (
            <ul className="mt-1 list-disc pl-5 text-sm text-slate-600">
              {result.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
        </div>

        {result.explanation && (
          <div>
            <div className="text-sm font-medium text-slate-800">Explanation</div>
            <pre className="mt-1 whitespace-pre-wrap rounded-md bg-slate-50 p-3 text-sm text-slate-700 ring-1 ring-slate-200">
              {result.explanation}
            </pre>
          </div>
        )}

        <div className="text-xs text-slate-400">
          Engine: {result.metadata.engine} · Latency: {result.metadata.latencyMs} ms
        </div>
      </div>
    </div>
  );
};
