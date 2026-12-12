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
import type { ElementRecord } from '../types/element';
import { HEATMAP_METRICS } from '../types/element';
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

function CustomDot(props: { cx?: number; cy?: number; payload?: DataPoint }) {
  const { cx = 0, cy = 0, payload } = props;
  if (!payload) return null;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={4}
      fill={payload.color}
      fillOpacity={0.75}
      stroke={payload.color}
      strokeWidth={0.5}
    />
  );
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: DataPoint }> }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      className="rounded-lg border p-2.5 text-xs shadow-xl"
      style={{ background: '#0b1120', borderColor: '#1e3a5f', color: '#e2e8f0', minWidth: 120 }}
    >
      <div className="font-bold text-base" style={{ color: d.color }}>{d.symbol}</div>
      <div style={{ color: '#94a3b8' }}>{d.name}</div>
      <div className="font-tabular mt-1" style={{ color: '#38bdf8' }}>{d.value.toFixed(3)}</div>
      <div style={{ color: '#374151' }}>Z = {d.z}</div>
    </div>
  );
}

export function TrendChart({ elements, metricKey, onMetricChange, onSelectElement }: TrendChartProps) {
  const metric = HEATMAP_METRICS.find((m) => m.key === metricKey) ?? HEATMAP_METRICS[0];

  const data: DataPoint[] = elements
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
        color: CATEGORY_COLORS[el.category] ?? '#475569',
      } satisfies DataPoint;
    })
    .filter((d): d is NonNullable<typeof d> => d !== null)
    .sort((a, b) => a.z - b.z) as DataPoint[];

  // Period boundaries for reference lines (Z at start of each period)
  const periodBounds = [2, 10, 18, 36, 54, 86, 118];

  return (
    <div className="rounded-xl border p-4" style={{ background: '#0b1120', borderColor: '#1e2d45' }}>
      {/* Metric selector */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {HEATMAP_METRICS.map((m) => (
          <button
            key={String(m.key)}
            onClick={() => onMetricChange(String(m.key))}
            className="px-2.5 py-1 rounded text-xs font-medium transition-all"
            style={{
              background: m.key === metricKey ? '#1e3a5f' : 'transparent',
              color: m.key === metricKey ? '#38bdf8' : '#64748b',
              border: `1px solid ${m.key === metricKey ? '#2d6a9f' : '#1e2d45'}`,
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="text-sm font-medium mb-3" style={{ color: '#94a3b8' }}>
        {metric.label}
        {metric.unit && <span className="ml-1 text-xs" style={{ color: '#374151' }}>({metric.unit})</span>}
        {' '}vs. Atomic Number (Z)
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <ScatterChart margin={{ top: 8, right: 16, bottom: 24, left: 48 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e2d45" />
          <XAxis
            dataKey="z"
            type="number"
            name="Z"
            domain={[1, 118]}
            tick={{ fill: '#64748b', fontSize: 10 }}
            label={{ value: 'Atomic Number (Z)', position: 'insideBottom', offset: -12, fill: '#374151', fontSize: 10 }}
            stroke="#1e2d45"
          />
          <YAxis
            dataKey="value"
            type="number"
            name={metric.label}
            tick={{ fill: '#64748b', fontSize: 10 }}
            stroke="#1e2d45"
            tickFormatter={(v) => typeof v === 'number' && v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(typeof v === 'number' ? v.toFixed(1) : v)}
          />
          {periodBounds.map((z) => (
            <ReferenceLine key={z} x={z} stroke="#1e2d45" strokeDasharray="2 4" />
          ))}
          <Tooltip content={<CustomTooltip />} />
          <Scatter
            data={data}
            shape={<CustomDot />}
            onClick={(d) => {
              const dp = d as unknown as DataPoint;
              const el = elements.find((e) => e.atomicNumber === dp.z);
              if (el) onSelectElement?.(el);
            }}
            style={{ cursor: 'pointer' }}
          />
        </ScatterChart>
      </ResponsiveContainer>

      {/* Category legend */}
      <div className="flex flex-wrap gap-2 mt-3">
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <span key={cat} className="flex items-center gap-1 text-xs" style={{ color: '#64748b' }}>
            <span className="w-2 h-2 rounded-full" style={{ background: color }} />
            {cat.replace(/-/g, ' ')}
          </span>
        ))}
      </div>
    </div>
  );
}
