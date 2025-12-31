import React from "react";

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export const SimpleLineChart: React.FC<{ labels: string[]; data: number[] }> = ({ labels, data }) => {
  const width = 520;
  const height = 180;
  const pad = 20;

  if (!data.length) return <div className="text-sm text-slate-500">No data</div>;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data
    .map((y, i) => {
      const x = pad + (i * (width - 2 * pad)) / Math.max(1, data.length - 1);
      const yy = pad + (1 - (y - min) / range) * (height - 2 * pad);
      return `${x},${yy}`;
    })
    .join(" ");

  return (
    <div className="w-full overflow-x-auto">
      <svg width={width} height={height} className="rounded-md bg-slate-50 ring-1 ring-slate-200">
        <polyline points={points} fill="none" stroke="#2563eb" strokeWidth="2" />
      </svg>
      <div className="mt-2 flex justify-between text-xs text-slate-500">
        {labels.slice(0, 6).map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
};

export const SimpleBarChart: React.FC<{ labels: string[]; data: number[] }> = ({ labels, data }) => {
  const width = 520;
  const height = 180;
  const pad = 20;

  if (!data.length) return <div className="text-sm text-slate-500">No data</div>;

  const max = Math.max(...data, 1);
  const barW = (width - 2 * pad) / data.length;

  return (
    <div className="w-full overflow-x-auto">
      <svg width={width} height={height} className="rounded-md bg-slate-50 ring-1 ring-slate-200">
        {data.map((v, i) => {
          const h = ((height - 2 * pad) * v) / max;
          const x = pad + i * barW + barW * 0.15;
          const y = height - pad - h;
          const w = barW * 0.7;
          return <rect key={i} x={x} y={y} width={w} height={clamp(h, 0, height)} fill="#60a5fa" />;
        })}
      </svg>
      <div className="mt-2 flex justify-between text-xs text-slate-500">
        {labels.slice(0, 6).map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
};
