import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import type { ElementRecord } from '../types/element';

function normalizeValue(value: number | null, min: number, max: number): number {
  if (value === null || isNaN(value)) return 0;
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

export function RadarComparison({ elements: allElements, selected }: { elements: ElementRecord[]; selected: ElementRecord[] }) {
  if (selected.length === 0) return <div style={{ padding: 16, color: 'var(--ink-4)' }}>Select elements to compare.</div>;

  // Calculate min/max for normalization
  const densities = allElements.map((e) => e.density).filter((d) => d != null) as number[];
  const masses = allElements.map((e) => e.atomicMass).filter((m) => m != null) as number[];
  const ens = allElements.map((e) => e.electronegativity).filter((e) => e != null) as number[];
  const ies = allElements.map((e) => e.ionizationEnergy).filter((i) => i != null) as number[];
  const radii = allElements.map((e) => e.atomicRadius).filter((r) => r != null) as number[];
  const mps = allElements.map((e) => e.meltingPoint).filter((m) => m != null) as number[];
  const bps = allElements.map((e) => e.boilingPoint).filter((b) => b != null) as number[];

  const data = selected.map((el) => ({
    name: el.symbol,
    'Density': normalizeValue(el.density, Math.min(...densities), Math.max(...densities)),
    'Atomic Mass': normalizeValue(el.atomicMass, Math.min(...masses), Math.max(...masses)),
    'Electronegativity': normalizeValue(el.electronegativity, Math.min(...ens), Math.max(...ens)),
    'IE₁': normalizeValue(el.ionizationEnergy, Math.min(...ies), Math.max(...ies)),
    'Atomic Radius': normalizeValue(el.atomicRadius, Math.min(...radii), Math.max(...radii)),
    'Melting Point': normalizeValue(el.meltingPoint, Math.min(...mps), Math.max(...mps)),
    'Boiling Point': normalizeValue(el.boilingPoint, Math.min(...bps), Math.max(...bps)),
    'Valence e⁻': normalizeValue(el.valenceElectrons, 1, 8),
  }));

  const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', fontWeight: 500 }}>
        Radar Comparison — {selected.map((e) => e.symbol).join(', ')}
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={data}>
          <PolarGrid stroke="var(--rule)" />
          <PolarAngleAxis dataKey="name" stroke="var(--ink-3)" tick={{ fontSize: 10 }} />
          <PolarRadiusAxis angle={90} domain={[0, 1]} stroke="var(--ink-4)" tick={{ fontSize: 8 }} />
          <Radar name="Density" dataKey="Density" stroke={colors[0]} fill={colors[0]} fillOpacity={0.1} />
          <Radar name="Atomic Mass" dataKey="Atomic Mass" stroke={colors[1]} fill={colors[1]} fillOpacity={0.1} />
          <Radar name="EN" dataKey="Electronegativity" stroke={colors[2]} fill={colors[2]} fillOpacity={0.1} />
          <Radar name="IE₁" dataKey="IE₁" stroke={colors[3]} fill={colors[3]} fillOpacity={0.1} />
          <Radar name="Radius" dataKey="Atomic Radius" stroke={colors[4]} fill={colors[4]} fillOpacity={0.1} />
          <Radar name="MP" dataKey="Melting Point" stroke={colors[5]} fill={colors[5]} fillOpacity={0.1} />
          <Legend />
          <Tooltip formatter={(value: any) => (typeof value === 'number' ? value.toFixed(2) : value)} />
        </RadarChart>
      </ResponsiveContainer>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 9, color: 'var(--ink-4)', lineHeight: 1.5 }}>
        Overlay radar charts (normalized 0–1) show which properties distinguish elements. Larger areas = higher average values across properties.
      </div>
    </div>
  );
}
