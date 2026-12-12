import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Atom, Thermometer, BarChart2, GitCompare, Calculator, FlaskConical, X } from 'lucide-react';
import { elements } from '../data/elements';
import type { ElementRecord } from '../types/element';
import { HEATMAP_METRICS } from '../types/element';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectElement: (el: ElementRecord) => void;
  onSetHeatmap: (key: string | null) => void;
  onSetTemp: (k: number) => void;
  onOpenComparison: () => void;
  onOpenCalculator: () => void;
  onToggleButanol: () => void;
}

type CommandItem =
  | { type: 'element'; element: ElementRecord; label: string; sub: string }
  | { type: 'action'; id: string; icon: React.ReactNode; label: string; sub: string; action: () => void };

const TEMP_PRESETS = [
  { label: 'Absolute Zero (0 K)', kelvin: 0 },
  { label: 'Liquid Nitrogen (77 K)', kelvin: 77 },
  { label: 'Freezing Point (273 K)', kelvin: 273.15 },
  { label: 'Room Temperature (298 K)', kelvin: 298.15 },
  { label: '1000 K', kelvin: 1000 },
  { label: 'Sun Surface (5778 K)', kelvin: 5778 },
];

export function CommandPalette({
  open, onClose, onSelectElement, onSetHeatmap, onSetTemp,
  onOpenComparison, onOpenCalculator, onToggleButanol,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) { setQuery(''); setCursor(0); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); if (open) onClose(); }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  const buildItems = useCallback((): CommandItem[] => {
    const q = query.toLowerCase().trim();
    const items: CommandItem[] = [];
    if (!q || 'calculator molar mass formula'.includes(q))
      items.push({ type: 'action', id: 'calculator', icon: <Calculator size={14}/>, label: 'Open Molar Mass Calculator', sub: 'Calculate formula mass and composition', action: () => { onOpenCalculator(); onClose(); } });
    if (!q || 'compare comparison'.includes(q))
      items.push({ type: 'action', id: 'compare', icon: <GitCompare size={14}/>, label: 'Open Element Comparison', sub: 'Compare up to 3 elements side by side', action: () => { onOpenComparison(); onClose(); } });
    if (!q || 'butanol butane joke'.includes(q))
      items.push({ type: 'action', id: 'butanol', icon: <FlaskConical size={14}/>, label: 'Toggle Butanol vs Butane Note', sub: 'Show/hide the inside joke card', action: () => { onToggleButanol(); onClose(); } });
    for (const m of HEATMAP_METRICS) {
      if (!q || m.label.toLowerCase().includes(q) || 'heatmap'.includes(q))
        items.push({ type: 'action', id: `hm-${m.key}`, icon: <BarChart2 size={14}/>, label: `Heatmap: ${m.label}`, sub: `Color tiles by ${m.label} (${m.unit})`, action: () => { onSetHeatmap(m.key as string); onClose(); } });
    }
    if (!q || 'category heatmap off'.includes(q))
      items.push({ type: 'action', id: 'hm-off', icon: <BarChart2 size={14}/>, label: 'Heatmap: Category Mode', sub: 'Color tiles by element category', action: () => { onSetHeatmap(null); onClose(); } });
    for (const p of TEMP_PRESETS) {
      if (!q || p.label.toLowerCase().includes(q) || 'temperature'.includes(q))
        items.push({ type: 'action', id: `temp-${p.kelvin}`, icon: <Thermometer size={14}/>, label: `Set temperature: ${p.label}`, sub: `${p.kelvin} K`, action: () => { onSetTemp(p.kelvin); onClose(); } });
    }
    const matched = elements.filter(e => q && (
      e.name.toLowerCase().startsWith(q) ||
      e.symbol.toLowerCase() === q ||
      String(e.atomicNumber) === q ||
      e.name.toLowerCase().includes(q)
    )).slice(0, 8);
    for (const el of matched)
      items.push({ type: 'element', element: el, label: `${el.symbol} — ${el.name}`, sub: `Z=${el.atomicNumber}  ${el.atomicMass.toFixed(3)} g/mol  [${el.category}]` });
    return items.slice(0, 12);
  }, [query, onClose, onOpenCalculator, onOpenComparison, onToggleButanol, onSetHeatmap, onSetTemp]);

  const items = buildItems();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setCursor(c => Math.min(c + 1, items.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setCursor(c => Math.max(c - 1, 0)); }
    if (e.key === 'Enter') {
      const item = items[cursor];
      if (!item) return;
      if (item.type === 'element') { onSelectElement(item.element); onClose(); }
      else item.action();
    }
  };

  useEffect(() => {
    const el = listRef.current?.children[cursor] as HTMLElement | undefined;
    el?.scrollIntoView({ block: 'nearest' });
  }, [cursor]);

  useEffect(() => { setCursor(0); }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(2px)' }}
            onClick={onClose} />
          <motion.div key="panel"
            initial={{ opacity: 0, scale: 0.96, y: -16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -16 }} transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full rounded-2xl border overflow-hidden shadow-2xl"
            style={{ maxWidth: 540, background: '#0b1120', borderColor: '#1e3a5f' }}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: '#1e2d45' }}>
              <Search size={16} style={{ color: '#38bdf8', flexShrink: 0 }} />
              <input ref={inputRef} type="text" value={query} onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown} placeholder="Search elements, set heatmap, temperature…"
                className="flex-1 bg-transparent text-sm outline-none" style={{ color: '#e2e8f0' }} />
              <button onClick={onClose} className="p-1" style={{ color: '#64748b' }}><X size={14} /></button>
            </div>
            <div ref={listRef} className="max-h-80 overflow-y-auto">
              {items.length === 0 && (
                <div className="p-6 text-center text-sm" style={{ color: '#374151' }}>No results for "{query}"</div>
              )}
              {items.map((item, i) => (
                <button
                  key={item.type === 'element' ? `el-${item.element.atomicNumber}` : item.id}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors"
                  style={{ background: i === cursor ? '#111827' : 'transparent' }}
                  onClick={() => { if (item.type === 'element') { onSelectElement(item.element); onClose(); } else item.action(); }}
                  onMouseEnter={() => setCursor(i)}
                >
                  <span style={{ color: '#38bdf8', flexShrink: 0 }}>
                    {item.type === 'element' ? <Atom size={14} /> : item.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate" style={{ color: '#e2e8f0' }}>{item.label}</div>
                    <div className="text-xs truncate" style={{ color: '#64748b' }}>{item.sub}</div>
                  </div>
                </button>
              ))}
            </div>
            <div className="px-4 py-2 border-t flex gap-4 text-xs" style={{ borderColor: '#1e2d45', color: '#374151' }}>
              <span>↑↓ navigate</span><span>↵ select</span><span>Esc close</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
