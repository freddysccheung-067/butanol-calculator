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

  // Grid cells — memoize to avoid rebuilding 162 cells on every render
  const cells = useMemo(() => {
    const result: React.ReactNode[] = [];
    for (let row = 1; row <= GRID_ROWS; row++) {
      for (let col = 1; col <= GRID_COLS; col++) {
        const key = `${row}-${col}`;

        if ((row === 8 || row === 9) && col > 15) {
          result.push(<div key={key} />);
          continue;
        }
        if ((row === 8 || row === 9) && col === 1) {
          result.push(
            <div
              key={key}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                aspectRatio: '1', fontSize: 'clamp(5px, 0.65vw, 8px)',
                fontFamily: 'var(--font-mono)', fontWeight: 500,
                color: row === 8 ? 'var(--cat-lanthanide)' : 'var(--cat-actinide)',
                border: '1px dashed var(--rule)',
                borderRadius: 'var(--radius-tile)',
                opacity: 0.6,
              }}
            >
              {row === 8 ? '57–71' : '89–103'}
            </div>
          );
          continue;
        }

        const el = posMap.get(key);
        if (!el) {
          result.push(<div key={key} />);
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

        result.push(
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
    return result;
  }, [posMap, hmRange, matchSet, hasFilter, tempK, selected, pinned, heatmapMetric, onSelect, onPin, onFormulaAppend]);

  return (
    <div style={{ width: '100%', overflowX: 'auto', paddingBottom: 8 }}>
      {/* Main 7-row grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
          gap: '2px',
        }}
      >
        {cells.slice(0, 7 * GRID_COLS)}
      </div>

      {/* F-block divider */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        margin: '6px 0 4px',
        paddingLeft: `calc(100% * 2 / ${GRID_COLS} + 2px)`,
      }}>
        <div style={{ flex: 1, height: '1px', background: 'var(--rule)' }} />
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 9,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'var(--ink-4)',
        }}>f-block</span>
        <div style={{ flex: 1, height: '1px', background: 'var(--rule)' }} />
      </div>

      {/* F-block rows (lanthanides + actinides) — 15 columns, offset by 2 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(15, minmax(0, 1fr))`,
          gap: '2px',
          maxWidth: `calc(100% * 15 / ${GRID_COLS})`,
          marginLeft: `calc(100% * 2 / ${GRID_COLS} + 2px)`,
        }}
      >
        {cells.slice(7 * GRID_COLS)}
      </div>
    </div>
  );
}