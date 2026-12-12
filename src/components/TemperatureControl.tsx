import { useCallback } from 'react';
import { Thermometer } from 'lucide-react';
import type { TempUnit } from '../types/element';
import { toKelvin, fromKelvin } from '../data/elements';

interface TemperatureControlProps {
  tempK: number;
  unit: TempUnit;
  onTempChange: (k: number) => void;
  onUnitChange: (u: TempUnit) => void;
}

const PRESETS: { label: string; kelvin: number; desc: string }[] = [
  { label: '0 K', kelvin: 0, desc: 'Absolute Zero' },
  { label: '77 K', kelvin: 77, desc: 'Liquid N₂' },
  { label: '273 K', kelvin: 273.15, desc: 'Freezing' },
  { label: '298 K', kelvin: 298.15, desc: 'Room Temp' },
  { label: '1000 K', kelvin: 1000, desc: '1000 K' },
  { label: '5778 K', kelvin: 5778, desc: 'Sun Surface' },
];

export function TemperatureControl({ tempK, unit, onTempChange, onUnitChange }: TemperatureControlProps) {
  const displayValue = fromKelvin(tempK, unit);

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const v = parseFloat(e.target.value);
      if (isNaN(v)) return;
      const k = toKelvin(v, unit);
      onTempChange(Math.max(0, k));
    },
    [unit, onTempChange],
  );

  const minDisplay = fromKelvin(0, unit);
  const maxDisplay = fromKelvin(10000, unit);

  return (
    <div className="flex flex-col gap-2 p-3 rounded-xl border" style={{ borderColor: '#1e2d45', background: '#0b1120' }}>
      <div className="flex items-center gap-2 text-xs" style={{ color: '#64748b' }}>
        <Thermometer size={14} style={{ color: '#38bdf8' }} />
        <span className="uppercase tracking-wider font-medium">Temperature</span>
      </div>
      <div className="flex gap-1">
        {(['K', 'C', 'F'] as TempUnit[]).map((u) => (
          <button
            key={u}
            onClick={() => onUnitChange(u)}
            className="flex-1 py-1 rounded text-xs font-mono font-medium transition-all"
            style={{
              background: unit === u ? '#1e3a5f' : 'transparent',
              color: unit === u ? '#38bdf8' : '#64748b',
              border: `1px solid ${unit === u ? '#2d6a9f' : '#1e2d45'}`,
            }}
          >
            &deg;{u}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          value={displayValue.toFixed(unit === 'K' ? 0 : 1)}
          onChange={handleInput}
          className="flex-1 px-2 py-1 rounded text-sm font-mono font-tabular text-right"
          style={{
            background: '#05080f',
            border: '1px solid #1e2d45',
            color: '#e2e8f0',
            outline: 'none',
          }}
          step={unit === 'K' ? 1 : 0.1}
          min={minDisplay}
          max={maxDisplay}
        />
        <span className="text-xs font-mono" style={{ color: '#64748b' }}>&deg;{unit}</span>
      </div>

      <input
        type="range"
        min={0}
        max={10000}
        step={1}
        value={Math.round(tempK)}
        onChange={(e) => onTempChange(parseFloat(e.target.value))}
        className="w-full h-1 rounded-full appearance-none cursor-pointer"
        style={{ accentColor: '#38bdf8' }}
      />

      <div className="flex flex-wrap gap-1">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => onTempChange(p.kelvin)}
            title={p.desc}
            className="px-2 py-0.5 rounded text-xs font-mono transition-all"
            style={{
              background: Math.abs(tempK - p.kelvin) < 1 ? '#1e3a5f' : 'transparent',
              color: Math.abs(tempK - p.kelvin) < 1 ? '#38bdf8' : '#64748b',
              border: `1px solid ${Math.abs(tempK - p.kelvin) < 1 ? '#2d6a9f' : '#1e2d45'}`,
            }}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
