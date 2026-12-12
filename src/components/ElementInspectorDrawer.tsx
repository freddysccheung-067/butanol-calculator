import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Pin, PinOff, ChevronDown, ChevronRight } from 'lucide-react';
import type { ElementRecord } from '../types/element';
import { phaseAtTemp, fromKelvin } from '../data/elements';
import { CATEGORY_COLORS } from './ElementTile';
import { OrbitalShell } from './OrbitalShell';

interface Props {
  element: ElementRecord | null;
  tempK: number;
  pinned: boolean;
  onClose: () => void;
  onPin: (el: ElementRecord) => void;
}

type Section = 'identity' | 'atomic' | 'thermal' | 'electron' | 'isotopes' | 'discovery' | 'quantum' | 'biology';

const PHASE_COLORS: Record<string, string> = {
  solid: 'var(--phase-solid)', liquid: 'var(--phase-liquid)',
  gas: 'var(--phase-gas)', unknown: 'var(--phase-unknown)',
};

function Divider() {
  return <div style={{ height: 1, background: 'var(--rule)', margin: '12px 0' }} />;
}

function Row({ label, value, mono }: { label: string; value: React.ReactNode; mono?: boolean }) {
  if (value === null || value === undefined || value === '' || value === '—') {
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', gap: 12 }}>
        <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', flexShrink: 0 }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-4)' }}>—</span>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '5px 0', gap: 12, borderBottom: '1px solid var(--rule)' }}>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', flexShrink: 0 }}>{label}</span>
      <span style={{
        fontFamily: mono ? 'var(--font-mono)' : 'var(--font-ui)',
        fontSize: 11, color: 'var(--ink)', textAlign: 'right',
        fontVariantNumeric: mono ? 'tabular-nums' : undefined,
      }}>{value}</span>
    </div>
  );
}

