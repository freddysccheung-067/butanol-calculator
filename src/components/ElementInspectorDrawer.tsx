import { motion, AnimatePresence } from 'framer-motion';
import { X, Pin, PinOff, Atom, Thermometer, FlaskConical, Clock } from 'lucide-react';
import type { ElementRecord } from '../types/element';
import { phaseAtTemp } from '../data/elements';
import { CATEGORY_COLORS } from './ElementTile';
import { OrbitalShell } from './OrbitalShell';

interface ElementInspectorDrawerProps {
  element: ElementRecord | null;
  tempK: number;
  pinned: boolean;
  onClose: () => void;
  onPin: (el: ElementRecord) => void;
}

const PHASE_COLORS = { solid: '#60a5fa', liquid: '#34d399', gas: '#fb923c', unknown: '#6b7280' };
const PHASE_LABELS = { solid: '▪ Solid', liquid: '~ Liquid', gas: '↑ Gas', unknown: '? Unknown' };

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5 border-b" style={{ borderColor: '#111827' }}>
      <span className="text-xs shrink-0 w-36" style={{ color: '#64748b' }}>{label}</span>
      <span className="text-xs text-right font-tabular" style={{ color: '#e2e8f0' }}>{value}</span>
    </div>
  );
}

export function ElementInspectorDrawer({
  element, tempK, pinned, onClose, onPin,
}: ElementInspectorDrawerProps) {
  if (!element) return null;

  const color = CATEGORY_COLORS[element.category] ?? '#475569';
  const phase = phaseAtTemp(element, tempK);
  const phaseColor = PHASE_COLORS[phase];

  const oxStates = element.oxidationStates.length
    ? element.oxidationStates.map((n) => (n > 0 ? `+${n}` : String(n))).join(', ')
    : '—';

  return (
    <AnimatePresence>
      <motion.aside
        key={element.atomicNumber}
        initial={{ x: 320, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 320, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 32 }}
        className="fixed right-0 top-0 h-full z-20 overflow-y-auto border-l"
        style={{
          width: 300,
          background: '#0b1120',
          borderColor: '#1e2d45',
        }}
        aria-label={`${element.name} inspector`}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 border-b px-4 pt-4 pb-3" style={{ background: '#0b1120', borderColor: '#1e2d45' }}>
          <div className="flex items-start justify-between mb-2">
            <div>
              <span className="text-5xl font-bold leading-none" style={{ color }}>{element.symbol}</span>
              <span className="ml-2 text-sm" style={{ color: '#64748b' }}>Z = {element.atomicNumber}</span>
            </div>
            <div className="flex gap-1 mt-1">
              <button
                onClick={() => onPin(element)}
                className="p-1.5 rounded hover:bg-white/5 transition-colors"
                style={{ color: pinned ? '#f59e0b' : '#64748b' }}
                title={pinned ? 'Unpin' : 'Pin for comparison'}
              >
                {pinned ? <Pin size={15} /> : <PinOff size={15} />}
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded hover:bg-white/5 transition-colors"
                style={{ color: '#64748b' }}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div className="text-lg font-medium" style={{ color: '#e2e8f0' }}>{element.name}</div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="text-xs px-2 py-0.5 rounded-full border" style={{ color, borderColor: color + '55', background: color + '15' }}>
              {element.category.replace(/-/g, ' ')}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full border" style={{ color: '#94a3b8', borderColor: '#1e2d45' }}>
              {element.block}-block · Period {element.period}{element.group ? ` · Group ${element.group}` : ''}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full border" style={{ color: phaseColor, borderColor: phaseColor + '55', background: phaseColor + '15' }}>
              {PHASE_LABELS[phase]} @ {Math.round(tempK)} K
            </span>
          </div>
        </div>

        <div className="px-4 py-3 space-y-4">
          {/* Orbital visualization */}
          <div className="flex justify-center py-2">
            <OrbitalShell element={element} size={180} />
          </div>

          {/* Atomic Mass */}
          <div className="text-center py-2 rounded-lg border" style={{ background: '#060f1e', borderColor: '#1e2d45' }}>
            <div className="text-3xl font-bold font-tabular" style={{ color: '#38bdf8' }}>
              {element.atomicMass.toFixed(4)}
            </div>
            <div className="text-xs mt-0.5" style={{ color: '#64748b' }}>g/mol atomic mass</div>
          </div>

          {/* Identity */}
          <section>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#374151' }}>
              <Atom size={12} /> Properties
            </h3>
            <Row label="Electronegativity" value={element.electronegativity != null ? `${element.electronegativity} (Pauling)` : '—'} />
            <Row label="Atomic Radius" value={element.atomicRadius != null ? `${element.atomicRadius} pm` : '—'} />
            <Row label="Vdw Radius" value={element.vanDelWaalsRadius != null ? `${element.vanDelWaalsRadius} pm` : '—'} />
            <Row label="Ionization Energy" value={element.ionizationEnergy != null ? `${element.ionizationEnergy} kJ/mol` : '—'} />
            <Row label="Electron Affinity" value={element.electronAffinity != null ? `${element.electronAffinity} kJ/mol` : '—'} />
            <Row label="Density" value={element.density != null ? `${element.density} g/cm³` : '—'} />
            <Row label="Bonding Type" value={element.bondingType ?? '—'} />
            <Row label="Oxidation States" value={oxStates} />
          </section>

          {/* Thermal */}
          <section>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#374151' }}>
              <Thermometer size={12} /> Thermal
            </h3>
            <Row label="Melting Point" value={element.meltingPoint != null ? `${element.meltingPoint.toFixed(1)} K` : '—'} />
            <Row label="Boiling Point" value={element.boilingPoint != null ? `${element.boilingPoint.toFixed(1)} K` : '—'} />
            <Row label="Standard State" value={element.standardState ?? '—'} />
          </section>

          {/* Electron Configuration */}
          <section>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#374151' }}>
              <Atom size={12} /> Electron Config
            </h3>
            <div className="rounded-lg p-2.5 border font-mono text-xs break-all" style={{ background: '#060f1e', borderColor: '#1e2d45', color: '#94a3b8' }}>
              {element.electronicConfiguration || '—'}
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {element.subshells.map((s, i) => (
                <span
                  key={i}
                  className="px-1.5 py-0.5 rounded text-[10px] font-mono border"
                  style={{ background: '#0a1628', borderColor: '#1e2d45', color: '#64748b' }}
                >
                  {s.sublevel}<sup>{s.electrons}</sup>
                </span>
              ))}
            </div>
            <Row label="Valence Electrons" value={String(element.valenceElectrons)} />
          </section>

          {/* Isotopes */}
          {element.isotopes.length > 0 && (
            <section>
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#374151' }}>
                <FlaskConical size={12} /> Key Isotopes
              </h3>
              <div className="space-y-1">
                {element.isotopes.map((iso) => (
                  <div
                    key={iso.mass}
                    className="flex items-center justify-between text-xs px-2 py-1 rounded border"
                    style={{ background: '#060f1e', borderColor: '#1e2d45' }}
                  >
                    <span className="font-mono font-bold" style={{ color: '#e2e8f0' }}>
                      <sup>{iso.mass}</sup>{element.symbol}
                    </span>
                    {iso.abundance != null
                      ? <span style={{ color: '#64748b' }}>{(iso.abundance * 100).toFixed(2)}%</span>
                      : <span style={{ color: '#f59e0b' }}>{iso.decayMode ?? 'radioactive'}</span>
                    }
                    <span style={{ color: '#374151' }}>{iso.halfLife ?? '?'}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Discovery */}
          <section>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#374151' }}>
              <Clock size={12} /> Discovery &amp; Context
            </h3>
            <Row label="Discovered" value={element.yearDiscovered != null ? String(element.yearDiscovered) : 'Unknown'} />
          </section>

          {/* Etymology */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#374151' }}>Etymology</h3>
            <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>{element.etymology}</p>
          </section>

          {/* Uses */}
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#374151' }}>Uses</h3>
            <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>{element.uses}</p>
          </section>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
