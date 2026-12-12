import { useMemo } from 'react';
import type { HeatmapMetric } from '../types/element';

interface HeatmapBarProps {
  metric: HeatmapMetric;
  min: number;
  max: number;
}

function interpolateColor(from: string, to: string, t: number): string {
  const hex = (h: string) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];
  const [r1, g1, b1] = hex(from);
  const [r2, g2, b2] = hex(to);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `rgb(${r},${g},${b})`;
}

export function HeatmapBar({ metric, min, max }: HeatmapBarProps) {
  const gradient = useMemo(
    () => `linear-gradient(to right, ${metric.colorFrom}, ${metric.colorTo})`,
    [metric],
  );

  const fmt = (v: number) => {
    if (metric.key === 'yearDiscovered') return Math.round(v).toString();
    if (v >= 1000) return `${(v / 1000).toFixed(1)}k`;
    if (v >= 100) return Math.round(v).toString();
    return v.toFixed(2).replace(/\.?0+$/, '');
  };

  return (
    <div className="flex items-center gap-3 px-4 py-2 text-xs">
      <span style={{ color: interpolateColor(metric.colorFrom, metric.colorTo, 0) }} className="font-tabular w-14 text-right shrink-0">
        {fmt(min)} {metric.unit && <span className="opacity-60">{metric.unit}</span>}
      </span>
      <div
        className="flex-1 h-2 rounded-full"
        style={{ background: gradient }}
      />
      <span style={{ color: interpolateColor(metric.colorFrom, metric.colorTo, 1) }} className="font-tabular w-14 shrink-0">
        {fmt(max)} {metric.unit && <span className="opacity-60">{metric.unit}</span>}
      </span>
      <span className="text-[#64748b] font-medium ml-1 shrink-0">{metric.label}</span>
    </div>
  );
}
