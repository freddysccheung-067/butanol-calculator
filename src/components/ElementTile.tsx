import { memo } from 'react';
import { motion } from 'framer-motion';
import type { ElementRecord, ElementCategory } from '../types/element';

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  'alkali-metal': '#ef4444',
  'alkaline-earth-metal': '#f97316',
  'transition-metal': '#3b82f6',
  'post-transition-metal': '#06b6d4',
  'metalloid': '#eab308',
  'reactive-nonmetal': '#22c55e',
  'noble-gas': '#a855f7',
  'lanthanide': '#ec4899',
  'actinide': '#f59e0b',
  'unknown': '#475569',
};

export const PHASE_COLORS = {
  solid: '#60a5fa',
  liquid: '#34d399',
  gas: '#fb923c',
  unknown: '#374151',
};

interface ElementTileProps {
  element: ElementRecord;
  phase: 'solid' | 'liquid' | 'gas' | 'unknown';
  selected: boolean;
  dimmed: boolean;
  pinned: boolean;
  heatmapValue: number | null;
  heatmapFrom: string;
  heatmapTo: string;
  onSelect: (el: ElementRecord) => void;
  onPin: (el: ElementRecord) => void;
  onFormulaAppend?: (symbol: string) => void;
}

function interpolate(from: string, to: string, t: number): string {
  const hex = (h: string) => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
  const [r1,g1,b1] = hex(from);
  const [r2,g2,b2] = hex(to);
  return `rgb(${Math.round(r1+(r2-r1)*t)},${Math.round(g1+(g2-g1)*t)},${Math.round(b1+(b2-b1)*t)})`;
}

export const ElementTile = memo(function ElementTile({
  element, phase, selected, dimmed, pinned,
  heatmapValue, heatmapFrom, heatmapTo,
  onSelect, onPin, onFormulaAppend,
}: ElementTileProps) {
  const catColor = CATEGORY_COLORS[element.category] ?? '#475569';
  const tileColor = heatmapValue !== null
    ? interpolate(heatmapFrom, heatmapTo, heatmapValue)
    : catColor;

  const bgAlpha = selected ? '33' : '1a';
  const bg = tileColor + bgAlpha;
  const borderColor = selected ? tileColor : (dimmed ? '#1a1a2e' : '#1e2d45');

  return (
    <motion.div
      layout
      layoutId={`tile-${element.atomicNumber}`}
      className="relative rounded cursor-pointer select-none flex flex-col items-center justify-center"
      style={{
        background: bg,
        border: `1px solid ${borderColor}`,
        opacity: dimmed ? 0.15 : 1,
        aspectRatio: '1',
        minWidth: 0,
        padding: '2px',
        transition: 'opacity 0.2s, border-color 0.2s, background 0.3s',
      }}
      whileHover={{ scale: dimmed ? 1 : 1.08, zIndex: 10 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => onSelect(element)}
      onContextMenu={(e) => { e.preventDefault(); onPin(element); }}
      onDoubleClick={() => onFormulaAppend?.(element.symbol)}
      tabIndex={dimmed ? -1 : 0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(element); }
        if (e.key === 'p') onPin(element);
      }}
      aria-label={`${element.name} (${element.symbol}), atomic number ${element.atomicNumber}`}
      aria-pressed={selected}
    >
      <span
        className="text-[9px] leading-none font-tabular self-start ml-0.5"
        style={{ color: tileColor, opacity: 0.8 }}
      >
        {element.atomicNumber}
      </span>
      <span
        className="text-sm font-bold leading-tight"
        style={{ color: tileColor, fontSize: 'clamp(8px, 1.8vw, 14px)' }}
      >
        {element.symbol}
      </span>
      <span
        className="text-[7px] leading-none text-center truncate w-full"
        style={{ color: '#64748b', fontSize: 'clamp(5px, 0.9vw, 7px)' }}
      >
        {element.name}
      </span>
      <span
        className="text-[6px] leading-none font-tabular"
        style={{ color: '#374151', fontSize: 'clamp(4px, 0.75vw, 6px)' }}
      >
        {element.atomicMass.toFixed(2)}
      </span>
      <span
        className="absolute bottom-0.5 right-0.5 w-1.5 h-1.5 rounded-full"
        style={{ background: PHASE_COLORS[phase] }}
        title={phase}
      />
      {pinned && (
        <span
          className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full"
          style={{ background: '#f59e0b' }}
          title="Pinned for comparison"
        />
      )}
    </motion.div>
  );
});
