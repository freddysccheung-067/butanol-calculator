import { useState } from 'react';
import { motion } from 'framer-motion';
import type { ElementRecord, IsotopeRecord } from '../types/element';

const MAGIC_NUMBERS = [2, 8, 20, 28, 50, 82, 126];

function getStabilityColor(isotope: IsotopeRecord): string {
  if (!isotope.halfLife || isotope.halfLife === 'stable') return '#000'; // black
  const half = isotope.halfLife.toLowerCase();
  if (half.includes('gy') || half.includes('my') || half.includes('ky') || half.includes('y')) return '#1f2937'; // dark gray
  if (half.includes('d') || half.includes('h')) return '#6b7280'; // gray
  return '#dc2626'; // red, short half-life
}

export function NuclideChart({ elements }: { elements: ElementRecord[] }) {
  const [hoveredNuclide, setHoveredNuclide] = useState<{ z: number; a: number } | null>(null);
  const [showMagic, setShowMagic] = useState(true);
  const [showDripLine, setShowDripLine] = useState(false);

  // Collect all nuclides
  const nuclides: Array<{ z: number; n: number; a: number; isotope: IsotopeRecord; element: ElementRecord }> = [];
  elements.forEach((el) => {
    el.isotopes.forEach((iso) => {
      nuclides.push({ z: el.atomicNumber, n: iso.mass - el.atomicNumber, a: iso.mass, isotope: iso, element: el });
    });
  });

  // Find drip lines (limits of nuclear existence)
  const maxN = Math.max(...nuclides.map((n) => n.n), 185);
  const maxZ = 118;

  const scale = 2; // pixels per nucleon

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontFamily: 'var(--font-ui)', fontSize: 12, color: 'var(--ink-2)', fontWeight: 500 }}>
        Nuclide Chart (Neutron Number N vs Proton Number Z)
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 10, cursor: 'pointer' }}>
          <input type="checkbox" checked={showMagic} onChange={(e) => setShowMagic(e.target.checked)} />
          Magic Numbers
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-ui)', fontSize: 10, cursor: 'pointer' }}>
          <input type="checkbox" checked={showDripLine} onChange={(e) => setShowDripLine(e.target.checked)} />
          Drip Lines (theoretical)
        </label>
      </div>

      {/* SVG Nuclide Chart */}
      <svg
        width="100%"
        height={Math.min(800, (maxN + 10) * scale)}
        viewBox={`0 0 ${(maxZ + 10) * scale} ${(maxN + 10) * scale}`}
        style={{ background: 'var(--bg-elevated)', borderRadius: 8, border: '1px solid var(--rule)' }}
      >
        {/* Grid */}
        {showMagic && MAGIC_NUMBERS.map((m) => (
          <g key={`magic-z-${m}`}>
            <line x1={m * scale} y1="0" x2={m * scale} y2={(maxN + 5) * scale} stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 2" opacity="0.3" />
            <text x={m * scale} y="12" fontSize="9" fill="var(--ink-4)" textAnchor="middle">
              {m}
            </text>
          </g>
        ))}
        {showMagic && MAGIC_NUMBERS.map((m) => (
          <line key={`magic-n-${m}`} x1="0" y1={(maxN - m) * scale} x2={(maxZ + 5) * scale} y2={(maxN - m) * scale} stroke="var(--accent)" strokeWidth="1" strokeDasharray="4 2" opacity="0.3" />
        ))}

        {/* Beta stability valley (simplified: N ≈ 1.4Z for heavy elements) */}
        {Array.from({ length: maxZ }, (_, z) => {
          const z_num = z + 1;
          const n_opt = z_num < 20 ? z_num : z_num * 1.4;
          return (
            <circle
              key={`valley-${z}`}
              cx={z_num * scale}
              cy={(maxN - n_opt) * scale}
              r="1.5"
              fill="var(--accent)"
              opacity="0.4"
            />
          );
        })}

        {/* Nuclides */}
        {nuclides.map((nuc, idx) => (
          <circle
            key={idx}
            cx={nuc.z * scale}
            cy={(maxN - nuc.n) * scale}
            r="2.5"
            fill={getStabilityColor(nuc.isotope)}
            fillOpacity={hoveredNuclide?.z === nuc.z && hoveredNuclide?.a === nuc.a ? 1 : 0.7}
            stroke={hoveredNuclide?.z === nuc.z && hoveredNuclide?.a === nuc.a ? 'var(--accent)' : 'none'}
            strokeWidth="2"
            style={{ cursor: 'pointer', transition: 'all 0.15s ease' }}
            onMouseEnter={() => setHoveredNuclide({ z: nuc.z, a: nuc.a })}
            onMouseLeave={() => setHoveredNuclide(null)}
          />
        ))}

        {/* Axes */}
        <line x1="30" y1={(maxN + 5) * scale} x2={(maxZ + 5) * scale} y2={(maxN + 5) * scale} stroke="var(--ink)" strokeWidth="2" />
        <line x1="30" y1="0" x2="30" y2={(maxN + 5) * scale} stroke="var(--ink)" strokeWidth="2" />
        <text x={(maxZ + 2.5) * scale} y={(maxN + 8) * scale} fontSize="12" fill="var(--ink-3)" fontWeight="600" textAnchor="middle">
          Proton Number (Z)
        </text>
        <text x="8" y={(maxN / 2) * scale} fontSize="12" fill="var(--ink-3)" fontWeight="600" textAnchor="middle" transform={`rotate(-90 8 ${(maxN / 2) * scale})`}>
          Neutron Number (N)
        </text>
      </svg>

      {/* Legend */}
      <div style={{ display: 'flex', gap: 16, fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--ink-3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#000' }} />
          Stable
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#6b7280' }} />
          Long-lived (y, d, h)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#dc2626' }} />
          Radioactive (&lt; 1 day)
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', opacity: 0.4 }} />
          Stability valley
        </div>
      </div>

      {/* Hovered nuclide info */}
      {hoveredNuclide && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            padding: 10,
            borderRadius: 8,
            background: 'var(--bg-surface)',
            border: '1px solid var(--rule)',
            fontFamily: 'var(--font-ui)',
            fontSize: 11,
            color: 'var(--ink)',
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 4 }}>
            {elements.find((e) => e.atomicNumber === hoveredNuclide.z)?.symbol}-{hoveredNuclide.a}
          </div>
          <div style={{ color: 'var(--ink-3)', fontSize: 10 }}>
            Z = {hoveredNuclide.z}, N = {hoveredNuclide.a - hoveredNuclide.z}, A = {hoveredNuclide.a}
          </div>
          {nuclides.find((n) => n.z === hoveredNuclide.z && n.a === hoveredNuclide.a)?.isotope && (
            <div style={{ marginTop: 4, color: 'var(--ink-2)', fontSize: 10 }}>
              Half-life: {nuclides.find((n) => n.z === hoveredNuclide.z && n.a === hoveredNuclide.a)?.isotope.halfLife || 'N/A'}
              {nuclides.find((n) => n.z === hoveredNuclide.z && n.a === hoveredNuclide.a)?.isotope.decayMode && (
                <div>Decay mode: {nuclides.find((n) => n.z === hoveredNuclide.z && n.a === hoveredNuclide.a)?.isotope.decayMode}</div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
