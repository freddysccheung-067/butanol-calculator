import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import { MATERIALS_FACTS } from '../data/materialsFacts';
import { elements } from '../data/elements';

interface MaterialsExplorerProps {
  onSelectElement?: (atomicNumber: number) => void;
}

const DOMAINS = ['semiconductors', 'superconductors', '2d-materials', 'thermoelectrics', 'quantum-materials', 'alloys', 'compounds'];

export function MaterialsExplorer({ onSelectElement }: MaterialsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [expandedFact, setExpandedFact] = useState<string | null>(null);

  const filtered = MATERIALS_FACTS.filter((fact) => {
    const matchSearch = fact.title.toLowerCase().includes(searchQuery.toLowerCase()) || fact.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDomain = !selectedDomain || fact.domain === selectedDomain;
    return matchSearch && matchDomain;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 16 }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>
        Materials & Phenomena Explorer
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)' }} />
        <input
          type="text"
          placeholder="Search materials, elements, phenomena..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 10px 8px 32px',
            fontFamily: 'var(--font-ui)',
            fontSize: 12,
            background: 'var(--bg-elevated)',
            border: '1px solid var(--rule)',
            borderRadius: 6,
            color: 'var(--ink)',
            outline: 'none',
          }}
        />
      </div>

      {/* Domain filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <button
          onClick={() => setSelectedDomain(null)}
          style={{
            padding: '5px 10px',
            borderRadius: 6,
            fontFamily: 'var(--font-ui)',
            fontSize: 10,
            fontWeight: !selectedDomain ? 600 : 400,
            background: !selectedDomain ? 'var(--accent)' : 'transparent',
            color: !selectedDomain ? 'white' : 'var(--ink-3)',
            border: `1px solid ${!selectedDomain ? 'var(--accent)' : 'var(--rule)'}`,
            cursor: 'pointer',
          }}
        >
          All
        </button>
        {DOMAINS.map((domain) => (
          <button
            key={domain}
            onClick={() => setSelectedDomain(domain)}
            style={{
              padding: '5px 10px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 10,
              fontWeight: selectedDomain === domain ? 600 : 400,
              background: selectedDomain === domain ? 'var(--accent)' : 'transparent',
              color: selectedDomain === domain ? 'white' : 'var(--ink-3)',
              border: `1px solid ${selectedDomain === domain ? 'var(--accent)' : 'var(--rule)'}`,
              cursor: 'pointer',
            }}
          >
            {domain.replace(/-/g, ' ')}
          </button>
        ))}
      </div>

      {/* Results */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 480, overflowY: 'auto' }}>
        <AnimatePresence>
          {filtered.length === 0 ? (
            <div style={{ padding: 16, textAlign: 'center', color: 'var(--ink-4)', fontFamily: 'var(--font-ui)', fontSize: 11 }}>
              No materials found. Try a different search.
            </div>
          ) : (
            filtered.map((fact) => (
              <motion.div
                key={fact.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                onClick={() => setExpandedFact(expandedFact === fact.id ? null : fact.id)}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: expandedFact === fact.id ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                  border: `1px solid ${expandedFact === fact.id ? 'var(--accent)' : 'var(--rule)'}`,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, color: 'var(--ink)', marginBottom: 4 }}>
                      {fact.title}
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {fact.elements.map((z) => {
                        const el = elements.find((e) => e.atomicNumber === z);
                        return (
                          <button
                            key={z}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectElement?.(z);
                            }}
                            style={{
                              padding: '2px 6px',
                              borderRadius: 4,
                              fontFamily: 'var(--font-mono)',
                              fontSize: 10,
                              fontWeight: 600,
                              background: 'var(--accent)',
                              color: 'white',
                              border: 'none',
                              cursor: 'pointer',
                            }}
                            title={`Open ${el?.name} inspector`}
                          >
                            {el?.symbol}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <span style={{ color: 'var(--ink-4)', fontFamily: 'var(--font-ui)', fontSize: 10 }}>
                    {expandedFact === fact.id ? '−' : '+'}
                  </span>
                </div>

                <AnimatePresence>
                  {expandedFact === fact.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: 'auto', opacity: 1, marginTop: 8 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      style={{ overflow: 'hidden', paddingTop: 8, borderTop: '1px solid var(--rule)' }}
                    >
                      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.6, marginBottom: 6 }}>
                        {fact.description}
                      </div>
                      <div style={{ display: 'flex', gap: 8, fontFamily: 'var(--font-ui)', fontSize: 9, color: 'var(--ink-4)' }}>
                        <span style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--bg-surface)', border: '1px solid var(--rule)' }}>
                          {fact.domain.replace(/-/g, ' ')}
                        </span>
                        {fact.yearDiscovered && (
                          <span style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--bg-surface)', border: '1px solid var(--rule)' }}>
                            Discovered: {fact.yearDiscovered}
                          </span>
                        )}
                        {fact.keyScientists && (
                          <span style={{ padding: '2px 6px', borderRadius: 4, background: 'var(--bg-surface)', border: '1px solid var(--rule)' }}>
                            {fact.keyScientists.join(', ')}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 9, color: 'var(--ink-4)', lineHeight: 1.5 }}>
        <strong>Tip:</strong> Click element buttons to open their inspectors. Explore relationships between materials and elements to understand quantum mechanics, materials science, and advanced applications.
      </div>
    </div>
  );
}
