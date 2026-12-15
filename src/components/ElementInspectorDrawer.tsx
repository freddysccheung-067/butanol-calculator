import { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Pin, PinOff } from 'lucide-react';
import type { ElementRecord } from '../types/element';
import { phaseAtTemp, fromKelvin } from '../data/elements';
import { elementDossiers } from '../data/elementDossiers';
import { CATEGORY_COLORS } from './ElementTile';
import { OrbitalShell } from './OrbitalShell';

// Lazy-load heavy deps: three.js (~600 KB) and recharts only when their tab opens
const OrbitalViewer3D    = lazy(() => import('./OrbitalViewer3D').then(m => ({ default: m.OrbitalViewer3D })));
const SuccessiveIEChart  = lazy(() => import('./SuccessiveIEChart').then(m => ({ default: m.SuccessiveIEChart })));
const PourbaixDiagram    = lazy(() => import('./PourbaixDiagram').then(m => ({ default: m.PourbaixDiagram })));
const RedoxLadder        = lazy(() => import('./RedoxLadder').then(m => ({ default: m.RedoxLadder })));
const NuclideChart       = lazy(() => import('./NuclideChart').then(m => ({ default: m.NuclideChart })));

function TabSpinner() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 120, color: 'var(--ink-4)', fontFamily: 'var(--font-ui)', fontSize: 12 }}>
      Loading…
    </div>
  );
}

interface Props {
  element: ElementRecord | null;
  tempK: number;
  pinned: boolean;
  onClose: () => void;
  onPin: (el: ElementRecord) => void;
  allElements?: ElementRecord[];
}

type Tab = 'overview' | 'orbitals' | 'thermal' | 'history' | 'ionization' | 'redox' | 'nuclide' | 'dossier-history' | 'dossier-health' | 'dossier-superlatives';

const PHASE_COLORS: Record<string, string> = {
  solid: 'var(--phase-solid)', liquid: 'var(--phase-liquid)',
  gas: 'var(--phase-gas)', unknown: 'var(--phase-unknown)',
};

function DataRow({ label, value, unit, mono }: {
  label: string; value: React.ReactNode; unit?: string; mono?: boolean;
}) {
  const hasVal = value !== null && value !== undefined && value !== '' && value !== '--';
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: '7px 0', borderBottom: '1px solid var(--rule)', gap: 8 }}>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)' }}>{label}</span>
      <span style={{ fontFamily: mono ? 'var(--font-mono)' : 'var(--font-ui)', fontSize: 12, color: hasVal ? 'var(--ink)' : 'var(--ink-4)', textAlign: 'right', fontVariantNumeric: mono ? 'tabular-nums' : undefined }}>
        {hasVal ? value : '--'}
        {hasVal && unit && <span style={{ color: 'var(--ink-3)', marginLeft: 3, fontSize: 11 }}>{unit}</span>}
      </span>
    </div>
  );
}

function SectionHead({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink-3)', marginTop: 20, marginBottom: 6, paddingBottom: 5, borderBottom: '2px solid var(--rule-strong)' }}>
      {children}
    </div>
  );
}

