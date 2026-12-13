import { useState } from 'react';
import { motion } from 'framer-motion';
import { REDOX_COUPLES, calculateCellPotential } from '../data/redox';

interface RedoxLadderProps {
  onSelectElement?: (atomicNumber: number) => void;
}

export function RedoxLadder({ onSelectElement }: RedoxLadderProps) {
  const [selectedAnodeIdx, setSelectedAnodeIdx] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'potential' | 'element'>('potential');

  const sorted = [...REDOX_COUPLES].sort((a, b) =>
    sortBy === 'potential' ? b.potential - a.potential : a.element.localeCompare(b.element)
  );

  const anode = selectedAnodeIdx !== null ? sorted[selectedAnodeIdx] : null;
  const cathode = anode; // Single selection mode: use same couple for both roles or leave cathode empty
  const cellCalc = anode && cathode ? calculateCellPotential(anode, cathode) : null;

  const getPotentialColor = (E: number) => {
    if (E > 1.5) return '#dc2626'; // red, strong oxidizer
    if (E > 0.5) return '#f97316'; // orange
    if (E > -0.5) return '#94a3b8'; // gray, neutral
    if (E > -2) return '#3b82f6'; // blue
    return '#1e40af'; // dark blue, strong reducer
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
      {/* Sort controls */}
      <div style={{ display: 'flex', gap: 8 }}>
        {(['potential', 'element'] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => setSortBy(opt)}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: sortBy === opt ? 600 : 400,
              background: sortBy === opt ? 'var(--bg-elevated)' : 'transparent',
              color: sortBy === opt ? 'var(--accent)' : 'var(--ink-3)',
              border: `1px solid ${sortBy === opt ? 'var(--accent)' : 'var(--rule)'}`,
              cursor: 'pointer',
            }}
          >
            Sort by {opt === 'potential' ? 'E°' : 'Element'}
          </button>
        ))}
      </div>

      {/* Ladder table */}
      <div style={{ maxHeight: 480, overflowY: 'auto', borderRadius: 8, border: '1px solid var(--rule)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-ui)', fontSize: 12 }}>
          <thead style={{ position: 'sticky', top: 0, background: 'var(--bg-elevated)', borderBottom: '1px solid var(--rule)' }}>
            <tr>
              <th style={{ padding: '8px 10px', textAlign: 'left', fontWeight: 600, color: 'var(--ink-3)', fontSize: 10 }}>Half-Reaction</th>
              <th style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 600, color: 'var(--ink-3)', fontSize: 10 }}>E° (V)</th>
              <th style={{ padding: '8px 10px', textAlign: 'center', fontWeight: 600, color: 'var(--ink-3)', fontSize: 10 }}>Role</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((couple, idx) => (
              <tr
                key={idx}
                onClick={() => {
                  if (selectedAnodeIdx === idx) setSelectedAnodeIdx(null);
                  else setSelectedAnodeIdx(idx);
                }}
                style={{
                  background:
                    selectedAnodeIdx === idx ? 'var(--accent-light)' : 'transparent',
                  borderBottom: '1px solid var(--rule)',
                  cursor: 'pointer',
                  transition: 'background 0.15s ease',
                }}
              >
                <td
                  style={{ padding: '8px 10px', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-2)' }}
                  onClick={() => onSelectElement?.(couple.atomicNumber)}
                  title={`Click to open ${couple.element} inspector`}
                >
                  <span style={{ fontWeight: 600, color: 'var(--accent)', marginRight: 4 }}>{couple.element}:</span>
                  {couple.halfReaction}
                </td>
                <td
                  style={{
                    padding: '8px 10px',
                    textAlign: 'center',
                    fontFamily: 'var(--font-mono)',
                    fontVariantNumeric: 'tabular-nums',
                    color: getPotentialColor(couple.potential),
                    fontWeight: 600,
                  }}
                >
                  {couple.potential >= 0 ? '+' : ''}{couple.potential.toFixed(2)}
                </td>
                <td
                  style={{
                    padding: '8px 10px',
                    textAlign: 'center',
                    fontSize: 10,
                    color: 'var(--ink-3)',
                    fontWeight: selectedAnodeIdx === idx ? 600 : 400,
                  }}
                >
                  {selectedAnodeIdx === idx ? '◄ Selected' : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cell potential calculation */}
      {cellCalc && anode && cathode && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: 12,
            borderRadius: 8,
            background: 'var(--bg-elevated)',
            border: '1px solid var(--rule)',
            fontFamily: 'var(--font-ui)',
            fontSize: 11,
            color: 'var(--ink)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <div style={{ fontWeight: 600 }}>Anode (oxidation):</div>
            <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{anode.halfReaction}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{ fontWeight: 600 }}>Cathode (reduction):</div>
            <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{cathode.halfReaction}</div>
          </div>
          <div
            style={{
              padding: 8,
              borderRadius: 6,
              background: cellCalc.isSpontaneous ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              borderLeft: `3px solid ${cellCalc.isSpontaneous ? '#22c55e' : '#ef4444'}`,
            }}
          >
            <div style={{ color: 'var(--ink-3)', marginBottom: 4 }}>E°cell = {cellCalc.E_cell.toFixed(3)} V</div>
            <div style={{ fontWeight: 600, color: cellCalc.isSpontaneous ? '#22c55e' : '#ef4444' }}>
              {cellCalc.isSpontaneous ? '✓ Spontaneous (ΔG < 0)' : '✗ Non-spontaneous (ΔG > 0)'}
            </div>
          </div>
        </motion.div>
      )}

      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-4)', lineHeight: 1.6 }}>
        <strong>Instructions:</strong> Click any half-reaction to select it as anode or cathode. When both are selected, the cell potential and spontaneity are calculated. Red indicates strong oxidizers; blue indicates strong reducers.
      </div>
    </div>
  );
}
