import { useMemo, useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Download, Search } from 'lucide-react';
import { superlativesData } from '../data/superlativesMock';

export function SuperlativesRanking() {
  const [selectedRanking, setSelectedRanking] = useState<string>('hardness');
  const [showTopOnly, setShowTopOnly] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const rankings = useMemo(() => Object.values(superlativesData), []);

  const currentRanking = useMemo(() => superlativesData[selectedRanking], [selectedRanking]);

  const displayData = useMemo(() => {
    let data = currentRanking?.data || [];
    if (showTopOnly) data = data.slice(0, 10);
    if (searchQuery) {
      data = data.filter(d => d.element.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return data;
  }, [currentRanking, showTopOnly, searchQuery]);

  // Keyboard shortcuts: Alt+1 through Alt+8
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.altKey && e.key >= '1' && e.key <= '8') {
        const idx = Number(e.key) - 1;
        if (idx < rankings.length) {
          setSelectedRanking(rankings[idx].key);
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [rankings]);

  const downloadCSV = () => {
    const csv = [
      ['Element', 'Rank', 'Value', 'Unit'].join(','),
      ...displayData.map(d => [d.element, d.rank, d.value, d.unit].join(',')),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedRanking}-ranking.csv`;
    a.click();
    URL.revokeObjectURL(url);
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
          Superlatives & Records
        </h2>
        <p style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 12 }}>
          Rank elements by hardness, density, melting point, and more (Alt+1–8)
        </p>

        {/* Ranking tabs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 6,
          marginBottom: 12,
        }}>
          {rankings.map((r, idx) => (
            <button
              key={r.key}
              onClick={() => setSelectedRanking(r.key)}
              title={`Alt+${idx + 1}`}
              style={{
                padding: '6px 10px',
                borderRadius: 6,
                fontFamily: 'var(--font-ui)',
                fontSize: 11,
                fontWeight: 500,
                cursor: 'pointer',
                background: selectedRanking === r.key ? 'var(--accent)' : 'var(--bg-elevated)',
                color: selectedRanking === r.key ? 'white' : 'var(--ink-3)',
                border: `1px solid ${selectedRanking === r.key ? 'var(--accent)' : 'var(--rule)'}`,
                transition: 'background 0.15s, color 0.15s',
              }}
            >
              {r.label.split('(')[0].trim()}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={12} style={{
              position: 'absolute',
              left: 8,
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-4)',
              pointerEvents: 'none',
            }} />
            <input
              type="text"
              placeholder="Search element…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                paddingLeft: 26,
                paddingRight: 8,
                paddingTop: 6,
                paddingBottom: 6,
                borderRadius: 6,
                fontFamily: 'var(--font-ui)',
                fontSize: 11,
                background: 'var(--bg-elevated)',
                border: '1px solid var(--rule)',
                color: 'var(--ink)',
                outline: 'none',
              }}
            />
          </div>

          <button
            onClick={() => setShowTopOnly(!showTopOnly)}
            style={{
              padding: '6px 10px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
              background: showTopOnly ? 'var(--accent-light)' : 'transparent',
              color: showTopOnly ? 'var(--accent)' : 'var(--ink-3)',
              border: `1px solid ${showTopOnly ? 'var(--accent)' : 'var(--rule)'}`,
            }}
          >
            {showTopOnly ? 'Top 10' : 'All'}
          </button>

          <button
            onClick={downloadCSV}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              padding: '6px 10px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
              background: 'transparent',
              color: 'var(--ink-3)',
              border: '1px solid var(--rule)',
            }}
            title="Download as CSV"
          >
            <Download size={12} />
          </button>
        </div>

        {/* Bar chart */}
        {displayData.length > 0 && (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={displayData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
              <CartesianGrid stroke="var(--rule)" vertical={false} />
              <XAxis
                dataKey="element"
                stroke="var(--ink-4)"
                style={{ fontSize: 10 }}
                angle={-45}
                textAnchor="end"
                height={50}
              />
              <YAxis stroke="var(--ink-4)" style={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--rule)',
                  borderRadius: 6,
                }}
                labelStyle={{ color: 'var(--ink)' }}
                formatter={(value: any) => `${value?.toFixed(2)} ${displayData[0]?.unit || ''}`}
              />
              <Bar dataKey="value" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Table view */}
      <div style={{ borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
        <h3 style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>
          {currentRanking?.label}
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto auto',
          gap: '8px 12px',
          fontSize: 11,
          maxHeight: 300,
          overflowY: 'auto',
        }}>
          {/* Headers */}
          <div style={{ fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase', fontSize: 10 }}>Rank</div>
          <div style={{ fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase', fontSize: 10 }}>Element</div>
          <div style={{ fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase', fontSize: 10, textAlign: 'right' }}>Value</div>
          <div style={{ fontWeight: 600, color: 'var(--ink-3)', textTransform: 'uppercase', fontSize: 10 }}>Unit</div>

          {/* Rows */}
          {displayData.map((d) => (
            <div key={d.atomicNumber} style={{ display: 'contents' }}>
              <div style={{ color: 'var(--accent)', fontWeight: 600 }}>#{d.rank}</div>
              <div style={{ color: 'var(--ink)' }}>{d.element}</div>
              <div style={{ color: 'var(--ink-2)', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 10 }}>
                {d.value !== null ? (typeof d.value === 'number' && d.value > 1e6 ? d.value.toExponential(1) : d.value.toFixed(2)) : '—'}
              </div>
              <div style={{ color: 'var(--ink-3)', fontSize: 10 }}>{d.unit}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
