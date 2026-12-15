import { useMemo } from 'react';
import type { HeatmapMetric } from '../types/element';

interface HeatmapBarProps {
  metric: HeatmapMetric;
  min: number;
  max: number;
}

export function HeatmapBar({ metric, min, max }: HeatmapBarProps) {
  const gradient = useMemo(
    () => `linear-gradient(to right, ${metric.colorFrom}, ${metric.colorTo})`,
    [metric.colorFrom, metric.colorTo],
  );

  const fmt = (v: number) => {
    if (metric.key === 'yearDiscovered') return Math.round(v).toString();
    if (v >= 10000) return `${(v / 1000).toFixed(0)}k`;
    if (v >= 1000) return `${(v / 1000).toFixed(1)}k`;
    if (v >= 100) return Math.round(v).toString();
    return v.toFixed(2).replace(/\.?0+$/, '');
  };

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '8px 16px',
      background: 'var(--bg-elevated)',
      borderRadius: 8, border: '1px solid var(--rule)',
    }}>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 11,
        fontVariantNumeric: 'tabular-nums',
        color: metric.colorFrom, whiteSpace: 'nowrap', minWidth: 48, textAlign: 'right',
      }}>
        {fmt(min)}{metric.unit ? <span style={{ opacity: 0.6, marginLeft: 3 }}>{metric.unit}</span> : null}
      </span>
      <div style={{ flex: 1, height: 6, borderRadius: 3, background: gradient }} />
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 11,
        fontVariantNumeric: 'tabular-nums',
        color: metric.colorTo, whiteSpace: 'nowrap', minWidth: 48,
      }}>
        {fmt(max)}{metric.unit ? <span style={{ opacity: 0.6, marginLeft: 3 }}>{metric.unit}</span> : null}
      </span>
      <span style={{
        fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 600,
        color: 'var(--ink-3)', letterSpacing: '0.03em', marginLeft: 4, whiteSpace: 'nowrap',
      }}>
        {metric.label}
      </span>
    </div>
  );
}
