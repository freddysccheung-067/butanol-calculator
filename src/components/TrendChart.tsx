import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { useMemo } from 'react';
import type { ElementRecord } from '../types/element';
import { HEATMAP_METRICS } from '../types/element';
import { elementByZ } from '../data/elements';
import { CATEGORY_COLORS } from './ElementTile';

interface TrendChartProps {
  elements: ElementRecord[];
  metricKey: string;
  onMetricChange: (key: string) => void;
  onSelectElement?: (el: ElementRecord) => void;
}

interface DataPoint {
  z: number;
  value: number;
  name: string;
  symbol: string;
  category: string;
  color: string;
}

interface AnomalyMarker {
  z: number;
  label: string;
  description: string;
}

function CustomDot(props: { cx?: number; cy?: number; payload?: DataPoint; isSelected?: boolean }) {
  const { cx = 0, cy = 0, payload, isSelected } = props;
  if (!payload) return null;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={isSelected ? 6 : 4}
      fill={payload.color}
      fillOpacity={0.75}
      stroke={payload.color}
      strokeWidth={isSelected ? 2 : 0.5}
      style={{ transition: 'all 0.2s ease' }}
    />
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: DataPoint }> }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      style={{ borderRadius: 8, border: '1px solid var(--rule-strong)', padding: 10, fontSize: 12, boxShadow: 'var(--shadow-float)', background: 'var(--bg-surface)', color: 'var(--ink)', minWidth: 140 }}
    >
      <div style={{ fontWeight: 700, fontSize: 14, color: d.color }}>{d.symbol}</div>
      <div style={{ color: 'var(--ink-3)', marginTop: 2 }}>{d.name}</div>
      <div style={{ fontFamily: 'var(--font-mono)', marginTop: 6, fontVariantNumeric: 'tabular-nums', color: 'var(--accent)' }}>{d.value.toFixed(3)}</div>
      <div style={{ color: 'var(--ink-4)', fontSize: 10 }}>Z = {d.z}</div>
    </div>
  );
}

// Anomaly markers by metric
const ANOMALIES: Partial<Record<string, AnomalyMarker[]>> = {
  atomicRadius: [
    { z: 55, label: 'Lanthanide\nContraction', description: 'Atomic radius plateaus due to 4f filling' },
    { z: 37, label: 'Period 5\nTransition', description: 'Dip as d-orbitals fill' },
  ],
  ionizationEnergy: [
    { z: 2, label: 'He peak', description: 'Noble gas stability' },
    { z: 10, label: 'Ne peak', description: 'Noble gas stability' },
    { z: 18, label: 'Ar peak', description: 'Noble gas stability' },
    { z: 36, label: 'Kr peak', description: 'Noble gas stability' },
  ],
  electronegativity: [
    { z: 9, label: 'F max', description: 'Most electronegative' },
    { z: 1, label: 'H anomaly', description: 'High despite low Z' },
  ],
  density: [
    { z: 26, label: 'Fe peak', description: 'High nuclear charge, compact d-shell' },
    { z: 79, label: 'Au high', description: 'High Z, relativistic effects' },
  ],
};

