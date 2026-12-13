import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { discoveryData, discoveryStatsByCountry, discoveryStatsByCentury } from '../data/discoveryMock';

const countryColors: Record<string, string> = {
  'England': '#FF6B6B',
  'Germany': '#4ECDC4',
  'Sweden': '#45B7D1',
  'France': '#FFA07A',
  'USA': '#98D8C8',
  'Russia': '#F7DC6F',
  'Denmark': '#BB8FCE',
  'Switzerland': '#85C1E2',
  'Italy': '#F8B88B',
  'Scotland': '#CD5C5C',
  'Worldwide': '#CCCCCC',
};

export function DiscoveryTimeline() {
  const [filterMode, setFilterMode] = useState<'century' | 'decade'>('century');
  const [playAnimation, setPlayAnimation] = useState(false);

  const countryStats = useMemo(() => discoveryStatsByCountry(discoveryData), []);
  const centuryStats = useMemo(() => discoveryStatsByCentury(discoveryData), []);

  const chartData = useMemo(() => {
    if (filterMode === 'century') {
      return centuryStats.map(stat => ({
        year: `${stat.century}s`,
        count: stat.count,
        value: stat.century,
      }));
    } else {
      const decadeMap: Record<number, number> = {};
      discoveryData.forEach(d => {
        if (d.year) {
          const decade = Math.floor(d.year / 10) * 10;
          decadeMap[decade] = (decadeMap[decade] || 0) + 1;
        }
      });
      return Object.entries(decadeMap)
        .sort((a, b) => Number(a[0]) - Number(b[0]))
        .map(([d, count]) => ({
          year: `${d}s`,
          count,
          value: Number(d),
        }));
    }
  }, [filterMode]);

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
        <h2 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>Element Discovery Timeline</h2>
        <p style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 12 }}>Explore when and where each element was discovered</p>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <button
            onClick={() => setFilterMode('century')}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
              background: filterMode === 'century' ? 'var(--accent)' : 'var(--bg-elevated)',
              color: filterMode === 'century' ? 'white' : 'var(--ink-3)',
              border: `1px solid ${filterMode === 'century' ? 'var(--accent)' : 'var(--rule)'}`,
            }}
          >
            By Century
          </button>
          <button
            onClick={() => setFilterMode('decade')}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
              background: filterMode === 'decade' ? 'var(--accent)' : 'var(--bg-elevated)',
              color: filterMode === 'decade' ? 'white' : 'var(--ink-3)',
              border: `1px solid ${filterMode === 'decade' ? 'var(--accent)' : 'var(--rule)'}`,
            }}
          >
            By Decade
          </button>
          <button
            onClick={() => setPlayAnimation(!playAnimation)}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: 500,
              cursor: 'pointer',
              background: playAnimation ? 'var(--phase-gas)' : 'var(--bg-elevated)',
              color: 'var(--ink)',
              border: `1px solid var(--rule)`,
              marginLeft: 'auto',
            }}
          >
            {playAnimation ? '⏸ Pause' : '▶ Play'}
          </button>
        </div>

        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 20 }}>
            <CartesianGrid stroke="var(--rule)" vertical={false} />
            <XAxis dataKey="year" stroke="var(--ink-4)" style={{ fontSize: 10 }} />
            <YAxis stroke="var(--ink-4)" style={{ fontSize: 10 }} />
            <Tooltip
              contentStyle={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--rule)',
                borderRadius: 6,
              }}
              labelStyle={{ color: 'var(--ink)' }}
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="var(--accent)"
              dot={{ fill: 'var(--accent)', r: 4 }}
              isAnimationActive={false}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
        <h3 style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>Top Discovering Countries</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {countryStats.slice(0, 5).map(([country, count]) => (
            <div key={country} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: countryColors[country] || '#CCCCCC',
                }}
              />
              <span style={{ fontSize: 11, color: 'var(--ink-3)', flex: 1 }}>{country}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent)' }}>{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
        <h3 style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>All Discoveries by Year</h3>
        <div style={{ fontSize: 10, maxHeight: 200, overflowY: 'auto', color: 'var(--ink-3)' }}>
          {discoveryData
            .filter(d => d.year)
            .sort((a, b) => (b.year || 0) - (a.year || 0))
            .slice(0, 20)
            .map(d => (
              <div key={d.atomicNumber} style={{ padding: '4px 0', display: 'flex', justifyContent: 'space-between' }}>
                <span>{d.element}</span>
                <span style={{ color: 'var(--ink-4)' }}>{d.year} · {d.discoverer}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
