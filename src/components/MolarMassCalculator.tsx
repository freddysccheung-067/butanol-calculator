import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, X, ChevronDown, ChevronUp, Atom } from 'lucide-react';
import { parseFormula } from '../utils/formulaParser';
import type { ParsedFormula } from '../utils/formulaParser';

interface MolarMassCalculatorProps {
  onClose?: () => void;
  appendSymbol?: string | null;
}

const EXAMPLES = ['H2O', 'C4H10', 'C4H9OH', 'CH3(CH2)3OH', 'Ca(OH)2', 'CuSO4*5H2O', 'C6H12O6'];

export function MolarMassCalculator({ onClose, appendSymbol }: MolarMassCalculatorProps) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ParsedFormula | null>(null);
  const [showPerElement, setShowPerElement] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (appendSymbol) {
      setInput(prev => prev + appendSymbol);
      inputRef.current?.focus();
    }
  }, [appendSymbol]);

  const calculate = useCallback((formula: string) => {
    if (!formula.trim()) { setResult(null); return; }
    setResult(parseFormula(formula));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setInput(v);
    calculate(v);
  };

  const handleExample = (ex: string) => {
    setInput(ex);
    calculate(ex);
    inputRef.current?.focus();
  };

  const clear = () => { setInput(''); setResult(null); };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 8 }}
      className="rounded-xl border overflow-hidden shadow-2xl"
      style={{ background: '#0b1120', borderColor: '#1e3a5f', width: '100%', maxWidth: 440 }}
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: '#1e2d45' }}>
        <Calculator size={16} style={{ color: '#38bdf8' }} />
        <span className="font-medium text-sm flex-1" style={{ color: '#e2e8f0' }}>Molar Mass Calculator</span>
        {onClose && (
          <button onClick={onClose} className="p-1 rounded hover:bg-white/5 transition-colors" style={{ color: '#64748b' }}>
            <X size={14} />
          </button>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleChange}
            placeholder="e.g. C4H9OH, Ca(OH)2, CuSO4*5H2O"
            className="w-full px-3 py-2.5 pr-8 rounded-lg text-sm font-mono"
            style={{
              background: '#05080f',
              border: `1px solid ${result?.valid === false ? '#ef4444' : '#1e2d45'}`,
              color: '#e2e8f0',
              outline: 'none',
            }}
            autoComplete="off"
            spellCheck={false}
          />
          {input && (
            <button onClick={clear} className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: '#64748b' }}>
              <X size={12} />
            </button>
          )}
        </div>
        {result?.valid === false && (
          <p className="text-xs" style={{ color: '#ef4444' }}>{result.error}</p>
        )}
        {result?.valid && (
          <AnimatePresence mode="wait">
            <motion.div
              key={result.formula}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg p-3 space-y-2 border"
              style={{ background: '#05080f', borderColor: '#1e3a5f' }}
            >
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-tabular" style={{ color: '#38bdf8' }}>
                  {result.molarMass.toFixed(4)}
                </span>
                <span className="text-sm" style={{ color: '#64748b' }}>g/mol</span>
                <span className="ml-auto font-mono text-sm" style={{ color: '#94a3b8' }}>{result.formula}</span>
              </div>
              <button
                className="flex items-center gap-1 text-xs"
                style={{ color: '#64748b' }}
                onClick={() => setShowPerElement(!showPerElement)}
              >
                {showPerElement ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                Element breakdown
              </button>
              <AnimatePresence>
                {showPerElement && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-1 pt-1">
                      <div className="grid grid-cols-4 gap-2 text-xs pb-1 border-b" style={{ color: '#374151', borderColor: '#1e2d45' }}>
                        <span className="flex items-center gap-1"><Atom size={10} /> Element</span>
                        <span className="text-right">Count</span>
                        <span className="text-right">Mass (g/mol)</span>
                        <span className="text-right">%</span>
                      </div>
                      {result.breakdown.map(({ symbol, count, mass, percent }) => (
                        <div key={symbol} className="grid grid-cols-4 gap-2 text-xs font-tabular">
                          <span className="font-mono font-bold" style={{ color: '#e2e8f0' }}>{symbol}</span>
                          <span className="text-right" style={{ color: '#94a3b8' }}>×{count}</span>
                          <span className="text-right" style={{ color: '#94a3b8' }}>{mass.toFixed(4)}</span>
                          <span className="text-right font-medium" style={{ color: '#38bdf8' }}>{percent.toFixed(1)}%</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        )}
        <div>
          <p className="text-xs mb-1.5" style={{ color: '#374151' }}>Examples</p>
          <div className="flex flex-wrap gap-1">
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => handleExample(ex)}
                className="px-2 py-0.5 rounded text-xs font-mono transition-all"
                style={{ background: 'transparent', border: '1px solid #1e2d45', color: '#64748b' }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs" style={{ color: '#374151' }}>
          Double-click any element tile to append its symbol. Supports parentheses and hydrates (<code className="font-mono">·</code> or <code className="font-mono">*</code>).
        </p>
      </div>
    </motion.div>
  );
}
