// Standard Reduction Potentials (E° vs SHE at 25°C, 1 atm)
// Sorted by potential (most positive = strongest oxidizer)

export interface RedoxCouple {
  formula: string; // e.g., "F₂/F⁻"
  halfReaction: string; // e.g., "F₂ + 2e⁻ → 2F⁻"
  potential: number; // volts
  element: string; // element symbol
  atomicNumber: number;
}

export const REDOX_COUPLES: RedoxCouple[] = [
  { formula: 'F₂/F⁻', halfReaction: 'F₂ + 2e⁻ → 2F⁻', potential: 2.87, element: 'F', atomicNumber: 9 },
  { formula: 'Cl₂/Cl⁻', halfReaction: 'Cl₂ + 2e⁻ → 2Cl⁻', potential: 1.36, element: 'Cl', atomicNumber: 17 },
  { formula: 'Br₂/Br⁻', halfReaction: 'Br₂ + 2e⁻ → 2Br⁻', potential: 1.07, element: 'Br', atomicNumber: 35 },
  { formula: 'I₂/I⁻', halfReaction: 'I₂ + 2e⁻ → 2I⁻', potential: 0.54, element: 'I', atomicNumber: 53 },

  { formula: 'O₂/H₂O', halfReaction: 'O₂ + 4H⁺ + 4e⁻ → 2H₂O', potential: 1.23, element: 'O', atomicNumber: 8 },
  { formula: 'O₂/OH⁻', halfReaction: 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', potential: 0.40, element: 'O', atomicNumber: 8 },

  { formula: 'Ag⁺/Ag', halfReaction: 'Ag⁺ + e⁻ → Ag', potential: 0.80, element: 'Ag', atomicNumber: 47 },
  { formula: 'Cu²⁺/Cu', halfReaction: 'Cu²⁺ + 2e⁻ → Cu', potential: 0.34, element: 'Cu', atomicNumber: 29 },
  { formula: 'Fe³⁺/Fe²⁺', halfReaction: 'Fe³⁺ + e⁻ → Fe²⁺', potential: 0.77, element: 'Fe', atomicNumber: 26 },

  { formula: '2H⁺/H₂', halfReaction: '2H⁺ + 2e⁻ → H₂', potential: 0.00, element: 'H', atomicNumber: 1 },

  { formula: 'Pb²⁺/Pb', halfReaction: 'Pb²⁺ + 2e⁻ → Pb', potential: -0.13, element: 'Pb', atomicNumber: 82 },
  { formula: 'Sn²⁺/Sn', halfReaction: 'Sn²⁺ + 2e⁻ → Sn', potential: -0.14, element: 'Sn', atomicNumber: 50 },
  { formula: 'Fe²⁺/Fe', halfReaction: 'Fe²⁺ + 2e⁻ → Fe', potential: -0.44, element: 'Fe', atomicNumber: 26 },

  { formula: 'Zn²⁺/Zn', halfReaction: 'Zn²⁺ + 2e⁻ → Zn', potential: -0.76, element: 'Zn', atomicNumber: 30 },
  { formula: 'Al³⁺/Al', halfReaction: 'Al³⁺ + 3e⁻ → Al', potential: -1.66, element: 'Al', atomicNumber: 13 },
  { formula: 'Mg²⁺/Mg', halfReaction: 'Mg²⁺ + 2e⁻ → Mg', potential: -2.37, element: 'Mg', atomicNumber: 12 },
  { formula: 'Na⁺/Na', halfReaction: 'Na⁺ + e⁻ → Na', potential: -2.71, element: 'Na', atomicNumber: 11 },
  { formula: 'K⁺/K', halfReaction: 'K⁺ + e⁻ → K', potential: -2.93, element: 'K', atomicNumber: 19 },
  { formula: 'Li⁺/Li', halfReaction: 'Li⁺ + e⁻ → Li', potential: -3.05, element: 'Li', atomicNumber: 3 },
];

// Calculate cell potential and spontaneity
export function calculateCellPotential(anode: RedoxCouple, cathode: RedoxCouple) {
  const E_cell = cathode.potential - anode.potential;
  const isSpontaneous = E_cell > 0;
  const ΔG = -96485 * E_cell; // F = 96485 C/mol, simplified (assume n=1 for display)
  return { E_cell, isSpontaneous, ΔG };
}