function SectionToggle({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <button
        onClick={onToggle}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, width: '100%',
          background: 'none', border: 'none', cursor: 'pointer', padding: '7px 0',
          color: 'var(--ink-2)', fontFamily: 'var(--font-ui)', fontSize: 10,
          fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
        }}
      >
        {open ? <ChevronDown size={11} /> : <ChevronRight size={11} />}
        {title}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ElementInspectorDrawer({ element, tempK, pinned, onClose, onPin }: Props) {
  const [openSections, setOpenSections] = useState<Set<Section>>(
    new Set(['identity', 'atomic', 'electron'])
  );

  if (!element) return null;

  const toggle = (s: Section) => setOpenSections(prev => {
    const next = new Set(prev);
    if (next.has(s)) next.delete(s); else next.add(s);
    return next;
  });

  const catColor = CATEGORY_COLORS[element.category] ?? 'var(--cat-unknown)';
  const phase = phaseAtTemp(element, tempK);
  const phaseColor = PHASE_COLORS[phase] ?? 'var(--phase-unknown)';

  const oxStates = element.oxidationStates.length
    ? element.oxidationStates.map(n => n > 0 ? `+${n}` : String(n)).join(', ')
    : null;

  const el = element as ElementRecord & {
    discoveryContext?: string; termSymbol?: string; crystalStructure?: string;
    magneticOrdering?: string; quantumNotes?: string; notableCompounds?: string[];
    biologicalRole?: string; abundanceCrust?: string;
  };

  const tempC = fromKelvin(tempK, 'C').toFixed(1);

  return (
    <AnimatePresence>
      <motion.aside
        key={element.atomicNumber}
        initial={{ x: 340, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 340, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        style={{
          position: 'fixed', right: 0, top: 0, bottom: 0, zIndex: 30,
          width: 320, overflowY: 'auto',
          background: 'var(--bg-surface)',
          borderLeft: '1px solid var(--rule-strong)',
          boxShadow: 'var(--shadow-drawer)',
          display: 'flex', flexDirection: 'column',
        }}
        aria-label={`${element.name} dossier`}
      >
        {/* Hero header */}
        <div style={{
          position: 'sticky', top: 0, zIndex: 10,
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--rule)',
          padding: '16px 16px 12px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
            <div>
              <span style={{
                fontFamily: 'var(--font-display)', fontSize: 52, lineHeight: 1,
                color: catColor, fontWeight: 600, letterSpacing: '-0.02em',
              }}>
                {element.symbol}
              </span>
              <span style={{
                display: 'block', fontFamily: 'var(--font-mono)',
                fontSize: 11, color: 'var(--ink-3)', marginTop: 2,
              }}>
                Z = {element.atomicNumber}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
              <button onClick={() => onPin(element)} title={pinned ? 'Unpin' : 'Pin for comparison'}
                style={{ background: 'none', border: '1px solid var(--rule)', borderRadius: 6, padding: '5px 7px', cursor: 'pointer', color: pinned ? 'var(--accent)' : 'var(--ink-3)' }}>
                {pinned ? <Pin size={13} /> : <PinOff size={13} />}
              </button>
              <button onClick={onClose}
                style={{ background: 'none', border: '1px solid var(--rule)', borderRadius: 6, padding: '5px 7px', cursor: 'pointer', color: 'var(--ink-3)' }}>
                <X size={13} />
              </button>
            </div>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 400, color: 'var(--ink)', letterSpacing: '-0.01em', marginBottom: 8 }}>
            {element.name}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            <span style={{ fontSize: 10, padding: '3px 8px', borderRadius: 20, border: `1px solid ${catColor}55`, color: catColor, background: `color-mix(in srgb, ${catColor} 10%, transparent)`, fontFamily: 'var(--font-ui)', fontWeight: 500 }}>
              {element.category.replace(/-/g, ' ')}
            </span>
            <span style={{ fontSize: 10, padding: '3px 8px', borderRadius: 20, border: '1px solid var(--rule)', color: 'var(--ink-2)', fontFamily: 'var(--font-mono)' }}>
              {element.block}-block · P{element.period}{element.group ? ` · G${element.group}` : ''}
            </span>
            <span style={{ fontSize: 10, padding: '3px 8px', borderRadius: 20, border: `1px solid ${phaseColor}55`, color: phaseColor, background: `color-mix(in srgb, ${phaseColor} 10%, transparent)`, fontFamily: 'var(--font-ui)' }}>
              {phase} @ {Math.round(tempK)} K ({tempC} °C)
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '12px 16px 32px', flex: 1 }}>
          {/* Atomic mass hero */}
          <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--rule)', borderRadius: 8, padding: '10px 14px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)' }}>Atomic Mass</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 500, color: 'var(--accent)', fontVariantNumeric: 'tabular-nums' }}>
              {element.atomicMass.toFixed(4)}<span style={{ fontSize: 11, color: 'var(--ink-3)', marginLeft: 4 }}>g/mol</span>
            </span>
          </div>

          {/* Orbital visualization */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0 12px' }}>
            <OrbitalShell element={element} size={170} />
          </div>

          <Divider />

          <SectionToggle title="Identity & Classification" open={openSections.has('identity')} onToggle={() => toggle('identity')}>
            <Row label="Full Name" value={element.name} />
            <Row label="Symbol" value={element.symbol} mono />
            <Row label="Atomic Number" value={element.atomicNumber} mono />
            <Row label="Category" value={element.category.replace(/-/g, ' ')} />
            <Row label="Block" value={`${element.block}-block`} mono />
            <Row label="Period" value={element.period} mono />
            <Row label="Group" value={element.group ?? 'f-block'} mono />
            <Row label="Term Symbol" value={el.termSymbol ?? null} mono />
            <Row label="Crystal Structure" value={el.crystalStructure ?? null} />
            <Row label="Magnetic Ordering" value={el.magneticOrdering ?? null} />
            <Row label="Standard State" value={element.standardState} />
            <Row label="Bonding Type" value={element.bondingType} />
          </SectionToggle>

          <Divider />

          <SectionToggle title="Atomic & Chemical Properties" open={openSections.has('atomic')} onToggle={() => toggle('atomic')}>
            <Row label="Electronegativity" value={element.electronegativity != null ? `${element.electronegativity} (Pauling)` : null} mono />
            <Row label="Atomic Radius" value={element.atomicRadius != null ? `${element.atomicRadius} pm` : null} mono />
            <Row label="Vdw Radius" value={element.vanDelWaalsRadius != null ? `${element.vanDelWaalsRadius} pm` : null} mono />
            <Row label="Ionization Energy" value={element.ionizationEnergy != null ? `${element.ionizationEnergy} kJ/mol` : null} mono />
            <Row label="Electron Affinity" value={element.electronAffinity != null ? `${element.electronAffinity} kJ/mol` : null} mono />
            <Row label="Oxidation States" value={oxStates} mono />
            <Row label="Density" value={element.density != null ? `${element.density} g/cm³` : null} mono />
            <Row label="Crust Abundance" value={el.abundanceCrust ?? null} />
          </SectionToggle>

          <Divider />

          <SectionToggle title="Thermal & Phase Properties" open={openSections.has('thermal')} onToggle={() => toggle('thermal')}>
            <Row label="Melting Point" value={element.meltingPoint != null ? `${element.meltingPoint.toFixed(1)} K (${(element.meltingPoint - 273.15).toFixed(1)} °C)` : null} mono />
            <Row label="Boiling Point" value={element.boilingPoint != null ? `${element.boilingPoint.toFixed(1)} K (${(element.boilingPoint - 273.15).toFixed(1)} °C)` : null} mono />
            <Row label={`Phase @ ${Math.round(tempK)} K`} value={<span style={{ color: phaseColor, fontWeight: 600 }}>{phase}</span>} />
          </SectionToggle>

          <Divider />

          <SectionToggle title="Electron Configuration" open={openSections.has('electron')} onToggle={() => toggle('electron')}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-2)', background: 'var(--bg-elevated)', borderRadius: 6, padding: '8px 10px', marginBottom: 8, wordBreak: 'break-word', border: '1px solid var(--rule)' }}>
              {element.electronicConfiguration || '—'}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
              {element.subshells.map((s, i) => (
                <span key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, padding: '2px 6px', borderRadius: 4, background: 'var(--bg-elevated)', border: '1px solid var(--rule)', color: 'var(--ink-3)' }}>
                  {s.sublevel}<sup>{s.electrons}</sup>
                </span>
              ))}
            </div>
            <Row label="Valence Electrons" value={element.valenceElectrons} mono />
          </SectionToggle>

          <Divider />

          {element.isotopes.length > 0 && (
            <>
              <SectionToggle title="Notable Isotopes" open={openSections.has('isotopes')} onToggle={() => toggle('isotopes')}>
                {element.isotopes.map(iso => (
                  <div key={iso.mass} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid var(--rule)', fontSize: 11 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, color: 'var(--ink)' }}>
                      <sup>{iso.mass}</sup>{element.symbol}
                    </span>
                    {iso.abundance != null
                      ? <span style={{ color: 'var(--ink-3)' }}>{(iso.abundance * 100).toFixed(2)}% natural</span>
                      : <span style={{ color: 'var(--cat-actinide)', fontFamily: 'var(--font-mono)' }}>{iso.decayMode ?? 'radioactive'}</span>
                    }
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-4)', fontSize: 10 }}>{iso.halfLife ?? '?'}</span>
                  </div>
                ))}
              </SectionToggle>
              <Divider />
            </>
          )}

          {el.notableCompounds && el.notableCompounds.length > 0 && (
            <>
              <SectionToggle title="Notable Compounds" open={openSections.has('isotopes')} onToggle={() => toggle('isotopes')}>
                {el.notableCompounds.map((c, i) => (
                  <div key={i} style={{ padding: '4px 0', borderBottom: '1px solid var(--rule)', fontSize: 11, fontFamily: 'var(--font-ui)', color: 'var(--ink-2)' }}>
                    {c}
                  </div>
                ))}
              </SectionToggle>
              <Divider />
            </>
          )}

          <SectionToggle title="Discovery & History" open={openSections.has('discovery')} onToggle={() => toggle('discovery')}>
            <Row label="Year" value={element.yearDiscovered != null ? String(element.yearDiscovered) : null} mono />
            {el.discoveryContext && (
              <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12, lineHeight: 1.65, color: 'var(--ink-2)', margin: '8px 0 0', paddingTop: 8, borderTop: '1px solid var(--rule)' }}>
                {el.discoveryContext}
              </p>
            )}
          </SectionToggle>

          <Divider />

          <div>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-2)', marginBottom: 6, fontFamily: 'var(--font-ui)' }}>Etymology</div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 12, lineHeight: 1.65, color: 'var(--ink-2)', margin: '4px 0' }}>
              {element.etymology}
            </p>
          </div>

          <Divider />

          <div>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-2)', marginBottom: 6, fontFamily: 'var(--font-ui)' }}>Industrial &amp; Everyday Uses</div>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12, lineHeight: 1.65, color: 'var(--ink-2)', margin: '4px 0' }}>
              {element.uses}
            </p>
          </div>

          <Divider />

          <SectionToggle title="Biology & Toxicology" open={openSections.has('biology')} onToggle={() => toggle('biology')}>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12, lineHeight: 1.65, color: 'var(--ink-2)', margin: '4px 0' }}>
              {el.biologicalRole ?? 'No significant biological role established.'}
            </p>
          </SectionToggle>

          <Divider />

          <SectionToggle title="Quantum Physics & Computing" open={openSections.has('quantum')} onToggle={() => toggle('quantum')}>
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: 12, lineHeight: 1.65, color: 'var(--ink-2)', margin: '4px 0' }}>
              {el.quantumNotes ?? `${element.name} participates in standard quantum mechanical descriptions of atomic structure.`}
            </p>
          </SectionToggle>

        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
