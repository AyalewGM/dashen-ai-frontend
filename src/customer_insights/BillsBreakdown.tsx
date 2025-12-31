import React from "react";

export const BillsBreakdown: React.FC<{ bills: Record<string, number> }> = ({ bills }) => {
  const entries = Object.entries(bills || {});
  if (!entries.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
        No bills data available.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-medium text-slate-900">Bills This Month</h3>
      <div className="mt-3 space-y-2">
        {entries.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between text-sm">
            <span className="capitalize text-slate-600">{k}</span>
            <span className="font-medium text-slate-900">{v.toFixed(2)} ETB</span>
          </div>
        ))}
      </div>
    </div>
  );
};
