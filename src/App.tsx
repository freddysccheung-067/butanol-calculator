import { useCallback, useEffect, useMemo, useState, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, BarChart2, GitCompare, Calculator, Keyboard, X, Grid, TrendingUp, Sun, Moon, Thermometer, Database, Compass } from 'lucide-react';
import { elements, phaseAtTemp, heatmapRange } from './data/elements';
import { HEATMAP_METRICS } from './types/element';
import type { ElementRecord, TempUnit } from './types/element';
import { useUrlState } from './hooks/useUrlState';
import { PeriodicGrid } from './components/PeriodicGrid';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { MolarMassCalculator } from './components/MolarMassCalculator';
import { CommandPalette } from './components/CommandPalette';
import { HeatmapBar } from './components/HeatmapBar';
import { TemperatureControl } from './components/TemperatureControl';
import { CATEGORY_COLORS } from './components/ElementTile';

// Heavy chunks: load only when the user opens the relevant panel/drawer
const ElementInspectorDrawer     = lazy(() => import('./components/ElementInspectorDrawer').then(m => ({ default: m.ElementInspectorDrawer })));
const TrendChart                  = lazy(() => import('./components/TrendChart').then(m => ({ default: m.TrendChart })));
const PropertyCorrelationHeatmap  = lazy(() => import('./components/PropertyCorrelationHeatmap').then(m => ({ default: m.PropertyCorrelationHeatmap })));
const MaterialsExplorer           = lazy(() => import('./components/MaterialsExplorer').then(m => ({ default: m.MaterialsExplorer })));
const DiscoveryTimeline           = lazy(() => import('./components/DiscoveryTimeline').then(m => ({ default: m.DiscoveryTimeline })));
const SuperlativesRanking         = lazy(() => import('./components/SuperlativesRanking').then(m => ({ default: m.SuperlativesRanking })));
const CommoditiesExplorer         = lazy(() => import('./components/CommoditiesExplorer').then(m => ({ default: m.CommoditiesExplorer })));
const ElementHuntingGuide         = lazy(() => import('./components/ElementHuntingGuide').then(m => ({ default: m.ElementHuntingGuide })));

function DrawerSpinner() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: 200, color: 'var(--ink-4)', fontFamily: 'var(--font-ui)', fontSize: 13 }}>
      Loading…
    </div>
  );
}

function IconBtn({ onClick, active, title, children }: {
  onClick: () => void; active?: boolean; title?: string; children: React.ReactNode;
}) {
  return (
    <button onClick={onClick} title={title} style={{
      display: 'flex', alignItems: 'center', gap: 5,
      padding: '6px 10px', borderRadius: 6, cursor: 'pointer',
      fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 500,
      background: active ? 'var(--accent-light)' : 'transparent',
      color: active ? 'var(--accent)' : 'var(--ink-3)',
      border: `1px solid ${active ? 'var(--accent)' : 'var(--rule)'}`,
      transition: 'background 0.15s, color 0.15s, border-color 0.15s',
      whiteSpace: 'nowrap',
    }}>
      {children}
    </button>
  );
}

