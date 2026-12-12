import { motion, AnimatePresence } from 'framer-motion';
import { X, Pin, PinOff } from 'lucide-react';
import type { ElementRecord } from '../types/element';
import { CATEGORY_COLORS } from './ElementTile';

interface ComparisonDrawerProps {
  pinned: ElementRecord[];
  onUnpin: (el: ElementRecord) => void;
  onClose: () => void;
  tempK: number;
  phaseOf: (el: ElementRecord) => string;
}

const COMPARE_PROPS: { label: string; key: keyof ElementRecord; unit?: string; fmt?: (v: unknown) => string }[] = [
  { label: 'Atomic Mass', key: 'atomicMass', unit: 'g/mol', fmt: v => Number(v).toFixed(4) },
  { label: 'Electronegativity', key: 'electronegativity', unit: 'Pauling', fmt: v => v != null ? Number(v).toFixed(2) : '—' },
  { label: 'Atomic Radius', key: 'atomicRadius', unit: 'pm', fmt: v => v != null ? String(Math.round(Number(v))) : '—' },
  { label: 'Ionization Energy', key: 'ionizationEnergy', unit: 'kJ/mol', fmt: v => v != null ? Number(v).toFixed(0) : '—' },
  { label: 'Density', key: 'density', unit: 'g/cm³', fmt: v => v != null ? Number(v).toFixed(4) : '—' },
  { label: 'Melting Point', key: 'meltingPoint', unit: 'K', fmt: v => v != null ? Number(v).toFixed(1) : '—' },
  { label: 'Boiling Point', key: 'boilingPoint', unit: 'K', fmt: v => v != null ? Number(v).toFixed(1) : '—' },
  { label: 'Electron Config', key: 'electronicConfiguration', fmt: v => String(v ?? '—') },
  { label: 'Oxidation States', key: 'oxidationStates', fmt: v => Array.isArray(v) ? (v as number[]).map(n => n > 0 ? `+${n}` : String(n)).join(', ') || '—' : '—' },
  { label: 'Valence Electrons', key: 'valenceElectrons', fmt: v => String(v ?? '—') },
  { label: 'Block', key: 'block' },
  { label: 'Period', key: 'period' },
  { label: 'Group', key: 'group', fmt: v => v != null ? String(v) : 'f-block' },
  { label: 'Year Discovered', key: 'yearDiscovered', fmt: v => v != null ? String(v) : '—' },
];

const PHASE_COLORS = { solid: '#60a5fa', liquid: '#34d399', gas: '#fb923c', unknown: '#374151' };

export function ComparisonDrawer({ pinned, onUnpin, onClose, tempK, phaseOf }: ComparisonDrawerProps) {
  if (pinned.length === 0) return null;
  return (
    <AnimatePresence>
      <motion.div key="comparison-drawer"
        initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-30 border-t overflow-hidden"
        style={{ background: '#0b1120', borderColor: '#1e3a5f', maxHeight: '50vh' }}
      >
        <div className="flex items-center gap-3 px-4 py-2 border-b sticky top-0" style={{ borderColor: '#1e2d45', background: '#0b1120' }}>
          <Pin size={14} style={{ color: '#38bdf8' }} />
          <span className="text-sm font-medium flex-1" style={{ color: '#e2e8f0' }}>
            Comparing {pinned.length} element{pinned.length !== 1 ? 's' : ''}
          </span>
          <span className="text-xs" style={{ color: '#64748b' }}>Right-click a tile to pin/unpin · max 3</span>
          <button onClick={onClose} className="p-1 rounded hover:bg-white/5" style={{ color: '#64748b' }}>
            <X size={14} />
          </button>
        </div>
        <div className="overflow-auto" style={{ maxHeight: 'calc(50vh - 48px)' }}>
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="sticky top-0" style={{ background: '#0b1120' }}>
                <th className="text-left px-4 py-2 font-medium" style={{ color: '#374151', width: 140 }}>Property</th>
                {pinned.map(el => {
                  const color = CATEGORY_COLORS[el.category] ?? '#475569';
                  const phase = phaseOf(el);
                  const phaseColor = PHASE_COLORS[phase as keyof typeof PHASE_COLORS] ?? '#374151';
                  return (
                    <th key={el.atomicNumber} className="px-3 py-2 text-center min-w-[120px]" style={{ borderLeft: '1px solid #1e2d45' }}>
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex items-center gap-1">
                          <span className="text-base font-bold" style={{ color }}>{el.symbol}</span>
                          <button onClick={() => onUnpin(el)} style={{ color: '#64748b' }}><PinOff size={10} /></button>
                        </div>
                        <span className="text-[10px]" style={{ color: '#64748b' }}>{el.name}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ background: phaseColor + '33', color: phaseColor }}>
                          {phase} @ {Math.round(tempK)}K
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {COMPARE_PROPS.map(({ label, key, unit, fmt }) => (
                <tr key={key} className="border-t" style={{ borderColor: '#111827' }}>
                  <td className="px-4 py-1.5 font-medium" style={{ color: '#64748b' }}>
                    {label}{unit && <span className="opacity-60 ml-1">({unit})</span>}
                  </td>
                  {pinned.map(el => {
                    const raw = el[key];
                    const display = fmt ? fmt(raw) : String(raw ?? '—');
                    return (
                      <td key={el.atomicNumber} className="px-3 py-1.5 text-center font-tabular" style={{ color: '#e2e8f0', borderLeft: '1px solid #1e2d45' }}>
                        {display}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
