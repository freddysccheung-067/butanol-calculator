export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'reactive-nonmetal'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown';

export type ElementBlock = 's' | 'p' | 'd' | 'f';

export type ElementPhase = 'solid' | 'liquid' | 'gas' | 'unknown';

export type TempUnit = 'K' | 'C' | 'F';

export interface SubshellEntry {
  sublevel: string; // e.g. "1s", "2p"
  electrons: number;
}

export interface IsotopeRecord {
  mass: number;
  abundance?: number;      // natural abundance 0-1, undefined = unstable
  halfLife?: string;       // e.g. "12.3 y", "stable"
  decayMode?: string;      // e.g. "β−", "α", "EC"
}

export interface ElementRecord {
  // Identity
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number;         // in g/mol, parsed float
  cpkHexColor: string;

  // Classification
  category: ElementCategory;
  block: ElementBlock;
  period: number;             // 1–7 (real chemical period)
  group: number | null;       // 1–18 for main-group, null for f-block
  gridRow: number;            // 1–9 (8 = lanthanide row, 9 = actinide row)
  gridCol: number;            // 1–18 (1–15 for f-block rows)

  // Physical properties (null = unknown/not applicable)
  meltingPoint: number | null;   // K
  boilingPoint: number | null;   // K
  density: number | null;        // g/cm³
  standardState: string | null;  // "gas" | "liquid" | "solid" | null

  // Chemical properties
  electronegativity: number | null;  // Pauling
  atomicRadius: number | null;       // pm
  vanDelWaalsRadius: number | null;  // pm
  ionizationEnergy: number | null;   // kJ/mol (first IE)
  electronAffinity: number | null;   // kJ/mol
  oxidationStates: number[];
  bondingType: string | null;

  // Electron structure
  electronicConfiguration: string;  // e.g. "[Ar] 3d6 4s2"
  subshells: SubshellEntry[];       // expanded config (no noble-gas shorthand)
  valenceElectrons: number;

  // Discovery / context
  yearDiscovered: number | string | null;
  discoveredBy: string | null;
  namedBy: string | null;
  uses: string;
  etymology: string;

  // Isotopes (selected key isotopes)
  isotopes: IsotopeRecord[];

  // Extended encyclopedic data
  discoveryYear: string | null;
  discoveryContext: string;
  termSymbol: string | null;
  crystalStructure: string | null;
  magneticOrdering: string | null;
  quantumNotes: string;
  notableCompounds: string[];
  biologicalRole: string;
  abundanceCrust: string | null;
  abundanceCosmic: string | null;

  // Dossier extension fields (Phase 1)
  discoveryStory?: string;
  abundanceGeology?: string;
  productionProcess?: string;
  toxicityInfo?: string;
  commodityPrice?: number | null;
  priceCurrency?: string;
  priceYear?: number;
  supplyRisk?: 'low' | 'medium' | 'high' | 'critical' | 'unknown';
  superlatives?: ElementSuperlative[];
  historicalAnomalies?: string[];
}

export interface ElementSuperlative {
  category: string;
  rank: number;
  description: string;
  year?: number;
}

export interface HeatmapMetric {
  key: keyof ElementRecord;
  label: string;
  unit: string;
  colorFrom: string;
  colorTo: string;
}

export const HEATMAP_METRICS: HeatmapMetric[] = [
  { key: 'electronegativity',  label: 'Electronegativity',   unit: 'Pauling', colorFrom: '#1e3a5f', colorTo: '#fbbf24' },
  { key: 'atomicRadius',       label: 'Atomic Radius',       unit: 'pm',      colorFrom: '#1e3a5f', colorTo: '#34d399' },
  { key: 'ionizationEnergy',   label: 'Ionization Energy',   unit: 'kJ/mol',  colorFrom: '#1e3a5f', colorTo: '#f87171' },
  { key: 'density',            label: 'Density',             unit: 'g/cm³',   colorFrom: '#1e3a5f', colorTo: '#a78bfa' },
  { key: 'meltingPoint',       label: 'Melting Point',       unit: 'K',       colorFrom: '#1e3a5f', colorTo: '#fb923c' },
  { key: 'boilingPoint',       label: 'Boiling Point',       unit: 'K',       colorFrom: '#1e3a5f', colorTo: '#e879f9' },
  { key: 'atomicMass',         label: 'Atomic Mass',         unit: 'g/mol',   colorFrom: '#1e3a5f', colorTo: '#67e8f9' },
  { key: 'yearDiscovered',     label: 'Discovery Year',      unit: '',        colorFrom: '#1e3a5f', colorTo: '#86efac' },
];
