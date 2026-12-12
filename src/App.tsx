import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Search, BarChart2, GitCompare, Calculator, Keyboard, X, Grid, TrendingUp } from 'lucide-react';
import { elements, phaseAtTemp, heatmapRange } from './data/elements';
import { HEATMAP_METRICS } from './types/element';
import type { ElementRecord, TempUnit } from './types/element';
import { useUrlState } from './hooks/useUrlState';
import { PeriodicGrid } from './components/PeriodicGrid';
import { ElementInspectorDrawer } from './components/ElementInspectorDrawer';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { MolarMassCalculator } from './components/MolarMassCalculator';
import { CommandPalette } from './components/CommandPalette';
import { HeatmapBar } from './components/HeatmapBar';
import { TemperatureControl } from './components/TemperatureControl';
import { ButanolVsButaneCard } from './components/ButanolVsButaneCard';
import { TrendChart } from './components/TrendChart';

export default function App() {
  // ── URL-synced state ──────────────────────────────────────────────
  const [selectedZ, setSelectedZ] = useUrlState<number | null>('z', null);
  const [heatmapKey, setHeatmapKey] = useUrlState<string>('hm', '');
  const [tempK, setTempK] = useUrlState<number>('t', 298.15);
  const [view, setView] = useUrlState<string>('view', 'grid');

  // ── Local state ───────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterBlock, setFilterBlock] = useState('');
  const [tempUnit, setTempUnit] = useState<TempUnit>('K');
  const [pinned, setPinned] = useState<ElementRecord[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [calcAppendSymbol, setCalcAppendSymbol] = useState<string | null>(null);
  const [trendMetric, setTrendMetric] = useState('electronegativity');
  const [showButanol, setShowButanol] = useState(true);

  // ── Category/block filter options ─────────────────────────────────
  const categories = useMemo(
    () => Array.from(new Set(elements.map((e) => e.category))).sort(),
    [],
  );

  // suppress unused warning — used in JSX below
  void tempUnit;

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
    (el: ElementRecord) => {
      setSelectedZ(selectedZ === el.atomicNumber ? null : el.atomicNumber);
    },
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

  const phaseOf = useCallback(
    (el: ElementRecord) => phaseAtTemp(el, tempK),
    [tempK],
  );

  // ── Keyboard shortcuts ────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        if (commandOpen) { setCommandOpen(false); return; }
        if (selectedZ) { setSelectedZ(null); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [commandOpen, selectedZ, setSelectedZ]);

  return (
    <div className="min-h-screen" style={{ background: '#05080f' }}>
      {/* Header */}
      <header className="border-b px-4 py-3 flex flex-wrap items-center gap-3 sticky top-0 z-10"
        style={{ borderColor: '#1e2d45', background: '#0b1120' }}>
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-bold leading-tight m-0" style={{ color: '#e2e8f0' }}>
            🧪 Periodic Table
          </h1>
          <p className="text-xs" style={{ color: '#374151' }}>
            Interactive · 118 Elements · Phase Sim · Heatmaps
          </p>
        </div>
        <div className="relative">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#374151' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search elements…"
            className="pl-7 pr-7 py-1.5 rounded-lg text-sm"
            style={{ background: '#05080f', border: '1px solid #1e2d45', color: '#e2e8f0', outline: 'none', width: 180 }}
          />
          {searchQuery && (
            <button className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }} onClick={() => setSearchQuery('')}>
              <X size={12} />
            </button>
          )}
        </div>
        <div className="flex gap-1.5 flex-wrap">
          <button onClick={() => setView(view === 'grid' ? 'trend' : 'grid')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{ background: view === 'trend' ? '#1e3a5f' : 'transparent', color: view === 'trend' ? '#38bdf8' : '#64748b', border: '1px solid #1e2d45' }}>
            {view === 'trend' ? <Grid size={13} /> : <TrendingUp size={13} />}
            {view === 'trend' ? 'Grid' : 'Trends'}
          </button>
          <button onClick={() => setShowCalculator((v) => !v)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{ background: showCalculator ? '#1e3a5f' : 'transparent', color: showCalculator ? '#38bdf8' : '#64748b', border: '1px solid #1e2d45' }}>
            <Calculator size={13} /> Calc
          </button>
          <button onClick={() => setShowComparison((v) => !v)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{ background: showComparison ? '#1e3a5f' : 'transparent', color: showComparison ? '#38bdf8' : '#64748b', border: '1px solid #1e2d45' }}>
            <GitCompare size={13} /> Compare{pinned.length > 0 ? ` (${pinned.length})` : ''}
          </button>
          <button onClick={() => setCommandOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium"
            style={{ background: 'transparent', color: '#64748b', border: '1px solid #1e2d45' }}
            title="Command Palette (Ctrl+K / ⌘K)">
            <Keyboard size={13} />
          </button>
          <button
            onClick={() => setHeatmapKey(heatmapKey ? '' : 'electronegativity')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{ background: heatmapKey ? '#1e3a5f' : 'transparent', color: heatmapKey ? '#38bdf8' : '#64748b', border: '1px solid #1e2d45' }}>
            <BarChart2 size={13} />
            {heatmapKey ? (HEATMAP_METRICS.find((m) => m.key === heatmapKey)?.label ?? 'Heatmap') : 'Heatmap'}
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex gap-0" style={{ position: 'relative' }}>
        {/* Left sidebar */}
        <aside className="hidden lg:flex flex-col gap-3 p-3 border-r shrink-0" style={{ width: 220, borderColor: '#1e2d45', background: '#0a0e1a' }}>
          <TemperatureControl
            tempK={tempK}
            unit={tempUnit}
            onTempChange={setTempK}
            onUnitChange={setTempUnit}
          />

          {/* Heatmap picker */}
          <div className="rounded-xl border p-3" style={{ borderColor: '#1e2d45', background: '#0b1120' }}>
            <p className="text-xs uppercase tracking-wider font-medium mb-2" style={{ color: '#374151' }}>Heatmap</p>
            <button
              onClick={() => setHeatmapKey('')}
              className="w-full text-left px-2 py-1 rounded text-xs mb-1 transition-all"
              style={{ background: !heatmapKey ? '#1e3a5f' : 'transparent', color: !heatmapKey ? '#38bdf8' : '#64748b', border: `1px solid ${!heatmapKey ? '#2d6a9f' : '#1e2d45'}` }}
            >
              Category
            </button>
            {HEATMAP_METRICS.map((m) => (
              <button
                key={String(m.key)}
                onClick={() => setHeatmapKey(String(m.key))}
                className="w-full text-left px-2 py-1 rounded text-xs mb-0.5 transition-all"
                style={{ background: heatmapKey === m.key ? '#1e3a5f' : 'transparent', color: heatmapKey === m.key ? '#38bdf8' : '#64748b', border: `1px solid ${heatmapKey === m.key ? '#2d6a9f' : '#1e2d45'}` }}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <div className="rounded-xl border p-3" style={{ borderColor: '#1e2d45', background: '#0b1120' }}>
            <p className="text-xs uppercase tracking-wider font-medium mb-2" style={{ color: '#374151' }}>Filter Category</p>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-2 py-1 rounded text-xs"
              style={{ background: '#05080f', border: '1px solid #1e2d45', color: '#e2e8f0', outline: 'none' }}
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c.replace(/-/g, ' ')}</option>
              ))}
            </select>
            <div className="flex gap-1 mt-2 flex-wrap">
              {(['s', 'p', 'd', 'f'] as const).map((b) => (
                <button key={b} onClick={() => setFilterBlock(filterBlock === b ? '' : b)}
                  className="flex-1 py-0.5 rounded text-xs font-mono transition-all"
                  style={{ background: filterBlock === b ? '#1e3a5f' : 'transparent', color: filterBlock === b ? '#38bdf8' : '#64748b', border: `1px solid ${filterBlock === b ? '#2d6a9f' : '#1e2d45'}` }}>
                  {b}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 p-3 pb-24" style={{ paddingRight: selectedElement ? '316px' : undefined }}>
          <ButanolVsButaneCard key={String(showButanol)} />

          {/* Heatmap bar */}
          {activeMetric && hmRange && (
            <div className="mb-3 rounded-xl border" style={{ borderColor: '#1e2d45', background: '#0b1120' }}>
              <HeatmapBar metric={activeMetric} min={hmRange.min} max={hmRange.max} />
            </div>
          )}

          {/* Grid / Trend toggle */}
          <AnimatePresence mode="wait">
            {view === 'grid' ? (
              <PeriodicGrid
                key="grid"
                elements={elements}
                selected={selectedElement}
                pinned={pinned}
                tempK={tempK}
                searchQuery={searchQuery}
                filterCategory={filterCategory}
                filterBlock={filterBlock}
                heatmapMetric={activeMetric}
                onSelect={handleSelectElement}
                onPin={handlePin}
                onFormulaAppend={handleFormulaAppend}
              />
            ) : (
              <TrendChart
                key="trend"
                elements={elements}
                metricKey={trendMetric}
                onMetricChange={setTrendMetric}
                onSelectElement={handleSelectElement}
              />
            )}
          </AnimatePresence>

          {/* Category legend (grid mode) */}
          {view === 'grid' && !heatmapKey && (
            <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t" style={{ borderColor: '#1e2d45' }}>
              {Object.entries({
                'alkali-metal': '#ef4444', 'alkaline-earth-metal': '#f97316',
                'transition-metal': '#3b82f6', 'post-transition-metal': '#06b6d4',
                'metalloid': '#eab308', 'reactive-nonmetal': '#22c55e',
                'noble-gas': '#a855f7', 'lanthanide': '#ec4899',
                'actinide': '#f59e0b', 'unknown': '#475569',
              }).map(([cat, color]) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(filterCategory === cat ? '' : cat)}
                  className="flex items-center gap-1 text-xs transition-all rounded px-1.5 py-0.5"
                  style={{ color: filterCategory === cat ? color : '#64748b', background: filterCategory === cat ? color + '22' : 'transparent', border: `1px solid ${filterCategory === cat ? color + '55' : 'transparent'}` }}
                >
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
                  {cat.replace(/-/g, ' ')}
                </button>
              ))}
              {/* Phase legend */}
              <div className="flex items-center gap-2 ml-3" style={{ color: '#374151', borderLeft: '1px solid #1e2d45', paddingLeft: 8 }}>
                {[['solid','#60a5fa'],['liquid','#34d399'],['gas','#fb923c'],['unknown','#6b7280']].map(([ph, col]) => (
                  <span key={ph} className="flex items-center gap-1 text-xs" style={{ color: '#64748b' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: col }} />
                    {ph}
                  </span>
                ))}
                <span className="text-xs" style={{ color: '#374151' }}>@ {Math.round(tempK)} K</span>
              </div>
            </div>
          )}

          {/* Floating calculator */}
          <AnimatePresence>
            {showCalculator && (
              <div className="fixed bottom-4 right-4 z-30" style={{ width: 440 }}>
                <MolarMassCalculator
                  onClose={() => setShowCalculator(false)}
                  appendSymbol={calcAppendSymbol}
                />
              </div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Element Inspector Drawer */}
      <AnimatePresence>
        {selectedElement && (
          <ElementInspectorDrawer
            key={selectedElement.atomicNumber}
            element={selectedElement}
            tempK={tempK}
            pinned={pinned.some((p) => p.atomicNumber === selectedElement.atomicNumber)}
            onClose={() => setSelectedZ(null)}
            onPin={handlePin}
          />
        )}
      </AnimatePresence>

      {/* Comparison Drawer */}
      {showComparison && pinned.length > 0 && (
        <ComparisonDrawer
          pinned={pinned}
          onUnpin={handlePin}
          onClose={() => setShowComparison(false)}
          tempK={tempK}
          phaseOf={phaseOf}
        />
      )}

      {/* Command Palette */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectElement={handleSelectElement}
        onSetHeatmap={(key) => setHeatmapKey(key ?? '')}
        onSetTemp={setTempK}
        onOpenComparison={() => setShowComparison(true)}
        onOpenCalculator={() => setShowCalculator(true)}
        onToggleButanol={() => setShowButanol((v) => !v)}
      />

      {/* Footer */}
      <footer className="border-t px-6 py-3 flex items-center justify-between text-xs" style={{ borderColor: '#1e2d45', background: '#0b1120', color: '#374151' }}>
        <span>All 118 elements · data via <code className="font-mono">periodic-table</code> npm</span>
        <span>Right-click tiles to pin · Double-click to append to calc · ⌘K command palette</span>
      </footer>
    </div>
  );
}
