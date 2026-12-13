import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search } from 'lucide-react';
import { commoditiesMock } from '../data/commoditiesMock';

export function CommoditiesExplorer() {
  const [selectedCommodity, setSelectedCommodity] = useState(0);
  const [filterTab, setFilterTab] = useState<'element' | 'strategic' | 'industry'>('element');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const commodity = useMemo(() => commoditiesMock[selectedCommodity], [selectedCommodity]);

  const allIndustries = useMemo(() => {
    const set = new Set<string>();
    commoditiesMock.forEach(c => c.industries.forEach(i => set.add(i)));
    return Array.from(set).sort();
  }, []);

  const filteredCommodities = useMemo(() => {
    let result = commoditiesMock;

    if (filterTab === 'strategic') {
      result = result.filter(c => c.strategicMineral);
    } else if (filterTab === 'industry' && selectedIndustry) {
      result = result.filter(c => c.industries.includes(selectedIndustry));
    }

    if (searchQuery) {
      result = result.filter(c => c.element.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    return result;
  }, [filterTab, searchQuery, selectedIndustry]);

  const supplyData = useMemo(() => {
    return commodity?.supplyByCountry || [];
  }, [commodity]);

  const riskColor = {
    Low: 'var(--phase-solid)',
    Moderate: '#FFA500',
    High: '#FF6B6B',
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
          Commodities & Supply Risk
        </h2>
        <p style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 12 }}>
          20-year price history, supply concentration, and geopolitical risk
        </p>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 12, borderBottom: '1px solid var(--rule)', paddingBottom: 8 }}>
          {(['element', 'strategic', 'industry'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => {
                setFilterTab(tab);
                setSelectedIndustry(null);
              }}
              style={{
                padding: '6px 12px',
                fontFamily: 'var(--font-ui)',
                fontSize: 11,
                fontWeight: 500,
                cursor: 'pointer',
                background: 'transparent',
                color: filterTab === tab ? 'var(--accent)' : 'var(--ink-3)',
                border: 'none',
                borderBottom: filterTab === tab ? '2px solid var(--accent)' : '2px solid transparent',
              }}
            >
              {tab === 'element' ? 'By Element' : tab === 'strategic' ? 'Strategic Minerals' : 'By Industry'}
            </button>
          ))}
        </div>

        {/* Search & Filter */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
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
              placeholder="Search commodities…"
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
        </div>

        {/* Industry filter buttons */}
        {filterTab === 'industry' && (
          <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
            {allIndustries.map(ind => (
              <button
                key={ind}
                onClick={() => setSelectedIndustry(selectedIndustry === ind ? null : ind)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 4,
                  fontFamily: 'var(--font-ui)',
                  fontSize: 10,
                  fontWeight: 500,
                  cursor: 'pointer',
                  background: selectedIndustry === ind ? 'var(--accent)' : 'var(--bg-elevated)',
                  color: selectedIndustry === ind ? 'white' : 'var(--ink-3)',
                  border: `1px solid ${selectedIndustry === ind ? 'var(--accent)' : 'var(--rule)'}`,
                }}
              >
                {ind}
              </button>
            ))}
          </div>
        )}

        {/* Commodity selector */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 6,
          marginBottom: 12,
          maxHeight: 100,
          overflowY: 'auto',
        }}>
          {filteredCommodities.map((c) => (
            <button
              key={c.atomicNumber}
              onClick={() => setSelectedCommodity(commoditiesMock.indexOf(c))}
              style={{
                padding: '6px 10px',
                borderRadius: 6,
                fontFamily: 'var(--font-ui)',
                fontSize: 11,
                fontWeight: 500,
                cursor: 'pointer',
                background: commodity?.element === c.element ? 'var(--accent-light)' : 'var(--bg-elevated)',
                color: commodity?.element === c.element ? 'var(--accent)' : 'var(--ink-3)',
                border: `1px solid ${commodity?.element === c.element ? 'var(--accent)' : 'var(--rule)'}`,
                textAlign: 'left',
              }}
            >
              {c.element}
            </button>
          ))}
        </div>
      </div>

      {/* Selected commodity details */}
      {commodity && (
        <>
          <div style={{ borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h3 style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{commodity.element}</h3>
              <div style={{
                padding: '4px 10px',
                borderRadius: 4,
                fontSize: 10,
                fontWeight: 600,
                background: riskColor[commodity.riskLevel] + '22',
                color: riskColor[commodity.riskLevel],
              }}>
                {commodity.riskLevel} Risk
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: 8,
              marginBottom: 12,
              fontSize: 11,
            }}>
              <div style={{ background: 'var(--bg-elevated)', padding: 8, borderRadius: 6 }}>
                <div style={{ color: 'var(--ink-3)', marginBottom: 2 }}>Spot Price</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
                  {commodity.spotPrice} {commodity.unit.split('/')[1]}
                </div>
                <div style={{ fontSize: 9, color: 'var(--ink-4)' }}>As of {commodity.spotDate}</div>
              </div>
              <div style={{ background: 'var(--bg-elevated)', padding: 8, borderRadius: 6 }}>
                <div style={{ color: 'var(--ink-3)', marginBottom: 2 }}>Top Producer</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>
                  {supplyData[0]?.country}
                </div>
                <div style={{ fontSize: 9, color: 'var(--accent)' }}>
                  {supplyData[0]?.percentage}% of global supply
                </div>
              </div>
            </div>

            {/* Price history chart */}
            <div style={{ marginBottom: 12 }}>
              <h4 style={{ fontSize: 11, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>20-Year Price History</h4>
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={commodity.priceHistory} margin={{ top: 5, right: 10, left: 0, bottom: 20 }}>
                  <CartesianGrid stroke="var(--rule)" vertical={false} />
                  <XAxis dataKey="year" stroke="var(--ink-4)" style={{ fontSize: 9 }} />
                  <YAxis stroke="var(--ink-4)" style={{ fontSize: 9 }} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--rule)',
                      borderRadius: 6,
                    }}
                    labelStyle={{ color: 'var(--ink)' }}
                  />
                  <Line type="monotone" dataKey="price" stroke="var(--accent)" dot={{ r: 3 }} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Supply concentration */}
            <div>
              <h4 style={{ fontSize: 11, fontWeight: 600, marginBottom: 8, color: 'var(--ink)' }}>Supply Concentration</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {supplyData.map((s, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2, fontSize: 11 }}>
                        <span style={{ color: 'var(--ink)' }}>{s.country}</span>
                        <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{s.percentage}%</span>
                      </div>
                      <div style={{
                        height: 6,
                        background: 'var(--bg-elevated)',
                        borderRadius: 3,
                        overflow: 'hidden',
                      }}>
                        <div style={{
                          height: '100%',
                          width: `${s.percentage}%`,
                          background: 'var(--accent)',
                          borderRadius: 3,
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Industries & metadata */}
          <div style={{ borderTop: '1px solid var(--rule)', paddingTop: 12 }}>
            <h4 style={{ fontSize: 11, fontWeight: 600, marginBottom: 6, color: 'var(--ink)' }}>Industries</h4>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {commodity.industries.map(ind => (
                <span
                  key={ind}
                  style={{
                    fontSize: 10,
                    padding: '2px 8px',
                    borderRadius: 3,
                    background: 'var(--accent-light)',
                    color: 'var(--accent)',
                  }}
                >
                  {ind}
                </span>
              ))}
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: 'var(--ink-3)' }}>
              {commodity.strategicMineral && (
                <div style={{
                  padding: '6px 10px',
                  background: '#FFE066',
                  color: '#000',
                  borderRadius: 4,
                  fontWeight: 500,
                  fontSize: 10,
                }}>
                  ⚠ USDOE Critical Mineral
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
