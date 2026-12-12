import { memo } from 'react';
import { motion } from 'framer-motion';
import type { ElementRecord, ElementCategory } from '../types/element';

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  'alkali-metal':          'var(--cat-alkali)',
  'alkaline-earth-metal':  'var(--cat-alkaline)',
  'transition-metal':      'var(--cat-transition)',
  'post-transition-metal': 'var(--cat-post)',
  'metalloid':             'var(--cat-metalloid)',
  'reactive-nonmetal':     'var(--cat-nonmetal)',
  'noble-gas':             'var(--cat-noble)',
  'lanthanide':            'var(--cat-lanthanide)',
  'actinide':              'var(--cat-actinide)',
  'unknown':               'var(--cat-unknown)',
};

// Resolved hex values per category for heatmap interpolation
export const CATEGORY_HEX: Record<ElementCategory, string> = {
  'alkali-metal':          '#C0392B',
  'alkaline-earth-metal':  '#E67E22',
  'transition-metal':      '#2980B9',
  'post-transition-metal': '#16A085',
  'metalloid':             '#8E6B1A',
  'reactive-nonmetal':     '#27AE60',
  'noble-gas':             '#7D3C98',
  'lanthanide':            '#B03070',
  'actinide':              '#B7770D',
  'unknown':               '#7F8C8D',
};

export const PHASE_COLORS = {
  solid:   'var(--phase-solid)',
  liquid:  'var(--phase-liquid)',
  gas:     'var(--phase-gas)',
  unknown: 'var(--phase-unknown)',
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

const tileStyle: React.CSSProperties = {
  fontFamily: 'var(--font-ui)',
  aspectRatio: '1',
  minWidth: 0,
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '8% 4% 6%',
  cursor: 'pointer',
  userSelect: 'none',
  borderRadius: 'var(--radius-tile)',
};

export const ElementTile = memo(function ElementTile({
  element, phase, selected, dimmed, pinned,
  heatmapValue, heatmapFrom, heatmapTo,
  onSelect, onPin, onFormulaAppend,
}: ElementTileProps) {
  const catColorVar = CATEGORY_COLORS[element.category] ?? 'var(--cat-unknown)';
  const catHex      = CATEGORY_HEX[element.category]   ?? '#7F8C8D';

  const tileColor = heatmapValue !== null
    ? interpolate(heatmapFrom, heatmapTo, heatmapValue)
    : catColorVar;

  const tileColorHex = heatmapValue !== null
    ? interpolate(heatmapFrom, heatmapTo, heatmapValue)
    : catHex;

  return (
    <motion.div
      layout
      layoutId={`tile-${element.atomicNumber}`}
      style={{
        ...tileStyle,
        background: selected
          ? `color-mix(in srgb, ${tileColorHex} 18%, var(--bg-tile-hover))`
          : 'var(--bg-tile)',
        border: `1px solid ${selected
          ? `color-mix(in srgb, ${tileColorHex} 50%, var(--rule-strong))`
          : 'var(--rule)'}`,
        boxShadow: selected ? `0 0 0 1.5px ${tileColorHex}44, var(--shadow-tile)` : 'var(--shadow-tile)',
        opacity: dimmed ? 0.12 : 1,
        transition: 'opacity 0.18s ease, box-shadow 0.18s ease',
      }}
      whileHover={dimmed ? {} : { y: -1, boxShadow: `0 4px 12px ${tileColorHex}30, var(--shadow-tile)`, zIndex: 10, transition: { duration: 0.12 } }}
      whileTap={dimmed ? {} : { scale: 0.97, transition: { duration: 0.08 } }}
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
      {/* Atomic number */}
      <span style={{
        position: 'absolute', top: '8%', left: '8%',
        fontFamily: 'var(--font-mono)', fontSize: 'clamp(5px, 0.65vw, 8px)',
        fontVariantNumeric: 'tabular-nums', color: 'var(--ink-3)', lineHeight: 1,
      }}>
        {element.atomicNumber}
      </span>

      {/* Symbol 鈥?the dominant element */}
      <span style={{
        fontFamily: 'var(--font-ui)', fontWeight: 600,
        fontSize: 'clamp(9px, 1.6vw, 15px)', lineHeight: 1,
        color: tileColor, letterSpacing: '-0.01em',
      }}>
        {element.symbol}
      </span>

      {/* Name */}
      <span style={{
        fontFamily: 'var(--font-ui)', fontSize: 'clamp(4px, 0.65vw, 6.5px)',
        color: 'var(--ink-3)', lineHeight: 1.2, marginTop: '4%',
        maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
      }}>
        {element.name}
      </span>

      {/* Atomic mass */}
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: 'clamp(3.5px, 0.55vw, 5.5px)',
        color: 'var(--ink-4)', lineHeight: 1, marginTop: '3%',
        fontVariantNumeric: 'tabular-nums',
      }}>
        {element.atomicMass.toFixed(2)}
      </span>

      {/* Phase bar 鈥?thin line at bottom, not a noisy dot */}
      <span style={{
        position: 'absolute', bottom: 0, left: '12%', right: '12%', height: '2px',
        borderRadius: '0 0 var(--radius-tile) var(--radius-tile)',
        background: PHASE_COLORS[phase],
        opacity: 0.7,
      }} title={phase} />

      {/* Pin indicator 鈥?small top-right dot, only when pinned */}
      {pinned && (
        <span style={{
          position: 'absolute', top: '8%', right: '8%',
          width: 4, height: 4, borderRadius: '50%',
          background: 'var(--accent)',
        }} title="Pinned" />
      )}
    </motion.div>
  );
});
