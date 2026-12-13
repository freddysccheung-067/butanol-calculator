// Simplified Pourbaix diagram data for corrosion/electrochemistry
// Regions: metal | oxide | hydroxide | aqueous ion
// Each region defined by pH range and potential range

export interface PourbaixRegion {
  label: string; // e.g., "Fe (metal)", "Fe²⁺ (aq)", "Fe₂O₃ (passive)"
  pHRange: [number, number]; // [min, max]
  potentialRange: [number, number]; // [min, max] in V vs SHE
  color: string; // CSS color
  formula: string; // Chemical formula
  type: 'metal' | 'oxide' | 'hydroxide' | 'aqueous' | 'precipitate';
}

export interface PourbaixDiagramData {
  element: string;
  regions: PourbaixRegion[];
  boundaryEquations: string[]; // E = f(pH) lines
}

// Iron Pourbaix (simplified)
export const POURBAIX_IRON: PourbaixDiagramData = {
  element: 'Fe',
  regions: [
    // Metal region (low potential, any pH)
    { label: 'Fe (metal)', pHRange: [0, 14], potentialRange: [-2.5, -0.44], color: '#3b82f6', formula: 'Fe', type: 'metal' },
    // Fe²⁺ aqueous (moderate potential, acidic)
    { label: 'Fe²⁺ (aq)', pHRange: [0, 7], potentialRange: [-0.44, 0.77], color: '#fbbf24', formula: 'Fe²⁺', type: 'aqueous' },
    // Fe³⁺ aqueous (high potential, acidic)
    { label: 'Fe³⁺ (aq)', pHRange: [0, 2], potentialRange: [0.77, 1.5], color: '#fca5a5', formula: 'Fe³⁺', type: 'aqueous' },
    // Fe(OH)₂ precipitate (low potential, neutral/basic)
    { label: 'Fe(OH)₂ (s)', pHRange: [7, 14], potentialRange: [-0.44, 0.0], color: '#a78bfa', formula: 'Fe(OH)₂', type: 'precipitate' },
    // Fe₂O₃ / Fe₃O₄ passive (moderate potential, neutral/basic)
    { label: 'Fe₂O₃ / FeₓOy (passive)', pHRange: [4, 14], potentialRange: [0.0, 1.0], color: '#86efac', formula: 'Fe₂O₃', type: 'oxide' },
    // Fe(OH)₃ precipitate (high potential, basic)
    { label: 'Fe(OH)₃ (s)', pHRange: [2, 14], potentialRange: [0.77, 1.5], color: '#c084fc', formula: 'Fe(OH)₃', type: 'precipitate' },
  ],
  boundaryEquations: [
    'E = 0.77 V (Fe³⁺/Fe²⁺)',
    'E = 0.00 V (H₂O/O₂ at pH 0)',
    'E = 0.40 V (O₂/OH⁻ at pH 14)',
    'pH ≈ 7.5 (Fe²⁺/Fe(OH)₂)',
  ],
};

// Copper Pourbaix (simplified)
export const POURBAIX_COPPER: PourbaixDiagramData = {
  element: 'Cu',
  regions: [
    { label: 'Cu (metal)', pHRange: [0, 14], potentialRange: [-2.5, 0.0], color: '#3b82f6', formula: 'Cu', type: 'metal' },
    { label: 'Cu⁺ (aq)', pHRange: [0, 14], potentialRange: [0.0, 0.52], color: '#fbbf24', formula: 'Cu⁺', type: 'aqueous' },
    { label: 'Cu²⁺ (aq)', pHRange: [0, 7], potentialRange: [0.34, 1.5], color: '#fca5a5', formula: 'Cu²⁺', type: 'aqueous' },
    { label: 'Cu₂O (s)', pHRange: [0, 14], potentialRange: [0.0, 0.52], color: '#a78bfa', formula: 'Cu₂O', type: 'oxide' },
    { label: 'CuO (s)', pHRange: [2, 14], potentialRange: [0.34, 1.5], color: '#86efac', formula: 'CuO', type: 'oxide' },
    { label: 'Cu(OH)₂ (s)', pHRange: [7, 14], potentialRange: [0.34, 1.0], color: '#c084fc', formula: 'Cu(OH)₂', type: 'hydroxide' },
  ],
  boundaryEquations: [
    'E = 0.34 V (Cu²⁺/Cu)',
    'pH ≈ 7.5 (Cu²⁺/Cu(OH)₂)',
  ],
};

// Zinc Pourbaix
export const POURBAIX_ZINC: PourbaixDiagramData = {
  element: 'Zn',
  regions: [
    { label: 'Zn (metal)', pHRange: [0, 14], potentialRange: [-2.5, -0.76], color: '#3b82f6', formula: 'Zn', type: 'metal' },
    { label: 'Zn²⁺ (aq)', pHRange: [0, 7], potentialRange: [-0.76, 0.5], color: '#fbbf24', formula: 'Zn²⁺', type: 'aqueous' },
    { label: 'ZnO (s)', pHRange: [7, 14], potentialRange: [-1.0, 0.5], color: '#86efac', formula: 'ZnO', type: 'oxide' },
    { label: 'Zn(OH)₂ (s)', pHRange: [7, 14], potentialRange: [-0.76, 0.0], color: '#c084fc', formula: 'Zn(OH)₂', type: 'hydroxide' },
    { label: '[Zn(OH)₄]²⁻ (aq)', pHRange: [12, 14], potentialRange: [-2.0, 0.5], color: '#fda29b', formula: '[Zn(OH)₄]²⁻', type: 'aqueous' },
  ],
  boundaryEquations: [
    'E = -0.76 V (Zn²⁺/Zn)',
    'pH ≈ 7.5 (Zn²⁺/ZnO)',
    'pH ≈ 12 (Zn(OH)₂/[Zn(OH)₄]²⁻)',
  ],
};

export const POURBAIX_DIAGRAMS: Record<string, PourbaixDiagramData> = {
  Fe: POURBAIX_IRON,
  Cu: POURBAIX_COPPER,
  Zn: POURBAIX_ZINC,
};
