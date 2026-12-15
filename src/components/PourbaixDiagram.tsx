import { useState } from 'react';
import { motion } from 'framer-motion';
import { POURBAIX_DIAGRAMS, type PourbaixRegion } from '../data/pourbaix';

interface PourbaixDiagramProps {
  element: string; // e.g., 'Fe', 'Cu', 'Zn'
}

export function PourbaixDiagram({ element }: PourbaixDiagramProps) {
  const data = POURBAIX_DIAGRAMS[element];

  // All hooks before any early return (Rules of Hooks)
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [potential, setPotential] = useState(0.4);
  const [pH, setPH] = useState(7);

  if (!data) return <div style={{ padding: 16, color: 'var(--ink-4)' }}>No Pourbaix data for {element}.</div>;

  const findActiveRegion = (): PourbaixRegion | null => {
    return data.regions.find((r) => potential >= r.potentialRange[0] && potential <= r.potentialRange[1] && pH >= r.pHRange[0] && pH <= r.pHRange[1]) || null;
  };

  const activeRegion = findActiveRegion();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', fontWeight: 500 }}>
        {element} Pourbaix Diagram (Potential vs pH)
      </div>

      {/* SVG Pourbaix diagram */}
      <svg width="100%" height={300} viewBox="0 0 400 300" style={{ background: 'var(--bg-elevated)', borderRadius: 8, border: '1px solid var(--rule)' }}>
        {/* Grid background */}
        <defs>
          <pattern id="grid" width="40" height="30" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 30" fill="none" stroke="var(--rule)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="var(--bg-elevated)" />

        {/* Regions as colored rectangles */}
        {data.regions.map((region, idx) => {
          const x = ((region.pHRange[0] / 14) * 320) + 40;
          const width = (((region.pHRange[1] - region.pHRange[0]) / 14) * 320) || 10;
          const y = 280 - ((region.potentialRange[1] + 2.5) / 5 * 280);
          const height = (((region.potentialRange[1] - region.potentialRange[0]) / 5) * 280) || 10;

          return (
            <g key={idx} onMouseEnter={() => setHoveredRegion(region.label)} onMouseLeave={() => setHoveredRegion(null)}>
              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                fill={region.color}
                fillOpacity={hoveredRegion === region.label ? 0.4 : 0.15}
                stroke={region.color}
                strokeWidth="1"
                style={{ transition: 'fill-opacity 0.15s ease', cursor: 'pointer' }}
              />
              <text
                x={x + width / 2}
                y={y + height / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="10"
                fill={hoveredRegion === region.label ? region.color : 'var(--ink-4)'}
                fontWeight={hoveredRegion === region.label ? 600 : 400}
                style={{ pointerEvents: 'none' }}
              >
                {region.formula}
              </text>
            </g>
          );
        })}

        {/* Axes */}
        <line x1="40" y1="280" x2="360" y2="280" stroke="var(--ink)" strokeWidth="2" />
        <line x1="40" y1="10" x2="40" y2="280" stroke="var(--ink)" strokeWidth="2" />

        {/* Axis labels */}
        <text x="200" y="295" textAnchor="middle" fontSize="11" fill="var(--ink-3)" fontWeight="600">
          pH (0–14)
        </text>
        <text x="20" y="145" textAnchor="middle" fontSize="11" fill="var(--ink-3)" fontWeight="600" transform="rotate(-90 20 145)">
          E (V vs SHE)
        </text>

        {/* Tick marks */}
        {[0, 7, 14].map((ph) => (
          <text key={`ph-${ph}`} x={40 + (ph / 14) * 320} y="275" textAnchor="middle" fontSize="9" fill="var(--ink-4)">
            {ph}
          </text>
        ))}
        {[-2.5, -1.25, 0, 1.25, 2.5].map((e) => (
          <text key={`e-${e}`} x="38" y={280 - ((e + 2.5) / 5 * 280)} textAnchor="end" fontSize="9" fill="var(--ink-4)">
            {e.toFixed(2)}
          </text>
        ))}

        {/* Current point marker */}
        {activeRegion && (
          <circle
            cx={40 + (pH / 14) * 320}
            cy={280 - ((potential + 2.5) / 5 * 280)}
            r="6"
            fill="var(--accent)"
            stroke="var(--ink)"
            strokeWidth="2"
          />
        )}
      </svg>

      {/* Interactive sliders */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div>
          <label style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 600, color: 'var(--ink-3)', marginBottom: 4 }}>
            pH: {pH.toFixed(1)}
          </label>
          <input
            type="range"
            min="0"
            max="14"
            step="0.1"
            value={pH}
            onChange={(e) => setPH(parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontFamily: 'var(--font-ui)', fontSize: 10, fontWeight: 600, color: 'var(--ink-3)', marginBottom: 4 }}>
            E (V): {potential.toFixed(2)}
          </label>
          <input
            type="range"
            min="-2.5"
            max="2.5"
            step="0.1"
            value={potential}
            onChange={(e) => setPotential(parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent)' }}
          />
        </div>
      </div>

      {/* Active region info */}
      {activeRegion && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: 12,
            borderRadius: 8,
            background: activeRegion.color + '20',
            border: `1px solid ${activeRegion.color}`,
            fontFamily: 'var(--font-ui)',
          }}
        >
          <div style={{ fontWeight: 600, color: 'var(--ink)', marginBottom: 4 }}>Dominant Species @ pH {pH.toFixed(1)}, E {potential.toFixed(2)} V:</div>
          <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>
            <strong>{activeRegion.label}</strong> ({activeRegion.formula})
          </div>
          {activeRegion.type === 'metal' && <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 4 }}>✓ Metal is stable; corrosion risk is LOW.</div>}
          {activeRegion.type === 'oxide' && <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 4 }}>Passive oxide layer forms; corrosion risk is LOW.</div>}
          {activeRegion.type === 'aqueous' && <div style={{ fontSize: 11, color: 'var(--ink-4)', marginTop: 4 }}>⚠ Aqueous ion in solution; corrosion/dissolution risk is HIGH.</div>}
        </motion.div>
      )}
    </div>
  );
}
