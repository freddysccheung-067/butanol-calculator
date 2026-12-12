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

const PHASE_COLORS = {
  solid: 'var(--phase-solid)',
  liquid: 'var(--phase-liquid)',
  gas: 'var(--phase-gas)',
  unknown: 'var(--phase-unknown)',
};

export function ComparisonDrawer({ pinned, onUnpin, onClose, tempK, phaseOf }: ComparisonDrawerProps) {
  if (pinned.length === 0) return null;
  return (
    <AnimatePresence>
      <motion.div key="comparison-drawer"
        initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 30,
          borderTop: '1px solid var(--rule-strong)',
          background: 'var(--bg-surface)',
          maxHeight: '50vh', overflow: 'hidden',
          boxShadow: '0 -4px 24px rgba(0,0,0,0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 16px', borderBottom: '1px solid var(--rule)', background: 'var(--bg-surface)', position: 'sticky', top: 0, zIndex: 1 }}>
          <Pin size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, flex: 1, color: 'var(--ink)' }}>
            Comparing {pinned.length} element{pinned.length !== 1 ? 's' : ''}
          </span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)' }}>Right-click to pin/unpin · max 3</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', padding: 4 }}>
            <X size={14} />
          </button>
        </div>
        <div style={{ overflow: 'auto', maxHeight: 'calc(50vh - 48px)' }}>
          <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse', fontFamily: 'var(--font-ui)' }}>
            <thead>
              <tr style={{ background: 'var(--bg-surface)', position: 'sticky', top: 0 }}>
                <th style={{ textAlign: 'left', padding: '8px 16px', fontWeight: 500, color: 'var(--ink-3)', width: 150, borderBottom: '1px solid var(--rule)' }}>Property</th>
                {pinned.map(el => {
                  const color = CATEGORY_COLORS[el.category] ?? 'var(--cat-unknown)';
                  const phase = phaseOf(el);
                  const phaseColor = PHASE_COLORS[phase as keyof typeof PHASE_COLORS] ?? 'var(--phase-unknown)';
                  return (
                    <th key={el.atomicNumber} style={{ padding: '8px 12px', textAlign: 'center', minWidth: 130, borderLeft: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, color }}>{el.symbol}</span>
                          <button onClick={() => onUnpin(el)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-4)', padding: 0 }}><PinOff size={10} /></button>
                        </div>
                        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-3)' }}>{el.name}</span>
                        <span style={{ fontSize: 9, padding: '2px 7px', borderRadius: 20, background: `color-mix(in srgb, ${phaseColor} 15%, transparent)`, color: phaseColor, fontFamily: 'var(--font-ui)' }}>
                          {phase} @ {Math.round(tempK)} K
                        </span>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {COMPARE_PROPS.map(({ label, key, unit, fmt }) => (
                <tr key={key} style={{ borderTop: '1px solid var(--rule)' }}>
                  <td style={{ padding: '6px 16px', fontWeight: 500, color: 'var(--ink-3)', fontFamily: 'var(--font-ui)' }}>
                    {label}{unit && <span style={{ opacity: 0.6, marginLeft: 4, fontSize: 11 }}>({unit})</span>}
                  </td>
                  {pinned.map(el => {
                    const raw = el[key];
                    const display = fmt ? fmt(raw) : String(raw ?? '—');
                    return (
                      <td key={el.atomicNumber} style={{ padding: '6px 12px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, fontVariantNumeric: 'tabular-nums', color: 'var(--ink)', borderLeft: '1px solid var(--rule)' }}>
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
