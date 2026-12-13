import { useMemo, useState, useEffect } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { elementHuntsMock } from '../data/elementHuntsMock';

export function ElementHuntingGuide() {
  const [collected, setCollected] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem('pt-element-hunts');
      return new Set(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set();
    }
  });

  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [expandedElement, setExpandedElement] = useState<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('pt-element-hunts', JSON.stringify(Array.from(collected)));
    } catch {}
  }, [collected]);

  const filteredHunts = useMemo(() => {
    if (difficultyFilter === 'All') return elementHuntsMock;
    return elementHuntsMock.filter(h => h.difficulty === difficultyFilter);
  }, [difficultyFilter]);

  const stats = useMemo(() => {
    const total = elementHuntsMock.length;
    const found = collected.size;
    const byDifficulty = {
      Easy: elementHuntsMock.filter(h => h.difficulty === 'Easy').length,
      Medium: elementHuntsMock.filter(h => h.difficulty === 'Medium').length,
      Hard: elementHuntsMock.filter(h => h.difficulty === 'Hard').length,
    };
    const foundByDifficulty = {
      Easy: elementHuntsMock.filter(h => h.difficulty === 'Easy' && collected.has(h.atomicNumber)).length,
      Medium: elementHuntsMock.filter(h => h.difficulty === 'Medium' && collected.has(h.atomicNumber)).length,
      Hard: elementHuntsMock.filter(h => h.difficulty === 'Hard' && collected.has(h.atomicNumber)).length,
    };
    return { total, found, byDifficulty, foundByDifficulty };
  }, [collected]);

  const toggleCollected = (atomicNumber: number) => {
    setCollected(prev => {
      const next = new Set(prev);
      if (next.has(atomicNumber)) {
        next.delete(atomicNumber);
      } else {
        next.add(atomicNumber);
      }
      return next;
    });
  };

  return (
    <div style={{
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      height: '100%',
      overflowY: 'auto',
      fontFamily: 'var(--font-ui)',
    }}>
      <div>
        <h2 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>
          Element Hunting Guide
        </h2>
        <p style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 12 }}>
          Discover where elements hide in everyday objects. Check off what you find!
        </p>

        {/* Progress tracker */}
        <div style={{
          background: 'var(--accent-light)',
          padding: 12,
          borderRadius: 8,
          marginBottom: 12,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>Progress</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
              {stats.found}/{stats.total}
            </span>
          </div>
          <div style={{
            height: 6,
            background: 'var(--bg-elevated)',
            borderRadius: 3,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${(stats.found / stats.total) * 100}%`,
              background: 'var(--accent)',
              borderRadius: 3,
              transition: 'width 0.3s ease',
            }} />
          </div>
        </div>

        {/* Difficulty breakdown */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 8,
          marginBottom: 12,
        }}>
          {(['Easy', 'Medium', 'Hard'] as const).map(diff => (
            <div
              key={diff}
              style={{
                padding: 10,
                borderRadius: 6,
                textAlign: 'center',
                cursor: 'pointer',
                border: `1px solid ${difficultyFilter === diff ? 'var(--accent)' : 'var(--rule)'}`,
                background: difficultyFilter === diff ? 'var(--accent-light)' : 'var(--bg-elevated)',
              }}
              onClick={() => setDifficultyFilter(diff)}
            >
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--ink-3)', marginBottom: 4 }}>
                {diff}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
                {stats.foundByDifficulty[diff]}/{stats.byDifficulty[diff]}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setDifficultyFilter('All')}
          style={{
            width: '100%',
            padding: '6px 12px',
            borderRadius: 6,
            fontFamily: 'var(--font-ui)',
            fontSize: 11,
            fontWeight: 500,
            cursor: 'pointer',
            background: difficultyFilter === 'All' ? 'var(--accent)' : 'var(--bg-elevated)',
            color: difficultyFilter === 'All' ? 'white' : 'var(--ink-3)',
            border: `1px solid ${difficultyFilter === 'All' ? 'var(--accent)' : 'var(--rule)'}`,
            marginBottom: 12,
          }}
        >
          Show All
        </button>
      </div>

      {/* Hunt list */}
      <div style={{ borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filteredHunts.map(hunt => (
            <div
              key={hunt.atomicNumber}
              style={{
                borderRadius: 8,
                overflow: 'hidden',
                border: `1px solid ${collected.has(hunt.atomicNumber) ? 'var(--accent)' : 'var(--rule)'}`,
                background: collected.has(hunt.atomicNumber) ? 'var(--accent-light)' : 'var(--bg-elevated)',
              }}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedElement(expandedElement === hunt.atomicNumber ? null : hunt.atomicNumber)}
                style={{
                  width: '100%',
                  padding: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-ui)',
                  fontSize: 11,
                  fontWeight: 500,
                  color: 'var(--ink)',
                }}
              >
                {/* Checkbox */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCollected(hunt.atomicNumber);
                  }}
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 4,
                    background: collected.has(hunt.atomicNumber) ? 'var(--accent)' : 'var(--bg-surface)',
                    border: `1px solid ${collected.has(hunt.atomicNumber) ? 'var(--accent)' : 'var(--rule)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'white',
                    padding: 0,
                  }}
                >
                  {collected.has(hunt.atomicNumber) && <Check size={12} />}
                </button>

                {/* Info */}
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ fontWeight: 600, color: 'var(--ink)' }}>
                    #{hunt.atomicNumber} · {hunt.element}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--ink-4)', marginTop: 2 }}>
                    {hunt.locations.length} location{hunt.locations.length !== 1 ? 's' : ''} · {hunt.difficulty}
                  </div>
                </div>

                {/* Expand arrow */}
                <ChevronDown
                  size={14}
                  style={{
                    transform: expandedElement === hunt.atomicNumber ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                    color: 'var(--ink-3)',
                    flexShrink: 0,
                  }}
                />
              </button>

              {/* Expanded content */}
              {expandedElement === hunt.atomicNumber && (
                <div style={{
                  padding: 12,
                  borderTop: `1px solid ${collected.has(hunt.atomicNumber) ? 'var(--accent)' : 'var(--rule)'}`,
                  background: 'var(--bg-surface)',
                }}>
                  {hunt.locations.map((loc, idx) => (
                    <div key={idx} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--ink)', marginBottom: 4 }}>
                        📍 {loc.name}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 4 }}>
                        {loc.description}
                      </div>
                      {loc.funFact && (
                        <div style={{
                          fontSize: 10,
                          color: 'var(--accent)',
                          fontStyle: 'italic',
                          padding: '6px 8px',
                          background: 'var(--accent-light)',
                          borderRadius: 4,
                        }}>
                          💡 {loc.funFact}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div style={{
        borderTop: '1px solid var(--rule)',
        paddingTop: 12,
        fontSize: 10,
        color: 'var(--ink-4)',
        fontStyle: 'italic',
      }}>
        Your progress is saved to your browser. Keep hunting! 🔍
      </div>
    </div>
  );
}