function OrbitalBoxDiagram({ subshells }: { subshells: { sublevel: string; electrons: number }[] }) {
  const [hoveredBox, setHoveredBox] = useState<string | null>(null);

  const shellMap = new Map<number, typeof subshells>();
  for (const s of subshells) {
    const n = parseInt(s.sublevel[0]);
    if (!shellMap.has(n)) shellMap.set(n, []);
    shellMap.get(n)!.push(s);
  }
  const shellEntries = [...shellMap.entries()].filter(([, sl]) => sl.some(s => s.electrons > 0));
  const toShow = shellEntries.slice(-3);
  const orbCapacity: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 };
  const orbBoxCount: Record<string, number> = { s: 1, p: 3, d: 5, f: 7 };
  const orbL: Record<string, number> = { s: 0, p: 1, d: 2, f: 3 };

  const getQuantumNumbers = (n: number, l: number, boxIdx: number, isSpin: boolean) => {
    // m_l ranges from -l to +l (2l+1 orbitals total)
    const m_l_range = 2 * l + 1;
    const m_l = -l + (boxIdx % m_l_range);
    const m_s = isSpin ? -0.5 : 0.5;
    return { n, l, m_l, m_s };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {toShow.map(([n, sls]) => (
        <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)', minWidth: 32 }}>n={n}</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {sls.map(sl => {
              const type = sl.sublevel.slice(-1) as 's' | 'p' | 'd' | 'f';
              const l = orbL[type] ?? 0;
              const boxCount = orbBoxCount[type] ?? 1;
              const cap = orbCapacity[type] ?? 2;
              const e = Math.min(sl.electrons, cap);
              const boxes = Array.from({ length: boxCount }, (_, i) => ({ up: i < e, down: i < e - boxCount }));

              return (
                <div key={sl.sublevel} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, position: 'relative' }}>
                  <div style={{ display: 'flex', gap: 2 }}>
                    {boxes.map((b, i) => {
                      const boxId = `${sl.sublevel}-${i}`;
                      const qnUp = b.up ? getQuantumNumbers(n, l, i, false) : null;
                      const qnDn = b.down ? getQuantumNumbers(n, l, i, true) : null;
                      return (
                        <div
                          key={i}
                          onMouseEnter={() => setHoveredBox(boxId)}
                          onMouseLeave={() => setHoveredBox(null)}
                          style={{ position: 'relative', width: 24, height: 26, border: '1.5px solid var(--rule-strong)', borderRadius: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: (b.up || b.down) ? 'var(--accent-light)' : 'var(--bg-elevated)', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--accent)', gap: 0, cursor: 'help' }}
                        >
                          {b.down && <span style={{ lineHeight: 1 }}>↑</span>}
                          {b.down ? <span style={{ lineHeight: 1 }}>↓</span> : b.up ? <span style={{ lineHeight: 1 }}>↑</span> : null}

                          {/* Tooltip */}
                          {hoveredBox === boxId && (
                            <div style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 4, background: 'var(--bg-surface)', border: '1px solid var(--rule-strong)', borderRadius: 4, padding: '5px 7px', fontSize: 9, whiteSpace: 'nowrap', zIndex: 1000, boxShadow: 'var(--shadow-float)', color: 'var(--ink)' }}>
                              {qnUp && <div>↑: n={qnUp.n}, l={qnUp.l}, m_l={qnUp.m_l}, m_s=+½</div>}
                              {qnDn && <div>↓: n={qnDn.n}, l={qnDn.l}, m_l={qnDn.m_l}, m_s=-½</div>}
                              {!qnUp && !qnDn && <div>empty</div>}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <span style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>{sl.sublevel}<sup style={{ fontSize: 8 }}>{sl.electrons}</sup></span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
export function ElementInspectorDrawer({ element, tempK, pinned, onClose, onPin, allElements }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  if (!element) return null;

  const catColor = CATEGORY_COLORS[element.category] ?? 'var(--cat-unknown)';
  const phase = phaseAtTemp(element, tempK);
  const phaseColor = PHASE_COLORS[phase] ?? 'var(--phase-unknown)';
  const tempC = fromKelvin(tempK, 'C').toFixed(1);
  const tempF = fromKelvin(tempK, 'F').toFixed(1);
  const oxStates = element.oxidationStates.length
    ? element.oxidationStates.map(n => n > 0 ? '+' + n : String(n)).join(', ')
    : null;
  const el = element as ElementRecord & {
    discoveryContext?: string; termSymbol?: string; crystalStructure?: string;
    magneticOrdering?: string; quantumNotes?: string; notableCompounds?: string[];
    biologicalRole?: string; abundanceCrust?: string;
  };
  const isDark =
    document.documentElement.getAttribute('data-theme') === 'dark' ||
    (document.documentElement.getAttribute('data-theme') === null &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches);

  const TABS: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview & Quantum' },
    { key: 'orbitals', label: '2D & 3D Orbitals' },
    { key: 'ionization', label: 'Ionization Energies' },
    { key: 'redox', label: 'Redox & Pourbaix' },
    { key: 'nuclide', label: 'Nuclide Chart' },
    { key: 'thermal',  label: 'Thermal & Crystal' },
    { key: 'history',  label: 'History & Chemistry' },
    { key: 'dossier-history', label: 'Dossier: History & Production' },
    { key: 'dossier-health', label: 'Dossier: Health & Environment' },
    { key: 'dossier-superlatives', label: 'Dossier: Records & Anomalies' },
  ];

  return (
    <AnimatePresence>
      <motion.aside
        key={element.atomicNumber}
        initial={{ x: 640, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 640, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 34 }}
        style={{ position: 'fixed', right: 0, top: 0, bottom: 0, zIndex: 30, width: 'clamp(360px, 44vw, 620px)', background: 'var(--bg-surface)', borderLeft: '1px solid var(--rule-strong)', boxShadow: 'var(--shadow-drawer)', display: 'flex', flexDirection: 'column', overflowY: 'hidden' }}
        aria-label={element.name + ' dossier'}
      >
        {/* Hero */}
        <div style={{ flexShrink: 0, background: 'var(--bg-surface)', borderBottom: '1px solid var(--rule)', padding: '18px 24px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div style={{ flexShrink: 0 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 64, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.03em', color: catColor, display: 'block' }}>{element.symbol}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-3)', display: 'block', marginTop: 2 }}>Z = {element.atomicNumber}</span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 400, color: 'var(--ink)', letterSpacing: '-0.01em', marginBottom: 8, lineHeight: 1.1 }}>{element.name}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                <span style={{ fontSize: 11, padding: '3px 9px', borderRadius: 20, border: '1px solid ' + catColor + '55', color: catColor, background: 'color-mix(in srgb, ' + catColor + ' 10%, transparent)', fontFamily: 'var(--font-ui)', fontWeight: 500 }}>{element.category.replace(/-/g, ' ')}</span>
                <span style={{ fontSize: 11, padding: '3px 9px', borderRadius: 20, border: '1px solid var(--rule)', color: 'var(--ink-2)', fontFamily: 'var(--font-mono)' }}>{element.block}-block P{element.period}{element.group ? ' G' + element.group : ''}</span>
                <span style={{ fontSize: 11, padding: '3px 9px', borderRadius: 20, border: '1px solid ' + phaseColor + '55', color: phaseColor, background: 'color-mix(in srgb, ' + phaseColor + ' 10%, transparent)', fontFamily: 'var(--font-ui)' }}>{phase} @ {Math.round(tempK)} K</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
              <button onClick={() => onPin(element)} title={pinned ? 'Unpin' : 'Pin'} style={{ background: 'none', border: '1px solid var(--rule)', borderRadius: 6, padding: '5px 7px', cursor: 'pointer', color: pinned ? 'var(--accent)' : 'var(--ink-3)' }}>{pinned ? <Pin size={14} /> : <PinOff size={14} />}</button>
              <button onClick={onClose} style={{ background: 'none', border: '1px solid var(--rule)', borderRadius: 6, padding: '5px 7px', cursor: 'pointer', color: 'var(--ink-3)' }}><X size={14} /></button>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 12 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 500, color: 'var(--accent)', fontVariantNumeric: 'tabular-nums' }}>{element.atomicMass.toFixed(4)}</span>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-3)' }}>g/mol</span>
            {el.termSymbol && <span style={{ marginLeft: 12, fontFamily: 'var(--font-mono)', fontSize: 15, color: 'var(--ink-2)' }}>{el.termSymbol}</span>}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ flexShrink: 0, display: 'flex', borderBottom: '1px solid var(--rule)', background: 'var(--bg-elevated)' }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} style={{ flex: 1, padding: '10px 4px', cursor: 'pointer', border: 'none', background: activeTab === t.key ? 'var(--bg-surface)' : 'transparent', color: activeTab === t.key ? 'var(--ink)' : 'var(--ink-3)', fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: activeTab === t.key ? 600 : 400, borderBottom: activeTab === t.key ? '2px solid var(--accent)' : '2px solid transparent', lineHeight: 1.3, textAlign: 'center' as const }}>{t.label}</button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px 48px' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={activeTab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.14 }}>

              {activeTab === 'overview' && (
                <div>
                  <SectionHead>Electron Configuration</SectionHead>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--ink-2)', background: 'var(--bg-elevated)', borderRadius: 6, padding: '10px 12px', marginBottom: 10, wordBreak: 'break-word', border: '1px solid var(--rule)' }}>{element.electronicConfiguration || '--'}</div>
                  <DataRow label="Valence Electrons" value={element.valenceElectrons} mono />
                  <DataRow label="Oxidation States" value={oxStates} mono />
                  <DataRow label="Electronegativity" value={element.electronegativity} unit="Pauling" mono />
                  <DataRow label="Electron Affinity" value={element.electronAffinity} unit="kJ/mol" mono />
                  <DataRow label="1st Ionization Energy" value={element.ionizationEnergy} unit="kJ/mol" mono />
                  <DataRow label="Bonding Type" value={element.bondingType} />
                  <DataRow label="Ground-State Term Symbol" value={el.termSymbol} mono />
                  {el.quantumNotes && (<><SectionHead>Quantum Physics and Computing</SectionHead><p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.75, margin: 0 }}>{el.quantumNotes}</p></>)}
                </div>
              )}

              {activeTab === 'orbitals' && (
                <div>
                  <SectionHead>Bohr Shell Model (2D)</SectionHead>
                  <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 16px' }}><OrbitalShell element={element} size={200} /></div>
                  <SectionHead>Orbital Box Diagram — Hund Rule</SectionHead>
                  <div style={{ padding: '8px 0 12px' }}><OrbitalBoxDiagram subshells={element.subshells} /></div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 16 }}>
                    {element.subshells.map((s, i) => (<span key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: 11, padding: '2px 6px', borderRadius: 4, background: 'var(--bg-elevated)', border: '1px solid var(--rule)', color: 'var(--ink-3)' }}>{s.sublevel}<sup>{s.electrons}</sup></span>))}
                  </div>
                  <SectionHead>3D Orbital Viewer (WebGL)</SectionHead>
                  <Suspense fallback={<TabSpinner />}>
                    <OrbitalViewer3D element={element} darkMode={isDark} />
                  </Suspense>
                </div>
              )}

              {activeTab === 'thermal' && (
                <div>
                  <SectionHead>Phase at {Math.round(tempK)} K</SectionHead>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', marginBottom: 8 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 600, color: phaseColor }}>{phase}</span>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.7 }}><div>{Math.round(tempK)} K</div><div>{tempC} C</div><div>{tempF} F</div></div>
                  </div>
                  <SectionHead>Thermal Properties</SectionHead>
                  <DataRow label="Melting Point" value={element.meltingPoint != null ? element.meltingPoint.toFixed(1) + ' K (' + (element.meltingPoint - 273.15).toFixed(1) + ' C)' : null} mono />
                  <DataRow label="Boiling Point" value={element.boilingPoint != null ? element.boilingPoint.toFixed(1) + ' K (' + (element.boilingPoint - 273.15).toFixed(1) + ' C)' : null} mono />
                  <DataRow label="Standard State" value={element.standardState} />
                  <SectionHead>Atomic and Structural</SectionHead>
                  <DataRow label="Density" value={element.density} unit="g/cm3" mono />
                  <DataRow label="Atomic Radius" value={element.atomicRadius} unit="pm" mono />
                  <DataRow label="Vdw Radius" value={element.vanDelWaalsRadius} unit="pm" mono />
                  <DataRow label="Crystal Structure" value={el.crystalStructure} />
                  <DataRow label="Magnetic Ordering" value={el.magneticOrdering} />
                  <DataRow label="Crust Abundance" value={el.abundanceCrust} />
                </div>
              )}

              {activeTab === 'history' && (
                <div>
                  <SectionHead>Discovery and Naming</SectionHead>
                  <DataRow label="Year Discovered" value={element.yearDiscovered != null ? String(element.yearDiscovered) : null} mono />
                  {el.discoveryContext && <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.75, marginTop: 10, marginBottom: 0 }}>{el.discoveryContext}</p>}
                  <SectionHead>Etymology</SectionHead>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.7, margin: 0 }}>{element.etymology}</p>
                  {el.notableCompounds && el.notableCompounds.length > 0 && (<><SectionHead>Notable Compounds</SectionHead><div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>{el.notableCompounds.map((c, i) => <div key={i} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '5px 10px', background: 'var(--bg-elevated)', borderRadius: 5, border: '1px solid var(--rule)', fontFamily: 'var(--font-ui)' }}>{c}</div>)}</div></>)}
                  {element.isotopes.length > 0 && (<><SectionHead>Key Isotopes</SectionHead>{element.isotopes.map(iso => (<div key={iso.mass} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1fr 1fr', padding: '6px 0', borderBottom: '1px solid var(--rule)', gap: 8, alignItems: 'center' }}><span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{element.symbol}-{iso.mass}</span><span style={{ fontSize: 11, color: 'var(--ink-3)', textAlign: 'center' as const }}>{iso.abundance != null ? (iso.abundance * 100).toFixed(2) + '%' : iso.decayMode ?? ''}</span><span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--ink-4)', textAlign: 'center' as const }}>{iso.halfLife ?? '?'}</span><span style={{ fontSize: 11, color: 'var(--ink-4)', textAlign: 'right' as const }}>{iso.decayMode ? 'decay: ' + iso.decayMode : 'stable'}</span></div>))}</>)}
                  <SectionHead>Biology and Toxicology</SectionHead>
                  <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.75, margin: 0 }}>{el.biologicalRole ?? element.uses}</p>
                  <SectionHead>Industrial Uses</SectionHead>
                  <p style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.75, margin: 0 }}>{element.uses}</p>
                </div>
              )}

              {/* ── IONIZATION ENERGIES ── */}
              {activeTab === 'ionization' && (
                <div>
                  <Suspense fallback={<TabSpinner />}>
                    <SuccessiveIEChart element={element} />
                  </Suspense>
                </div>
              )}

              {/* ── REDOX & POURBAIX ── */}
              {activeTab === 'redox' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div>
                    <SectionHead>Redox Potential Ladder</SectionHead>
                    <Suspense fallback={<TabSpinner />}>
                      <RedoxLadder onSelectElement={() => {/* no-op; already in dossier */}} />
                    </Suspense>
                  </div>
                  <div>
                    <SectionHead>Pourbaix Diagram (Potential vs pH)</SectionHead>
                    {(['Fe', 'Cu', 'Zn'].includes(element.symbol)) ? (
                      <Suspense fallback={<TabSpinner />}>
                        <PourbaixDiagram element={element.symbol} />
                      </Suspense>
                    ) : (
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-4)', padding: 12, background: 'var(--bg-elevated)', borderRadius: 6 }}>
                        Pourbaix diagram not available for {element.name}. Available for: Fe, Cu, Zn.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ── NUCLIDE CHART ── */}
              {activeTab === 'nuclide' && (
                <div>
                  <SectionHead>Nuclide Chart: N vs Z</SectionHead>
                  {allElements && (
                    <Suspense fallback={<TabSpinner />}>
                      <NuclideChart elements={allElements} />
                    </Suspense>
                  )}
                </div>
              )}

              {/* ── DOSSIER: HISTORY & PRODUCTION ── */}
              {activeTab === 'dossier-history' && (() => {
                const dossier = elementDossiers[element.atomicNumber];
                if (!dossier) return <div style={{ color: 'var(--ink-4)', fontSize: 12 }}>Dossier data not available</div>;
                return (
                  <div>
                    <SectionHead>Discovery Story</SectionHead>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.7, marginBottom: 16 }}>
                      <strong>{dossier.discovery.discoverer}</strong> discovered this element in <strong>{dossier.discovery.year || '?'}</strong> in {dossier.discovery.country}.
                    </div>
                    <SectionHead>Etymology</SectionHead>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.7, marginBottom: 16 }}>
                      {dossier.discovery.etymology}
                    </div>
                    {dossier.discovery.notableStudies.length > 0 && (
                      <>
                        <SectionHead>Notable Research</SectionHead>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16 }}>
                          {dossier.discovery.notableStudies.map((s, i) => (
                            <div key={i} style={{ fontFamily: 'var(--font-ui)', fontSize: 12, padding: '6px 10px', background: 'var(--bg-elevated)', borderRadius: 4, border: '1px solid var(--rule)', color: 'var(--ink-2)' }}>
                              {s}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    <SectionHead>Abundance & Geology</SectionHead>
                    <DataRow label="Crust (ppm)" value={dossier.abundance.crustPpm} mono />
                    <DataRow label="Seawater (ppm)" value={dossier.abundance.seawaterPpm} mono />
                    <DataRow label="Meteorites (ppm)" value={dossier.abundance.meteoritePpm} mono />
                    <DataRow label="Nucleosynthesis" value={dossier.abundance.nucleosynthesis} />
                    <SectionHead>Industrial Production</SectionHead>
                    <DataRow label="Annual Output (MT)" value={dossier.production.annualMetricTons} mono />
                    <DataRow label="Primary Ore" value={dossier.production.primaryOre} />
                    <DataRow label="Extraction Method" value={dossier.production.extractionMethod} />
                    <DataRow label="Purification" value={dossier.production.purification} />
                    {dossier.production.majorProducers.length > 0 && (
                      <>
                        <SectionHead>Major Producers</SectionHead>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          {dossier.production.majorProducers.map((p, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '6px 10px', background: 'var(--bg-elevated)', borderRadius: 4 }}>
                              <span style={{ color: 'var(--ink-2)' }}>{p.country}</span>
                              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>{p.percentageOfGlobal}%</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })()}

              {/* ── DOSSIER: HEALTH & ENVIRONMENT ── */}
              {activeTab === 'dossier-health' && (() => {
                const dossier = elementDossiers[element.atomicNumber];
                if (!dossier) return <div style={{ color: 'var(--ink-4)', fontSize: 12 }}>Dossier data not available</div>;
                return (
                  <div>
                    <SectionHead>Toxicity & Safety</SectionHead>
                    <DataRow label="LD₅₀ (mg/kg)" value={dossier.toxicity.ld50MgKg} mono />
                    <DataRow label="IARC Classification" value={dossier.toxicity.iarcGroup ? `Group ${dossier.toxicity.iarcGroup}` : 'Not classified'} />
                    <DataRow label="Bioaccumulation" value={dossier.toxicity.bioaccumulation === true ? 'Yes' : dossier.toxicity.bioaccumulation === false ? 'No' : '—'} />
                    <DataRow label="Aquatic LC₅₀ (ppm)" value={dossier.toxicity.aquaticLc50Ppm} mono />
                    <DataRow label="EPA Drinking Water Limit" value={dossier.toxicity.epaDrinkingWaterLimitMgL} unit="mg/L" mono />
                    <SectionHead>Regulatory Notes</SectionHead>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.7, padding: '10px 12px', background: 'var(--bg-elevated)', borderRadius: 6, border: '1px solid var(--rule)' }}>
                      {dossier.toxicity.regulatoryNotes || '—'}
                    </div>
                    <SectionHead>Commodity & Supply Risk</SectionHead>
                    <DataRow label="Spot Price" value={dossier.commodity.spotPricePerKg} unit={dossier.commodity.spotPricePerKg ? '$/kg' : ''} mono />
                    <DataRow label="Risk Level" value={dossier.commodity.riskLevel} />
                    <DataRow label="Strategic Mineral" value={dossier.commodity.strategicMineral ? 'Yes' : 'No'} />
                    {dossier.commodity.supplyConcentration.length > 0 && (
                      <>
                        <SectionHead>Supply Concentration</SectionHead>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          {dossier.commodity.supplyConcentration.map((s, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '6px 10px', background: 'var(--bg-elevated)', borderRadius: 4 }}>
                              <span style={{ color: 'var(--ink-2)' }}>{s.country}</span>
                              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>{s.percentageOfGlobal}%</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })()}

              {/* ── DOSSIER: SUPERLATIVES & ANOMALIES ── */}
              {activeTab === 'dossier-superlatives' && (() => {
                const dossier = elementDossiers[element.atomicNumber];
                if (!dossier) return <div style={{ color: 'var(--ink-4)', fontSize: 12 }}>Dossier data not available</div>;
                return (
                  <div>
                    <SectionHead>Superlative Records</SectionHead>
                    <DataRow label="Hardness (Mohs)" value={dossier.superlatives.hardnessMohs} mono />
                    <DataRow label="Density" value={dossier.superlatives.densityGCm3} unit="g/cm³" mono />
                    <DataRow label="Melting Point" value={dossier.superlatives.meltingPointC} unit="°C" mono />
                    <DataRow label="Boiling Point" value={dossier.superlatives.boilingPointC} unit="°C" mono />
                    <DataRow label="Thermal Conductivity" value={dossier.superlatives.thermalConductivityWmK} unit="W/m·K" mono />
                    <DataRow label="Electrical Conductivity" value={dossier.superlatives.electricalConductivitySCm} unit="S/cm" mono />
                    <DataRow label="Highest Oxidation State" value={dossier.superlatives.highestOxidationState} mono />
                    <SectionHead>Notable Compounds</SectionHead>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {dossier.compounds.map((c, i) => (
                        <div key={i} style={{ padding: '10px 12px', background: 'var(--bg-elevated)', borderRadius: 6, border: '1px solid var(--rule)' }}>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500, color: 'var(--accent)', marginBottom: 3 }}>{c.formula}</div>
                          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-2)', marginBottom: 2 }}><strong>{c.name}</strong></div>
                          <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)' }}>Use: {c.use}</div>
                        </div>
                      ))}
                    </div>
                    <SectionHead>Anomalies & Oddities</SectionHead>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.7, padding: '10px 12px', background: 'var(--bg-elevated)', borderRadius: 6, border: '1px solid var(--rule)', marginBottom: 12 }}>
                      {dossier.anomalies.anomalyDescription}
                    </div>
                    {dossier.anomalies.unexpectedApplications.length > 0 && (
                      <>
                        <SectionHead>Unexpected Applications</SectionHead>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 12 }}>
                          {dossier.anomalies.unexpectedApplications.map((app, i) => (
                            <div key={i} style={{ fontFamily: 'var(--font-ui)', fontSize: 11, padding: '6px 10px', background: 'var(--bg-elevated)', borderRadius: 4, color: 'var(--ink-2)' }}>
                              • {app}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    <SectionHead>Cultural Significance</SectionHead>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.7, padding: '10px 12px', background: 'var(--bg-elevated)', borderRadius: 6, border: '1px solid var(--rule)' }}>
                      {dossier.anomalies.culturalSignificance}
                    </div>
                  </div>
                );
              })()}

            </motion.div>
          </AnimatePresence>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}
