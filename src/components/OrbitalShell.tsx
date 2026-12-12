import { useMemo } from 'react';
import type { ElementRecord } from '../types/element';

interface OrbitalShellProps {
  element: ElementRecord;
  size?: number;
}

export function OrbitalShell({ element, size = 180 }: OrbitalShellProps) {
  const shells = useMemo(() => {
    const shellCounts: number[] = [];
    for (const { sublevel, electrons } of element.subshells) {
      const n = parseInt(sublevel[0], 10) - 1;
      shellCounts[n] = (shellCounts[n] ?? 0) + electrons;
    }
    return shellCounts
      .map((count, i) => ({ shell: i + 1, count: count ?? 0 }))
      .filter((s) => s.count > 0);
  }, [element.subshells]);

  const center = size / 2;
  const minRadius = size * 0.08;
  const maxRadius = size * 0.44;
  const shellStep = shells.length > 1 ? (maxRadius - minRadius) / (shells.length - 1) : 0;

  const categoryColors: Record<string, string> = {
    'alkali-metal': '#ef4444',
    'alkaline-earth-metal': '#f97316',
    'transition-metal': '#3b82f6',
    'post-transition-metal': '#06b6d4',
    'metalloid': '#eab308',
    'reactive-nonmetal': '#22c55e',
    'noble-gas': '#a855f7',
    'lanthanide': '#ec4899',
    'actinide': '#f59e0b',
    'unknown': '#475569',
  };
  const color = categoryColors[element.category] ?? '#475569';

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-label={`Bohr model of ${element.name}`}
      className="select-none"
    >
      <circle cx={center} cy={center} r={minRadius * 0.6} fill={color} opacity={0.9} />
      <text
        x={center}
        y={center}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={minRadius * 0.6}
        fill="#0b1120"
        fontFamily="ui-monospace, monospace"
        fontWeight="bold"
      >
        {element.symbol.length <= 2 ? element.symbol : element.atomicNumber}
      </text>

      {shells.map(({ shell, count }, idx) => {
        const r = minRadius + idx * shellStep + (shells.length === 1 ? maxRadius * 0.5 : 0);
        return (
          <g key={shell}>
            <circle
              cx={center}
              cy={center}
              r={r}
              fill="none"
              stroke={color}
              strokeWidth={0.5}
              opacity={0.3}
            />
            {Array.from({ length: Math.min(count, 32) }).map((_, eIdx) => {
              const totalE = Math.min(count, 32);
              const angle = (2 * Math.PI * eIdx) / totalE - Math.PI / 2;
              const ex = center + r * Math.cos(angle);
              const ey = center + r * Math.sin(angle);
              return (
                <circle key={eIdx} cx={ex} cy={ey} r={2.5} fill={color} opacity={0.85} />
              );
            })}
            {count > 32 && (
              <text
                x={center + r * Math.cos(-Math.PI / 4)}
                y={center + r * Math.sin(-Math.PI / 4) - 4}
                fontSize={7}
                fill={color}
                opacity={0.7}
                textAnchor="middle"
              >
                +{count - 32}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
