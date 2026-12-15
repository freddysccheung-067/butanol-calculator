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
  const [convertMode, setConvertMode] = useState<'mass' | 'moles'>('mass');
  const [convertValue, setConvertValue] = useState('');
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

  const getMolesFromMass = (mass: number, molarMass: number): number => mass / molarMass;
  const getMassFromMoles = (moles: number, molarMass: number): number => moles * molarMass;
  const convertResult = result?.valid && convertValue
    ? convertMode === 'mass'
      ? getMolesFromMass(parseFloat(convertValue), result.molarMass)
      : getMassFromMoles(parseFloat(convertValue), result.molarMass)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 8 }}
      style={{ borderRadius: 12, border: '1px solid var(--rule-strong)', overflow: 'hidden', boxShadow: 'var(--shadow-float)', width: '100%', maxWidth: 440, background: 'var(--bg-surface)' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderBottom: '1px solid var(--rule)', background: 'var(--bg-elevated)' }}>
        <Calculator size={16} style={{ color: 'var(--accent)' }} />
        <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 13, flex: 1, color: 'var(--ink)' }}>Molar Mass & Conversion</span>
        {onClose && (
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: 'var(--ink-3)' }}>
            <X size={14} />
          </button>
        )}
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ position: 'relative' }}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleChange}
            aria-label="Chemical formula"
            placeholder="e.g. C4H9OH, Ca(OH)2, CuSO4*5H2O"
            style={{
              width: '100%', padding: '10px 12px', paddingRight: 32, borderRadius: 8, fontFamily: 'var(--font-mono)', fontSize: 13,
              background: 'var(--bg-elevated)',
              border: `1px solid ${result?.valid === false ? '#dc2626' : 'var(--rule)'}`,
              color: 'var(--ink)',
              outline: 'none',
            }}
            autoComplete="off"
            spellCheck={false}
          />
          {input && (
            <button onClick={clear} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--ink-3)' }}>
              <X size={12} />
            </button>
          )}
        </div>
        {result?.valid === false && (
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: '#dc2626' }}>{result.error}</p>
        )}
        {result?.valid && (
          <AnimatePresence mode="wait">
            <motion.div
              key={result.formula}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ borderRadius: 8, padding: 12, display: 'flex', flexDirection: 'column', gap: 8, border: '1px solid var(--rule)', background: 'var(--bg-elevated)' }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700, color: 'var(--accent)', fontVariantNumeric: 'tabular-nums' }}>
                  {result.molarMass.toFixed(4)}
                </span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-3)' }}>g/mol</span>
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-2)' }}>{result.formula}</span>
              </div>

              {/* Mass ↔ Moles Converter */}
              <div style={{ borderTop: '1px solid var(--rule)', paddingTop: 8 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 6 }}>
                  <input
                    type="number"
                    aria-label="Mass in grams"
                    placeholder="Mass (g)"
                    value={convertMode === 'mass' ? convertValue : convertResult?.toFixed(6) ?? ''}
                    onChange={(e) => { setConvertMode('mass'); setConvertValue(e.target.value); }}
                    readOnly={convertMode !== 'mass'}
                    style={{ padding: '7px 10px', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: 11, background: 'var(--bg-surface)', border: '1px solid var(--rule)', color: convertMode !== 'mass' ? 'var(--ink-3)' : 'var(--ink)', outline: 'none' }}
                  />
                  <input
                    type="number"
                    aria-label="Amount in moles"
                    placeholder="Moles"
                    value={convertMode === 'moles' ? convertValue : convertResult?.toFixed(6) ?? ''}
                    onChange={(e) => { setConvertMode('moles'); setConvertValue(e.target.value); }}
                    readOnly={convertMode !== 'moles'}
                    style={{ padding: '7px 10px', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: 11, background: 'var(--bg-surface)', border: '1px solid var(--rule)', color: convertMode !== 'moles' ? 'var(--ink-3)' : 'var(--ink)', outline: 'none' }}
                  />
                </div>
                {convertResult !== null && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-3)' }}>
                    {convertMode === 'mass' ? `${convertValue} g ≈ ${convertResult.toFixed(6)} mol` : `${convertValue} mol ≈ ${convertResult.toFixed(6)} g`}
                  </div>
                )}
              </div>

              <button
                style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-3)', background: 'none', border: 'none', cursor: 'pointer' }}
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
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 6 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, paddingBottom: 6, borderBottom: '1px solid var(--rule)', fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-4)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Atom size={10} /> Element</span>
                        <span style={{ textAlign: 'right' }}>Count</span>
                        <span style={{ textAlign: 'right' }}>Mass (g/mol)</span>
                        <span style={{ textAlign: 'right' }}>%</span>
                      </div>
                      {result.breakdown.map(({ symbol, count, mass, percent }) => (
                        <div key={symbol} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 10, fontVariantNumeric: 'tabular-nums' }}>
                          <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{symbol}</span>
                          <span style={{ textAlign: 'right', color: 'var(--ink-2)' }}>×{count}</span>
                          <span style={{ textAlign: 'right', color: 'var(--ink-2)' }}>{mass.toFixed(4)}</span>
                          <span style={{ textAlign: 'right', fontWeight: 500, color: 'var(--accent)' }}>{percent.toFixed(1)}%</span>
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
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, marginBottom: 6, color: 'var(--ink-4)' }}>Quick examples</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                onClick={() => handleExample(ex)}
                style={{ padding: '4px 8px', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: 10, background: 'transparent', border: '1px solid var(--rule)', color: 'var(--ink-3)', cursor: 'pointer' }}
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-4)' }}>
          Double-click any element tile to append its symbol. Supports parentheses and hydrates (<code style={{ fontFamily: 'var(--font-mono)' }}>·</code> or <code style={{ fontFamily: 'var(--font-mono)' }}>*</code>).
        </p>
      </div>
    </motion.div>
  );
}
