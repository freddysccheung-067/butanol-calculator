import { useCallback } from 'react';
import type { TempUnit } from '../types/element';
import { toKelvin, fromKelvin } from '../data/elements';

interface TemperatureControlProps {
  tempK: number;
  unit: TempUnit;
  onTempChange: (k: number) => void;
  onUnitChange: (u: TempUnit) => void;
}

const PRESETS: { label: string; kelvin: number; desc: string }[] = [
  { label: '0 K',    kelvin: 0,       desc: 'Absolute Zero' },
  { label: '77 K',   kelvin: 77,      desc: 'Liquid N₂' },
  { label: '273 K',  kelvin: 273.15,  desc: 'Freezing Point' },
  { label: '298 K',  kelvin: 298.15,  desc: 'Room Temperature' },
  { label: '1000 K', kelvin: 1000,    desc: '1000 K' },
  { label: '5778 K', kelvin: 5778,    desc: 'Sun Surface' },
];

export function TemperatureControl({ tempK, unit, onTempChange, onUnitChange }: TemperatureControlProps) {
  const displayValue = fromKelvin(tempK, unit);

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = parseFloat(e.target.value);
      if (isNaN(v)) return;
      onTempChange(Math.max(0, toKelvin(v, unit)));
    },
    [unit, onTempChange],
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
      <div style={{ display: 'flex', gap: 4 }}>
        {(['K', 'C', 'F'] as TempUnit[]).map(u => (
          <button key={u} onClick={() => onUnitChange(u)} style={{
            flex: 1, padding: '5px 0', borderRadius: 5, cursor: 'pointer',
            fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
            background: unit === u ? 'var(--accent-light)' : 'transparent',
            color: unit === u ? 'var(--accent)' : 'var(--ink-3)',
            border: `1px solid ${unit === u ? 'var(--accent)' : 'var(--rule)'}`,
            transition: 'all 0.12s',
          }}>°{u}</button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <input type="number" value={displayValue.toFixed(unit === 'K' ? 0 : 1)}
          onChange={handleInput}
          aria-label={`Temperature in ${unit}`}
          style={{
            flex: 1, padding: '5px 8px', borderRadius: 5, textAlign: 'right',
            fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500,
            fontVariantNumeric: 'tabular-nums',
            background: 'var(--bg-elevated)', border: '1px solid var(--rule)',
            color: 'var(--ink)', outline: 'none',
          }}
          step={unit === 'K' ? 1 : 0.1}
          min={fromKelvin(0, unit)} max={fromKelvin(10000, unit)}
        />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', minWidth: 20 }}>°{unit}</span>
      </div>

      <input type="range" min={0} max={10000} step={1} value={Math.round(tempK)}
        onChange={e => onTempChange(parseFloat(e.target.value))}
        aria-label="Temperature"
        aria-valuemin={0} aria-valuemax={10000} aria-valuenow={Math.round(tempK)}
        aria-valuetext={`${Math.round(tempK)} K`}
        style={{ width: '100%', accentColor: 'var(--accent)', cursor: 'pointer' }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {PRESETS.map(p => {
          const active = Math.abs(tempK - p.kelvin) < 1;
          return (
            <button key={p.label} onClick={() => onTempChange(p.kelvin)} title={p.desc} style={{
              padding: '3px 7px', borderRadius: 4, cursor: 'pointer',
              fontFamily: 'var(--font-mono)', fontSize: 10,
              background: active ? 'var(--accent-light)' : 'transparent',
              color: active ? 'var(--accent)' : 'var(--ink-4)',
              border: `1px solid ${active ? 'var(--accent)' : 'var(--rule)'}`,
            }}>{p.label}</button>
          );
        })}
      </div>
    </div>
  );
}
