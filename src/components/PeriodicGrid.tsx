import { useMemo } from 'react';
import type { ElementRecord, HeatmapMetric } from '../types/element';
import { phaseAtTemp, heatmapRange, heatmapNormalized } from '../data/elements';
import { ElementTile } from './ElementTile';

interface PeriodicGridProps {
  elements: ElementRecord[];
  selected: ElementRecord | null;
  pinned: ElementRecord[];
  tempK: number;
  searchQuery: string;
  filterCategory: string;
  filterBlock: string;
  heatmapMetric: HeatmapMetric | null;
  onSelect: (el: ElementRecord) => void;
  onPin: (el: ElementRecord) => void;
  onFormulaAppend?: (symbol: string) => void;
}

// 18 columns × 9 rows grid (rows 8–9 are lanthanide/actinide)
const GRID_COLS = 18;
const GRID_ROWS = 9;

function matchesFilter(el: ElementRecord, query: string, cat: string, blk: string): boolean {
  const q = query.toLowerCase();
  if (q) {
    const matches =
      el.name.toLowerCase().includes(q) ||
      el.symbol.toLowerCase().includes(q) ||
      String(el.atomicNumber) === q ||
      el.category.includes(q);
    if (!matches) return false;
  }
  if (cat && el.category !== cat) return false;
  if (blk && el.block !== blk) return false;
  return true;
}

export function PeriodicGrid({
  elements,
  selected,
  pinned,
  tempK,
  searchQuery,
  filterCategory,
  filterBlock,
  heatmapMetric,
  onSelect,
  onPin,
  onFormulaAppend,
}: PeriodicGridProps) {
  // Build a map: "row-col" → ElementRecord
  const posMap = useMemo(() => {
    const m = new Map<string, ElementRecord>();
    for (const el of elements) {
      m.set(`${el.gridRow}-${el.gridCol}`, el);
    }
    return m;
  }, [elements]);

  // Heatmap range (computed once per metric)
  const hmRange = useMemo(() => {
    if (!heatmapMetric) return null;
    return heatmapRange(heatmapMetric.key);
  }, [heatmapMetric]);

  // Check filter match per element
  const matchSet = useMemo(() => {
    const s = new Set<number>();
    for (const el of elements) {
      if (matchesFilter(el, searchQuery, filterCategory, filterBlock)) s.add(el.atomicNumber);
    }
    return s;
  }, [elements, searchQuery, filterCategory, filterBlock]);

  const hasFilter = searchQuery || filterCategory || filterBlock;

  // Grid cells
  const cells: React.ReactNode[] = [];
  for (let row = 1; row <= GRID_ROWS; row++) {
    for (let col = 1; col <= GRID_COLS; col++) {
      const key = `${row}-${col}`;

      // Gap row marker between main table and f-block
      if (row === 8 && col === 1) {
        // F-block rows use cols 1–15 only; skip 16–18
      }
      if ((row === 8 || row === 9) && col > 15) {
        cells.push(<div key={key} />);
        continue;
      }
      // Lanthanide/Actinide label in col 3 of rows 8/9
      if ((row === 8 || row === 9) && col === 1) {
        cells.push(
          <div
            key={key}
            className="flex items-center justify-center text-[9px] font-medium rounded"
            style={{ color: row === 8 ? '#ec4899' : '#f59e0b', background: '#0a0f1a', border: '1px solid #1e2d45', aspectRatio: '1' }}
          >
            {row === 8 ? 'La' : 'Ac'}
          </div>
        );
        continue;
      }

      const el = posMap.get(key);
      if (!el) {
        cells.push(<div key={key} />);
        continue;
      }

      const phase = phaseAtTemp(el, tempK);
      const isSelected = selected?.atomicNumber === el.atomicNumber;
      const isPinned = pinned.some((p) => p.atomicNumber === el.atomicNumber);
      const isDimmed = hasFilter ? !matchSet.has(el.atomicNumber) : false;

      let hmVal: number | null = null;
      if (heatmapMetric && hmRange) {
        hmVal = heatmapNormalized(el, heatmapMetric.key, hmRange.min, hmRange.max);
      }

      cells.push(
        <ElementTile
          key={el.atomicNumber}
          element={el}
          phase={phase}
          selected={isSelected}
          dimmed={isDimmed}
          pinned={isPinned}
          heatmapValue={hmVal}
          heatmapFrom={heatmapMetric?.colorFrom ?? '#1e3a5f'}
          heatmapTo={heatmapMetric?.colorTo ?? '#38bdf8'}
          onSelect={onSelect}
          onPin={onPin}
          onFormulaAppend={onFormulaAppend}
        />
      );
    }
  }

  return (
    <div className="w-full overflow-x-auto pb-2">
      {/* Gap label row between main grid and f-block */}
      <div
        className="grid gap-0.5 w-full"
        style={{
          gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(7, minmax(0, 1fr))`,
        }}
      >
        {cells.slice(0, 7 * GRID_COLS)}
      </div>

      {/* Spacer + f-block label */}
      <div className="flex items-center gap-2 my-1 px-1">
        <div className="flex-1 border-t" style={{ borderColor: '#1e2d45' }} />
        <span className="text-[9px] uppercase tracking-widest" style={{ color: '#374151' }}>f-block</span>
        <div className="flex-1 border-t" style={{ borderColor: '#1e2d45' }} />
      </div>

      {/* F-block rows (lanthanides + actinides) — 15 columns */}
      <div
        className="grid gap-0.5 w-full"
        style={{
          gridTemplateColumns: `repeat(15, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(2, minmax(0, 1fr))`,
          maxWidth: `calc(100% * 15 / ${GRID_COLS})`,
          marginLeft: `calc(100% * 2 / ${GRID_COLS})`,
        }}
      >
        {cells.slice(7 * GRID_COLS)}
      </div>
    </div>
  );
}
