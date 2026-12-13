export interface SuperlativeRank {
  atomicNumber: number;
  element: string;
  value: number | null;
  unit: string;
  rank: number;
}

interface SuperlativeCategory {
  key: string;
  label: string;
  unit: string;
  data: SuperlativeRank[];
}

export const superlativesData: Record<string, SuperlativeCategory> = {
  hardness: {
    key: 'hardness',
    label: 'Hardness (Mohs)',
    unit: 'Mohs',
    data: [
      { atomicNumber: 6, element: 'Carbon', value: 10, unit: 'Mohs', rank: 1 },
      { atomicNumber: 5, element: 'Boron', value: 9.3, unit: 'Mohs', rank: 2 },
      { atomicNumber: 14, element: 'Silicon', value: 7, unit: 'Mohs', rank: 3 },
      { atomicNumber: 29, element: 'Copper', value: 2.5, unit: 'Mohs', rank: 4 },
      { atomicNumber: 26, element: 'Iron', value: 4, unit: 'Mohs', rank: 5 },
      { atomicNumber: 24, element: 'Chromium', value: 8.5, unit: 'Mohs', rank: 6 },
    ],
  },
  density: {
    key: 'density',
    label: 'Density (g/cm³)',
    unit: 'g/cm³',
    data: [
      { atomicNumber: 76, element: 'Osmium', value: 22.59, unit: 'g/cm³', rank: 1 },
      { atomicNumber: 77, element: 'Iridium', value: 22.56, unit: 'g/cm³', rank: 2 },
      { atomicNumber: 78, element: 'Platinum', value: 21.45, unit: 'g/cm³', rank: 3 },
      { atomicNumber: 79, element: 'Gold', value: 19.3, unit: 'g/cm³', rank: 4 },
      { atomicNumber: 74, element: 'Tungsten', value: 19.25, unit: 'g/cm³', rank: 5 },
      { atomicNumber: 1, element: 'Hydrogen', value: 0.00008, unit: 'g/cm³', rank: 118 },
    ],
  },
  meltingPoint: {
    key: 'meltingPoint',
    label: 'Melting Point (°C)',
    unit: '°C',
    data: [
      { atomicNumber: 74, element: 'Tungsten', value: 3422, unit: '°C', rank: 1 },
      { atomicNumber: 6, element: 'Carbon', value: 3550, unit: '°C', rank: 2 },
      { atomicNumber: 29, element: 'Copper', value: 1085, unit: '°C', rank: 3 },
      { atomicNumber: 26, element: 'Iron', value: 1538, unit: '°C', rank: 4 },
      { atomicNumber: 1, element: 'Hydrogen', value: -259.14, unit: '°C', rank: 117 },
      { atomicNumber: 2, element: 'Helium', value: -272.2, unit: '°C', rank: 118 },
    ],
  },
  boilingPoint: {
    key: 'boilingPoint',
    label: 'Boiling Point (°C)',
    unit: '°C',
    data: [
      { atomicNumber: 74, element: 'Tungsten', value: 5555, unit: '°C', rank: 1 },
      { atomicNumber: 6, element: 'Carbon', value: 4827, unit: '°C', rank: 2 },
      { atomicNumber: 29, element: 'Copper', value: 2562, unit: '°C', rank: 3 },
      { atomicNumber: 2, element: 'Helium', value: -268.93, unit: '°C', rank: 117 },
      { atomicNumber: 1, element: 'Hydrogen', value: -252.87, unit: '°C', rank: 118 },
    ],
  },
  electrical: {
    key: 'electrical',
    label: 'Electrical Conductivity (S/cm)',
    unit: 'S/cm',
    data: [
      { atomicNumber: 29, element: 'Copper', value: 5.96e7, unit: 'S/cm', rank: 1 },
      { atomicNumber: 47, element: 'Silver', value: 6.3e7, unit: 'S/cm', rank: 2 },
      { atomicNumber: 79, element: 'Gold', value: 4.1e7, unit: 'S/cm', rank: 3 },
      { atomicNumber: 26, element: 'Iron', value: 1e7, unit: 'S/cm', rank: 4 },
      { atomicNumber: 14, element: 'Silicon', value: 1e-3, unit: 'S/cm', rank: 5 },
    ],
  },
  thermal: {
    key: 'thermal',
    label: 'Thermal Conductivity (W/m·K)',
    unit: 'W/m·K',
    data: [
      { atomicNumber: 29, element: 'Copper', value: 385, unit: 'W/m·K', rank: 1 },
      { atomicNumber: 47, element: 'Silver', value: 429, unit: 'W/m·K', rank: 2 },
      { atomicNumber: 79, element: 'Gold', value: 317, unit: 'W/m·K', rank: 3 },
      { atomicNumber: 26, element: 'Iron', value: 80.4, unit: 'W/m·K', rank: 4 },
      { atomicNumber: 1, element: 'Hydrogen', value: 0.1815, unit: 'W/m·K', rank: 118 },
    ],
  },
  reactive: {
    key: 'reactive',
    label: 'Reactivity (Electronegativity)',
    unit: 'Pauling scale',
    data: [
      { atomicNumber: 9, element: 'Fluorine', value: 3.98, unit: 'Pauling', rank: 1 },
      { atomicNumber: 8, element: 'Oxygen', value: 3.44, unit: 'Pauling', rank: 2 },
      { atomicNumber: 7, element: 'Nitrogen', value: 3.04, unit: 'Pauling', rank: 3 },
      { atomicNumber: 1, element: 'Hydrogen', value: 2.1, unit: 'Pauling', rank: 4 },
      { atomicNumber: 11, element: 'Sodium', value: 0.93, unit: 'Pauling', rank: 117 },
      { atomicNumber: 19, element: 'Potassium', value: 0.82, unit: 'Pauling', rank: 118 },
    ],
  },
  rarest: {
    key: 'rarest',
    label: 'Crustal Abundance (ppm)',
    unit: 'ppm',
    data: [
      { atomicNumber: 8, element: 'Oxygen', value: 460000, unit: 'ppm', rank: 1 },
      { atomicNumber: 14, element: 'Silicon', value: 280000, unit: 'ppm', rank: 2 },
      { atomicNumber: 13, element: 'Aluminum', value: 82000, unit: 'ppm', rank: 3 },
      { atomicNumber: 26, element: 'Iron', value: 50000, unit: 'ppm', rank: 4 },
      { atomicNumber: 61, element: 'Promethium', value: 0, unit: 'ppm', rank: 118 },
      { atomicNumber: 43, element: 'Technetium', value: 0, unit: 'ppm', rank: 117 },
    ],
  },
};