// TrendChart data and prefersReducedMotion are computed once per metric change
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function TrendChart({ elements, metricKey, onMetricChange, onSelectElement }: TrendChartProps) {
  const metric = HEATMAP_METRICS.find((m) => m.key === metricKey) ?? HEATMAP_METRICS[0];
  const anomalies = ANOMALIES[metric.key as string] ?? [];

  const data = useMemo((): DataPoint[] => elements
    .map((el) => {
      const raw = el[metric.key as keyof ElementRecord];
      const value = typeof raw === 'number' ? raw : null;
      if (value === null) return null;
      return {
        z: el.atomicNumber,
        value,
        name: el.name,
        symbol: el.symbol,
        category: el.category as string,
        color: CATEGORY_COLORS[el.category] ?? 'var(--cat-unknown)',
      } satisfies DataPoint;
    })
    .filter((d): d is NonNullable<typeof d> => d !== null)
    .sort((a, b) => a.z - b.z),
  [elements, metric.key]);

  // Period boundaries for reference lines (Z at start of each period)
  const periodBounds = [2, 10, 18, 36, 54, 86, 118];

  return (
    <div style={{ borderRadius: 12, border: '1px solid var(--rule)', padding: 16, background: 'var(--bg-surface)' }}>
      {/* Metric selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {HEATMAP_METRICS.map((m) => (
          <button
            key={String(m.key)}
            onClick={() => onMetricChange(String(m.key))}
            aria-pressed={m.key === metricKey}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: m.key === metricKey ? 600 : 400,
              background: m.key === metricKey ? 'var(--bg-elevated)' : 'transparent',
              color: m.key === metricKey ? 'var(--accent)' : 'var(--ink-3)',
              border: `1px solid ${m.key === metricKey ? 'var(--accent)' : 'var(--rule)'}`,
              cursor: 'pointer',
              transition: prefersReducedMotion ? 'none' : 'all 0.2s ease',
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 500, marginBottom: 10, color: 'var(--ink-2)' }}>
        {metric.label}
        {metric.unit && <span style={{ marginLeft: 6, fontSize: 11, color: 'var(--ink-4)' }}>({metric.unit})</span>}
        {' '}vs. Atomic Number (Z)
      </div>

      <div aria-label={`${metric.label} versus atomic number scatter chart`}>
      <ResponsiveContainer width="100%" height={340}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 32, left: 56 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--rule)" />
          <XAxis
            dataKey="z"
            type="number"
            name="Z"
            domain={[1, 118]}
            tick={{ fill: 'var(--ink-3)', fontSize: 10 }}
            label={{ value: 'Atomic Number (Z)', position: 'insideBottom', offset: -12, fill: 'var(--ink-4)', fontSize: 10 }}
            stroke="var(--rule)"
          />
          <YAxis
            dataKey="value"
            type="number"
            name={metric.label}
            tick={{ fill: 'var(--ink-3)', fontSize: 10 }}
            stroke="var(--rule)"
            tickFormatter={(v) => typeof v === 'number' && v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(typeof v === 'number' ? v.toFixed(1) : v)}
          />
          {periodBounds.map((z) => (
            <ReferenceLine key={z} x={z} stroke="var(--rule)" strokeDasharray="2 4" strokeOpacity={0.5} />
          ))}
          {/* Anomaly annotations */}
          {anomalies.map((anom) => {
            const point = data.find((d) => d.z === anom.z);
            return point ? (
              <ReferenceLine
                key={`anom-${anom.z}`}
                x={anom.z}
                stroke="var(--accent)"
                strokeDasharray="2 2"
                strokeOpacity={0.4}
                label={{
                  value: anom.label,
                  position: 'top',
                  fill: 'var(--accent)',
                  fontSize: 9,
                  offset: 8,
                  fontWeight: 500,
                }}
              />
            ) : null;
          })}
          <Tooltip content={<CustomTooltip />} />
          <Scatter
            data={data}
            shape={<CustomDot />}
            onClick={(d) => {
              const dp = d as { z?: number };
              if (dp.z != null) onSelectElement?.(elementByZ(dp.z)!);
            }}
            style={{ cursor: 'pointer' }}
          />
        </ScatterChart>
      </ResponsiveContainer>
      </div>

      {/* Anomaly legend */}
      {anomalies.length > 0 && (
        <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 6, background: 'var(--bg-elevated)', border: '1px solid var(--rule)' }}>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 600, color: 'var(--ink-3)', marginBottom: 6 }}>Trend Anomalies</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 }}>
            {anomalies.map((anom) => (
              <div key={anom.z} style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-2)' }}>
                <div style={{ color: 'var(--accent)', fontWeight: 500 }}>{anom.label}</div>
                <div style={{ color: 'var(--ink-4)', fontSize: 9, marginTop: 2 }}>{anom.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <span key={cat} style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-3)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
            {cat.replace(/-/g, ' ')}
          </span>
        ))}
      </div>
    </div>
  );
}