export default function App() {
  const [selectedZ, setSelectedZ] = useUrlState<number | null>('z', null);
  const [heatmapKey, setHeatmapKey] = useUrlState<string>('hm', '');
  const [tempK, setTempK] = useUrlState<number>('t', 298.15);
  const [view, setView] = useUrlState<string>('view', 'grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterBlock] = useState('');
  const [tempUnit, setTempUnit] = useState<TempUnit>('K');
  const [pinned, setPinned] = useState<ElementRecord[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [calcAppendSymbol, setCalcAppendSymbol] = useState<string | null>(null);
  const [showMaterials, setShowMaterials] = useState(false);
  const [showCorrelations, setShowCorrelations] = useState(false);
  const [trendMetric, setTrendMetric] = useState('electronegativity');
  const [showTempPanel, setShowTempPanel] = useState(false);
  const [showHeatmapPanel, setShowHeatmapPanel] = useState(false);
  const [showButanol, _setShowButanol] = useState(false);
  void showButanol;
  const [showExploreMenu, setShowExploreMenu] = useState(false);
  const [currentExploreView, setCurrentExploreView] = useState<'timeline' | 'superlatives' | 'commodities' | 'hunting' | null>(null);
  const [theme, setTheme] = useState<'' | 'light' | 'dark'>(() => {
    try { return (localStorage.getItem('pt-theme') as '' | 'light' | 'dark') || ''; } catch { return ''; }
  });
  const categories = useMemo(() => Array.from(new Set(elements.map(e => e.category))).sort(), []);
  void categories;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else if (theme === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('pt-theme', theme); } catch {}
  }, [theme]);

  // ── Derived ───────────────────────────────────────────────────────
  const selectedElement = useMemo(
    () => (selectedZ ? elements.find((e) => e.atomicNumber === selectedZ) ?? null : null),
    [selectedZ],
  );

  const activeMetric = useMemo(
    () => HEATMAP_METRICS.find((m) => m.key === heatmapKey) ?? null,
    [heatmapKey],
  );

  const hmRange = useMemo(
    () => (activeMetric ? heatmapRange(activeMetric.key) : null),
    [activeMetric],
  );

  // ── Handlers ──────────────────────────────────────────────────────
  const handleSelectElement = useCallback(
    (el: ElementRecord) => { setSelectedZ(selectedZ === el.atomicNumber ? null : el.atomicNumber); },
    [selectedZ, setSelectedZ],
  );

  const handlePin = useCallback((el: ElementRecord) => {
    setPinned((prev) => {
      const already = prev.some((p) => p.atomicNumber === el.atomicNumber);
      if (already) return prev.filter((p) => p.atomicNumber !== el.atomicNumber);
      if (prev.length >= 3) return [...prev.slice(1), el];
      return [...prev, el];
    });
    setShowComparison(true);
  }, []);

  const handleFormulaAppend = useCallback((symbol: string) => {
    setShowCalculator(true);
    setCalcAppendSymbol(symbol);
    setTimeout(() => setCalcAppendSymbol(null), 150);
  }, []);

  const phaseOf = useCallback((el: ElementRecord) => phaseAtTemp(el, tempK), [tempK]);

  // ── Keyboard shortcuts ────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCommandOpen((v) => !v); }
      if (e.key === '/' && !commandOpen && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); setCommandOpen(true); }
      // New shortcuts for explore features
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'T') { e.preventDefault(); setCurrentExploreView('timeline'); }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'R') { e.preventDefault(); setCurrentExploreView('superlatives'); }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'O') { e.preventDefault(); setCurrentExploreView('commodities'); }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'H') { e.preventDefault(); setCurrentExploreView('hunting'); }
      if (e.key === 'Escape') {
        if (commandOpen) { setCommandOpen(false); return; }
        if (showCalculator) { setShowCalculator(false); return; }
        if (showTempPanel) { setShowTempPanel(false); return; }
        if (showHeatmapPanel) { setShowHeatmapPanel(false); return; }
        if (currentExploreView) { setCurrentExploreView(null); return; }
        if (selectedZ) { setSelectedZ(null); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [commandOpen, selectedZ, setSelectedZ, showCalculator, showTempPanel, showHeatmapPanel, currentExploreView]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--ink)' }}>
      <header style={{
        position: 'sticky', top: 0, zIndex: 20,
        background: 'var(--bg-surface)', borderBottom: '1px solid var(--rule)',
        padding: '0 20px', display: 'flex', alignItems: 'center', gap: 12, height: 52,
      }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.02em', flexShrink: 0, marginRight: 8 }}>
          Periodic Table
        </span>
        <div style={{ position: 'relative', flex: '0 1 200px' }}>
          <Search size={12} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-4)', pointerEvents: 'none' }} />
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search…" style={{
            width: '100%', paddingLeft: 26, paddingRight: searchQuery ? 24 : 8, paddingTop: 6, paddingBottom: 6,
            borderRadius: 6, fontFamily: 'var(--font-ui)', fontSize: 12,
            background: 'var(--bg-elevated)', border: '1px solid var(--rule)', color: 'var(--ink)', outline: 'none',
          }} />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-4)', padding: 0 }}>
              <X size={11} />
            </button>
          )}
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <IconBtn onClick={() => setView(view === 'grid' ? 'trend' : 'grid')} active={view === 'trend'} title="Toggle trend chart">
            {view === 'trend' ? <Grid size={13} /> : <TrendingUp size={13} />}
            <span>{view === 'trend' ? 'Grid' : 'Trends'}</span>
          </IconBtn>
          <IconBtn onClick={() => setShowTempPanel(v => !v)} active={showTempPanel} title="Temperature control">
            <Thermometer size={13} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{Math.round(tempK)} K</span>
          </IconBtn>
          <IconBtn onClick={() => setShowHeatmapPanel(v => !v)} active={!!heatmapKey || showHeatmapPanel} title="Heatmap mode">
            <BarChart2 size={13} />
            <span>{heatmapKey ? (HEATMAP_METRICS.find(m => m.key === heatmapKey)?.label ?? 'Heatmap') : 'Heatmap'}</span>
          </IconBtn>
          <IconBtn onClick={() => setShowCalculator(v => !v)} active={showCalculator} title="Molar mass calculator">
            <Calculator size={13} />
          </IconBtn>
          <IconBtn onClick={() => setShowComparison(v => !v)} active={showComparison} title="Compare elements">
            <GitCompare size={13} />
            {pinned.length > 0 && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, background: 'var(--accent)', color: 'var(--bg)', borderRadius: 10, padding: '0 5px', lineHeight: '14px' }}>{pinned.length}</span>}
          </IconBtn>
          <IconBtn onClick={() => setShowCorrelations(v => !v)} active={showCorrelations} title="Property correlations (Cmd+Shift+C)">
            <Grid size={13} />
          </IconBtn>
          <IconBtn onClick={() => setShowMaterials(v => !v)} active={showMaterials} title="Materials & phenomena (Cmd+Shift+M)">
            <Database size={13} />
          </IconBtn>
          <div style={{ position: 'relative' }}>
            <IconBtn onClick={() => setShowExploreMenu(!showExploreMenu)} active={!!currentExploreView} title="Explore features">
              <Compass size={13} />
              <span>Explore</span>
            </IconBtn>
            {showExploreMenu && (
              <div style={{
                position: 'absolute',
                top: 40,
                right: 0,
                background: 'var(--bg-surface)',
                border: '1px solid var(--rule-strong)',
                borderRadius: 8,
                boxShadow: 'var(--shadow-float)',
                zIndex: 30,
                minWidth: 160,
                padding: 4,
              }}>
                {(['timeline', 'superlatives', 'commodities', 'hunting'] as const).map(id => {
                  const labels: Record<typeof id, string> = {
                    timeline: 'Discovery Timeline',
                    superlatives: 'Superlatives & Records',
                    commodities: 'Commodities & Supply',
                    hunting: 'Element Hunting Guide',
                  };
                  const icons: Record<typeof id, string> = {
                    timeline: '📅',
                    superlatives: '🏆',
                    commodities: '💰',
                    hunting: '🔍',
                  };
                  const shortcuts: Record<typeof id, string> = {
                    timeline: 'Cmd+Shift+T',
                    superlatives: 'Cmd+Shift+R',
                    commodities: 'Cmd+Shift+O',
                    hunting: 'Cmd+Shift+H',
                  };
                  return (
                    <button
                      key={id}
                      onClick={() => {
                        setCurrentExploreView(id);
                        setShowExploreMenu(false);
                      }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '8px 12px',
                        fontFamily: 'var(--font-ui)',
                        fontSize: 11,
                        cursor: 'pointer',
                        background: currentExploreView === id ? 'var(--accent-light)' : 'transparent',
                        color: currentExploreView === id ? 'var(--accent)' : 'var(--ink-3)',
                        border: 'none',
                        borderRadius: 6,
                        marginBottom: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <span>{icons[id]}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 500, fontSize: 11 }}>{labels[id]}</div>
                        <div style={{ fontSize: 9, opacity: 0.6 }}>{shortcuts[id]}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <IconBtn onClick={() => setCommandOpen(true)} title="Command palette (⌘K / /)">
            <Keyboard size={13} />
          </IconBtn>
          <button onClick={() => setTheme(prev => (prev === '' || prev === 'light') ? 'dark' : 'light')} title="Toggle theme" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, borderRadius: 6, cursor: 'pointer', background: 'transparent', border: '1px solid var(--rule)', color: 'var(--ink-3)' }}>
            {theme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
          </button>
        </div>
      </header>

      {/* ── Floating panels ── */}
      <AnimatePresence>
        {showTempPanel && (
          <motion.div
            key="temp-panel"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            style={{
              position: 'fixed', top: 60, right: 20, zIndex: 25, width: 240,
              background: 'var(--bg-surface)', border: '1px solid var(--rule-strong)',
              borderRadius: 10, boxShadow: 'var(--shadow-float)',
            }}
          >
            <TemperatureControl
              tempK={tempK}
              unit={tempUnit}
              onTempChange={setTempK}
              onUnitChange={setTempUnit}
            />
          </motion.div>
        )}
        {showHeatmapPanel && (
          <motion.div
            key="heatmap-panel"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            style={{
              position: 'fixed', top: 60, right: showTempPanel ? 268 : 20, zIndex: 25, width: 200,
              background: 'var(--bg-surface)', border: '1px solid var(--rule-strong)',
              borderRadius: 10, boxShadow: 'var(--shadow-float)', padding: 12,
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 8, fontFamily: 'var(--font-ui)' }}>Heatmap</div>
            <button onClick={() => { setHeatmapKey(''); setShowHeatmapPanel(false); }} style={{ width: '100%', textAlign: 'left', padding: '5px 8px', borderRadius: 5, marginBottom: 2, fontFamily: 'var(--font-ui)', fontSize: 12, cursor: 'pointer', background: !heatmapKey ? 'var(--accent-light)' : 'transparent', color: !heatmapKey ? 'var(--accent)' : 'var(--ink-3)', border: `1px solid ${!heatmapKey ? 'var(--accent)' : 'transparent'}` }}>Category</button>
            {HEATMAP_METRICS.map(m => (
              <button key={String(m.key)} onClick={() => { setHeatmapKey(String(m.key)); setShowHeatmapPanel(false); }} style={{ width: '100%', textAlign: 'left', padding: '5px 8px', borderRadius: 5, marginBottom: 2, fontFamily: 'var(--font-ui)', fontSize: 12, cursor: 'pointer', background: heatmapKey === m.key ? 'var(--accent-light)' : 'transparent', color: heatmapKey === m.key ? 'var(--accent)' : 'var(--ink-3)', border: `1px solid ${heatmapKey === m.key ? 'var(--accent)' : 'transparent'}` }}>{m.label}</button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main content ── */}
      <main style={{ padding: '24px 20px', paddingRight: selectedElement ? 'calc(20px + min(620px, 44vw))' : 20, transition: 'padding-right 0.3s ease' }}>
        {activeMetric && hmRange && (
          <div style={{ marginBottom: 12 }}>
            <HeatmapBar metric={activeMetric} min={hmRange.min} max={hmRange.max} />
          </div>
        )}
        <AnimatePresence mode="wait">
          {view === 'grid' ? (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <PeriodicGrid elements={elements} selected={selectedElement} pinned={pinned} tempK={tempK} searchQuery={searchQuery} filterCategory={filterCategory} filterBlock={filterBlock} heatmapMetric={activeMetric} onSelect={handleSelectElement} onPin={handlePin} onFormulaAppend={handleFormulaAppend} />
            </motion.div>
          ) : (
            <motion.div key="trend" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <Suspense fallback={<DrawerSpinner />}>
                <TrendChart elements={elements} metricKey={trendMetric} onMetricChange={setTrendMetric} onSelectElement={handleSelectElement} />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
        {view === 'grid' && !heatmapKey && (
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--rule)', display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            {Object.entries(CATEGORY_COLORS).map(([cat]) => {
              const color = CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS];
              return (
                <button key={cat} onClick={() => setFilterCategory(filterCategory === cat ? '' : cat)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 20, cursor: 'pointer', fontFamily: 'var(--font-ui)', fontSize: 10, background: filterCategory === cat ? color + '22' : 'transparent', color: filterCategory === cat ? color : 'var(--ink-4)', border: `1px solid ${filterCategory === cat ? color + '66' : 'transparent'}` }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />
                  {cat.replace(/-/g, ' ')}
                </button>
              );
            })}
            <div style={{ marginLeft: 8, paddingLeft: 8, borderLeft: '1px solid var(--rule)', display: 'flex', gap: 8, alignItems: 'center' }}>
              {[['solid','var(--phase-solid)'],['liquid','var(--phase-liquid)'],['gas','var(--phase-gas)']].map(([ph, col]) => (
                <span key={ph} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: 'var(--ink-4)', fontFamily: 'var(--font-ui)' }}>
                  <span style={{ width: 8, height: 2, borderRadius: 1, background: col, display: 'inline-block' }} />
                  {ph}
                </span>
              ))}
              <span style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--ink-4)' }}>@ {Math.round(tempK)} K</span>
            </div>
          </div>
        )}
      </main>

      {/* ── Drawers & floating panels ── */}
      <AnimatePresence>
        {selectedElement && (
          <Suspense fallback={null}>
            <ElementInspectorDrawer key={selectedElement.atomicNumber} element={selectedElement} tempK={tempK} pinned={pinned.some(p => p.atomicNumber === selectedElement.atomicNumber)} onClose={() => setSelectedZ(null)} onPin={handlePin} allElements={elements} />
          </Suspense>
        )}
      </AnimatePresence>

      {/* ── Correlations Drawer ── */}
      <AnimatePresence>
        {showCorrelations && (
          <motion.aside
            key="correlations"
            initial={{ x: 640, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 640, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            style={{
              position: 'fixed', right: 0, top: 0, bottom: 0, zIndex: 29,
              width: 'clamp(360px, 44vw, 680px)',
              background: 'var(--bg-surface)', borderLeft: '1px solid var(--rule-strong)',
              boxShadow: 'var(--shadow-drawer)', display: 'flex', flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--rule)', flex: '0 0 auto' }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>Property Correlations</div>
              <button onClick={() => setShowCorrelations(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', padding: 4 }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ padding: 16, flex: 1, overflowY: 'auto' }}>
              <Suspense fallback={<DrawerSpinner />}>
                <PropertyCorrelationHeatmap elements={elements} />
              </Suspense>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── Materials Explorer Drawer ── */}
      <AnimatePresence>
        {showMaterials && (
          <motion.aside
            key="materials"
            initial={{ x: 640, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 640, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            style={{
              position: 'fixed', right: 0, top: 0, bottom: 0, zIndex: 29,
              width: 'clamp(360px, 44vw, 680px)',
              background: 'var(--bg-surface)', borderLeft: '1px solid var(--rule-strong)',
              boxShadow: 'var(--shadow-drawer)', display: 'flex', flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--rule)', flex: '0 0 auto' }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>Materials & Phenomena</div>
              <button onClick={() => setShowMaterials(false)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', padding: 4 }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              <Suspense fallback={<DrawerSpinner />}>
                <MaterialsExplorer onSelectElement={(z) => { const el = elements.find(e => e.atomicNumber === z); if (el) handleSelectElement(el); }} />
              </Suspense>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── Explore Features Drawers ── */}
      <AnimatePresence>
        {currentExploreView && (
          <motion.aside
            key="explore"
            initial={{ x: 640, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 640, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            style={{
              position: 'fixed', right: 0, top: 0, bottom: 0, zIndex: 29,
              width: 'clamp(360px, 44vw, 680px)',
              background: 'var(--bg-surface)', borderLeft: '1px solid var(--rule-strong)',
              boxShadow: 'var(--shadow-drawer)', display: 'flex', flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', borderBottom: '1px solid var(--rule)', flex: '0 0 auto' }}>
              <div style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                {currentExploreView === 'timeline' && 'Discovery Timeline'}
                {currentExploreView === 'superlatives' && 'Superlatives & Records'}
                {currentExploreView === 'commodities' && 'Commodities & Supply'}
                {currentExploreView === 'hunting' && 'Element Hunting Guide'}
              </div>
              <button onClick={() => setCurrentExploreView(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--ink-3)', padding: 4 }}>
                <X size={16} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              <Suspense fallback={<DrawerSpinner />}>
                {currentExploreView === 'timeline' && <DiscoveryTimeline />}
                {currentExploreView === 'superlatives' && <SuperlativesRanking />}
                {currentExploreView === 'commodities' && <CommoditiesExplorer />}
                {currentExploreView === 'hunting' && <ElementHuntingGuide />}
              </Suspense>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {showComparison && pinned.length > 0 && (
        <ComparisonDrawer pinned={pinned} onUnpin={handlePin} onClose={() => setShowComparison(false)} tempK={tempK} phaseOf={phaseOf} />
      )}

      <AnimatePresence>
        {showCalculator && (
          <motion.div key="calculator" initial={{ opacity: 0, scale: 0.95, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 12 }} transition={{ duration: 0.15 }}
            style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 25, width: 420 }}>
            <MolarMassCalculator onClose={() => setShowCalculator(false)} appendSymbol={calcAppendSymbol} />
          </motion.div>
        )}
      </AnimatePresence>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onSelectElement={handleSelectElement} onSetHeatmap={key => setHeatmapKey(key ?? '')} onSetTemp={setTempK} onOpenComparison={() => setShowComparison(true)} onOpenCalculator={() => setShowCalculator(true)} onToggleButanol={() => {}} />

      {/* ── Footer ── */}
      <footer style={{ borderTop: '1px solid var(--rule)', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-4)' }}>
        <span>118 elements · data via <code style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>periodic-table</code> npm</span>
        <span title="Why 'butanol-calculator'? Open the molar mass calculator to find out." style={{ cursor: 'default', opacity: 0.6 }}>
          ⌘K · right-click to pin · double-click → calc ·{' '}
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>C₄H₉OH ≠ C₄H₁₀</span>
        </span>
      </footer>
    </div>
  );
}
