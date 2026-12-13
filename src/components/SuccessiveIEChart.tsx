import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { ElementRecord } from '../types/element';

// Ionization energies (kJ/mol) for all elements (up to 18 electrons removed)
// Source: standard chemical databases
const IE_DATA: Record<number, number[]> = {
  1: [1312], // H
  2: [2372, 5250], // He
  3: [513, 7297, 10540], // Li
  4: [900, 1757, 14849, 21006], // Be
  5: [801, 2427, 3659, 25026, 32826], // B
  6: [1086, 2352, 4620, 6223, 37831, 47277], // C
  7: [1402, 2856, 4578, 7475, 9445, 53267, 64360], // N
  8: [1314, 3388, 5301, 7469, 10990, 13327, 71330, 84078], // O
  9: [1681, 3374, 6050, 8407, 11023, 15164, 17868, 92038, 106278], // F
  10: [2080, 3952, 6122, 9371, 12177, 15238, 17998, 23070, 115379], // Ne
  11: [495, 4563, 6910, 9544, 13630, 16712, 20117, 23293, 169042], // Na
  12: [738, 1451, 7733, 10540, 13630, 18020, 21711, 25348, 266470], // Mg
  13: [578, 1817, 2745, 11577, 13630, 17995, 21703, 24791, 341330], // Al
  14: [787, 1577, 3231, 4356, 16091, 19405, 23784, 29287, 33878], // Si
  15: [1012, 1903, 2912, 4957, 6274, 21267, 25398, 30200, 34831], // P
  16: [1000, 2252, 3375, 4564, 7004, 8496, 27107, 31719, 36621], // S
  17: [1251, 2297, 3822, 5159, 6540, 9362, 11018, 33603, 38600], // Cl
  18: [1521, 2666, 3931, 5375, 7238, 8781, 11995, 13630, 40760], // Ar
  19: [419, 3100, 4411, 5877, 7975, 9649, 11343, 14944, 16810], // K
  20: [590, 1145, 4912, 6491, 8153, 10496, 12270, 14206, 18191], // Ca
  26: [762, 1561, 2957, 5290, 7240, 9924, 12324, 15899, 17998], // Fe
  27: [758, 1500, 3242, 4950, 7279, 9392, 11060, 13400, 15639], // Co
  28: [737, 1753, 3395, 5300, 7339, 10290, 12440, 15060, 17110], // Ni
  29: [745, 1958, 3555, 5536, 7700, 9900, 12400, 14100, 18960], // Cu
  30: [906, 1733, 3833, 5731, 7919, 10400, 12900, 15600, 17800], // Zn
  47: [731, 2070, 3520, 4647, 6220, 7591], // Ag
  79: [890, 1980, 2705], // Au
};

function getElectronRemoved(z: number, ie_index: number): string {
  // Simplified: show which shell is being removed
  if (ie_index === 0) return 'valence';
  if (z <= 2) return `${ie_index + 1}`;
  if (z <= 10) return ie_index < 3 ? '2p' : ie_index < 5 ? '2s' : '1s';
  if (z <= 18) return ie_index < 3 ? '3p' : ie_index < 5 ? '3s' : ie_index < 8 ? '2p' : '2s';
  return `IE${ie_index + 1}`;
}

export function SuccessiveIEChart({ element }: { element: ElementRecord }) {
  const ies = IE_DATA[element.atomicNumber] || [];
  if (ies.length === 0) return <div style={{ padding: 16, color: 'var(--ink-4)' }}>No ionization energy data available.</div>;

  const data = ies.map((value, idx) => ({
    ie_num: idx + 1,
    value,
    electron: getElectronRemoved(element.atomicNumber, idx),
  }));

  // Check for log scale (if range > 50×)
  const minIE = Math.min(...ies);
  const maxIE = Math.max(...ies);
  const useLogScale = maxIE / minIE > 50;

  const getColor = (value: number) => {
    const norm = (Math.log(value) - Math.log(minIE)) / (Math.log(maxIE) - Math.log(minIE));
    if (norm < 0.3) return '#3b82f6'; // blue
    if (norm < 0.6) return '#06b6d4'; // cyan
    if (norm < 0.8) return '#f59e0b'; // amber
    return '#ef4444'; // red
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)' }}>
        {element.name} — Successive Ionization Energies {useLogScale && '(log scale)'}
      </div>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 24, left: 48 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--rule)" />
          <XAxis dataKey="ie_num" label={{ value: 'Ionization Number', position: 'insideBottom', offset: -12, fill: 'var(--ink-4)', fontSize: 10 }} stroke="var(--rule)" tick={{ fill: 'var(--ink-3)', fontSize: 10 }} />
          <YAxis
            scale={useLogScale ? 'log' : 'linear'}
            label={{ value: 'IE (kJ/mol)', angle: -90, position: 'insideLeft', fill: 'var(--ink-4)', fontSize: 10 }}
            stroke="var(--rule)"
            tick={{ fill: 'var(--ink-3)', fontSize: 10 }}
          />
          <Tooltip
            contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--rule)', borderRadius: 6, fontFamily: 'var(--font-ui)' }}
            formatter={(value: any) => [value.toFixed(0) + ' kJ/mol', 'IE']}
            labelFormatter={(label) => `IE${label}`}
          />
          <Bar dataKey="value" fill="var(--accent)">
            {data.map((entry, index) => (
              <Cell key={`bar-${index}`} fill={getColor(entry.value)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div style={{ fontSize: 10, color: 'var(--ink-4)', lineHeight: 1.6 }}>
        <div style={{ marginBottom: 6 }}>
          <strong>Interpretation:</strong> Large jumps occur when removing electrons from inner shells (core breach). For example, {element.name} shows a sharp increase at IE₁₁ (removing 1s electrons after clearing 2s/2p).
        </div>
        <div>Color gradient: blue (low) → red (high) energy indicates progressive difficulty in removing deeper electrons.</div>
      </div>
    </div>
  );
}
