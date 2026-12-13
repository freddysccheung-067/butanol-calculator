import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useMemo } from 'react';
import type { ElementRecord } from '../types/element';

function pearsonCorrelation(x: number[], y: number[]): number {
  const n = x.length;
  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = y.reduce((a, b) => a + b, 0) / n;
  const num = x.reduce((sum, xi, i) => sum + (xi - meanX) * (y[i] - meanY), 0);
  const denom = Math.sqrt(x.reduce((sum, xi) => sum + (xi - meanX) ** 2, 0) * y.reduce((sum, yi) => sum + (yi - meanY) ** 2, 0));
  return denom === 0 ? 0 : num / denom;
}

const PROPERTIES: { key: keyof ElementRecord; label: string }[] = [
  { key: 'atomicMass', label: 'Atomic Mass' },
  { key: 'density', label: 'Density' },
  { key: 'atomicRadius', label: 'Atomic Radius' },
  { key: 'ionizationEnergy', label: 'IE₁' },
  { key: 'electronegativity', label: 'Electronegativity' },
  { key: 'meltingPoint', label: 'Melting Point' },
  { key: 'boilingPoint', label: 'Boiling Point' },
  { key: 'valenceElectrons', label: 'Valence e⁻' },
];

function getCorrelationColor(r: number): string {
  if (r > 0.7) return '#dc2626'; // strong positive
  if (r > 0.4) return '#f97316'; // positive
  if (r > 0) return '#fbbf24'; // weak positive
  if (r > -0.4) return '#e5e7eb'; // neutral
  if (r > -0.7) return '#93c5fd'; // weak negative
  return '#3b82f6'; // strong negative
}

export function PropertyCorrelationHeatmap({ elements }: { elements: ElementRecord[] }) {
  const [selectedCell, setSelectedCell] = useState<{ x: string; y: string } | null>(null);

  const correlations = useMemo(() => {
    const result: Record<string, Record<string, number>> = {};
    PROPERTIES.forEach((propX) => {
      result[propX.key] = {};
      const xVals = elements
        .map((el) => el[propX.key as keyof ElementRecord])
        .filter((v) => typeof v === 'number') as number[];

      PROPERTIES.forEach((propY) => {
        const yVals = elements
          .map((el) => el[propY.key as keyof ElementRecord])
          .filter((v) => typeof v === 'number') as number[];

        if (xVals.length > 2 && yVals.length > 2) {
          result[propX.key][propY.key] = pearsonCorrelation(xVals, yVals);
        } else {
          result[propX.key][propY.key] = 0;
        }
      });
    });
    return result;
  }, [elements]);

  const scatterData = selectedCell
    ? elements
        .map((el) => ({
          x: el[selectedCell.x as keyof ElementRecord],
          y: el[selectedCell.y as keyof ElementRecord],
          symbol: el.symbol,
        }))
        .filter((d) => typeof d.x === 'number' && typeof d.y === 'number')
    : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', fontWeight: 500 }}>
        Property Correlation Matrix (Pearson r)
      </div>

      {/* Heatmap */}
      <div style={{ overflow: 'auto', borderRadius: 8, border: '1px solid var(--rule)' }}>
        <table style={{ borderCollapse: 'collapse', fontFamily: 'var(--font-mono)', fontSize: 10 }}>
          <thead>
            <tr style={{ background: 'var(--bg-elevated)' }}>
              <th style={{ padding: 6, background: 'var(--bg-elevated)', textAlign: 'center', fontWeight: 600, color: 'var(--ink-3)' }}>—</th>
              {PROPERTIES.map((prop) => (
                <th key={prop.key} style={{ padding: 6, textAlign: 'center', fontWeight: 600, color: 'var(--ink-3)' }}>
                  {prop.label.substring(0, 4)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PROPERTIES.map((propY) => (
              <tr key={propY.key}>
                <td style={{ padding: 6, background: 'var(--bg-elevated)', fontWeight: 600, color: 'var(--ink-3)', textAlign: 'right' }}>
                  {propY.label.substring(0, 5)}
                </td>
                {PROPERTIES.map((propX) => {
                  const r = correlations[propX.key]?.[propY.key] ?? 0;
                  const isSelected = selectedCell?.x === propX.key && selectedCell?.y === propY.key;
                  return (
                    <td
                      key={`${propX.key}-${propY.key}`}
                      onClick={() => setSelectedCell({ x: propX.key, y: propY.key })}
                      style={{
                        padding: 8,
                        background: getCorrelationColor(r),
                        cursor: 'pointer',
                        border: isSelected ? '2px solid var(--accent)' : '1px solid var(--rule)',
                        textAlign: 'center',
                        fontWeight: isSelected ? 700 : 400,
                        color: Math.abs(r) > 0.5 ? 'white' : 'var(--ink)',
                      }}
                      title={`r = ${r.toFixed(2)}`}
                    >
                      {r.toFixed(2)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Scatter plot */}
      {scatterData && selectedCell && (
        <div>
          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-3)', marginBottom: 6 }}>
            Scatter: {PROPERTIES.find((p) => p.key === selectedCell.x)?.label} vs {PROPERTIES.find((p) => p.key === selectedCell.y)?.label}
            <br />
            <strong style={{ color: 'var(--accent)' }}>r = {correlations[selectedCell.x]?.[selectedCell.y]?.toFixed(2)}</strong>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <ScatterChart margin={{ top: 8, right: 16, bottom: 24, left: 48 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--rule)" />
              <XAxis dataKey="x" stroke="var(--rule)" tick={{ fill: 'var(--ink-3)', fontSize: 9 }} />
              <YAxis dataKey="y" stroke="var(--rule)" tick={{ fill: 'var(--ink-3)', fontSize: 9 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--rule)', borderRadius: 6 }} cursor={{ fill: 'rgba(0,0,0,0.1)' }} />
              <Scatter
                data={scatterData}
                fill="var(--accent)"
                shape={
                  <circle r={4} fill="var(--accent)" fillOpacity={0.6} stroke="var(--accent)" strokeWidth="1" />
                }
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      )}

      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 9, color: 'var(--ink-4)', lineHeight: 1.5 }}>
        <strong>Click any cell</strong> to see scatter plot. Red = strong correlation; blue = strong anti-correlation; gray = neutral.
      </div>
    </div>
  );
}
