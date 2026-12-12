/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ElementRecord, ElementCategory, ElementBlock, SubshellEntry, IsotopeRecord } from '../types/element';

// periodic-table package (no TS types, cast via any)
// eslint-disable-next-line @typescript-eslint/no-require-imports
const periodicTable = require('periodic-table') as {
  all: () => any[];
  elements: Record<string, any>;
};

// ─── Grid position lookup by atomic number ───────────────────────────────────
// [period (1-7), group (1-18 or null for f-block), gridRow (1-9), gridCol (1-15/18)]
// period 8 = lanthanide display row, period 9 = actinide display row
const POS: Record<number, [number, number | null, number, number]> = {
  1:[1,1,1,1],   2:[1,18,1,18],
  3:[2,1,2,1],   4:[2,2,2,2],   5:[2,13,2,13], 6:[2,14,2,14],
  7:[2,15,2,15], 8:[2,16,2,16], 9:[2,17,2,17], 10:[2,18,2,18],
  11:[3,1,3,1],  12:[3,2,3,2],  13:[3,13,3,13], 14:[3,14,3,14],
  15:[3,15,3,15],16:[3,16,3,16],17:[3,17,3,17], 18:[3,18,3,18],
  19:[4,1,4,1],  20:[4,2,4,2],  21:[4,3,4,3],  22:[4,4,4,4],
  23:[4,5,4,5],  24:[4,6,4,6],  25:[4,7,4,7],  26:[4,8,4,8],
  27:[4,9,4,9],  28:[4,10,4,10],29:[4,11,4,11],30:[4,12,4,12],
  31:[4,13,4,13],32:[4,14,4,14],33:[4,15,4,15],34:[4,16,4,16],
  35:[4,17,4,17],36:[4,18,4,18],
  37:[5,1,5,1],  38:[5,2,5,2],  39:[5,3,5,3],  40:[5,4,5,4],
  41:[5,5,5,5],  42:[5,6,5,6],  43:[5,7,5,7],  44:[5,8,5,8],
  45:[5,9,5,9],  46:[5,10,5,10],47:[5,11,5,11],48:[5,12,5,12],
  49:[5,13,5,13],50:[5,14,5,14],51:[5,15,5,15],52:[5,16,5,16],
  53:[5,17,5,17],54:[5,18,5,18],
  55:[6,1,6,1],  56:[6,2,6,2],
  57:[6,null,8,1], 58:[6,null,8,2], 59:[6,null,8,3], 60:[6,null,8,4],
  61:[6,null,8,5], 62:[6,null,8,6], 63:[6,null,8,7], 64:[6,null,8,8],
  65:[6,null,8,9], 66:[6,null,8,10],67:[6,null,8,11],68:[6,null,8,12],
  69:[6,null,8,13],70:[6,null,8,14],71:[6,null,8,15],
  72:[6,4,6,4],  73:[6,5,6,5],  74:[6,6,6,6],  75:[6,7,6,7],
  76:[6,8,6,8],  77:[6,9,6,9],  78:[6,10,6,10],79:[6,11,6,11],
  80:[6,12,6,12],81:[6,13,6,13],82:[6,14,6,14],83:[6,15,6,15],
  84:[6,16,6,16],85:[6,17,6,17],86:[6,18,6,18],
  87:[7,1,7,1],  88:[7,2,7,2],
  89:[7,null,9,1], 90:[7,null,9,2], 91:[7,null,9,3], 92:[7,null,9,4],
  93:[7,null,9,5], 94:[7,null,9,6], 95:[7,null,9,7], 96:[7,null,9,8],
  97:[7,null,9,9], 98:[7,null,9,10],99:[7,null,9,11],100:[7,null,9,12],
  101:[7,null,9,13],102:[7,null,9,14],103:[7,null,9,15],
  104:[7,4,7,4], 105:[7,5,7,5], 106:[7,6,7,6], 107:[7,7,7,7],
  108:[7,8,7,8], 109:[7,9,7,9], 110:[7,10,7,10],111:[7,11,7,11],
  112:[7,12,7,12],113:[7,13,7,13],114:[7,14,7,14],115:[7,15,7,15],
  116:[7,16,7,16],117:[7,17,7,17],118:[7,18,7,18],
};

// ─── Block derived from position ──────────────────────────────────────────────
function deriveBlock(z: number): ElementBlock {
  if ((z >= 57 && z <= 71) || (z >= 89 && z <= 103)) return 'f';
  const [, group] = POS[z] ?? [1, 1, 1, 1];
  if (group === null) return 'f';
  if (group === 1 || group === 2) return 's';
  if (z === 2) return 's'; // He is s-block
  if (group >= 13 && group <= 18) return 'p';
  if (group >= 3 && group <= 12) return 'd';
  return 's';
}

// ─── Category normalization ───────────────────────────────────────────────────
function normalizeCategory(gb: string): ElementCategory {
  const s = (gb ?? '').toLowerCase().trim();
  if (s.includes('alkali metal') && !s.includes('alkaline')) return 'alkali-metal';
  if (s.includes('alkaline')) return 'alkaline-earth-metal';
  if (s.includes('transition metal')) return 'transition-metal';
  if (s.includes('post-transition') || s.includes('poor metal')) return 'post-transition-metal';
  if (s.includes('metalloid') || s.includes('semi')) return 'metalloid';
  if (s.includes('nonmetal') || s.includes('non-metal') || s.includes('reactive')) return 'reactive-nonmetal';
  if (s.includes('noble')) return 'noble-gas';
  if (s.includes('lanthanide') || s.includes('rare earth')) return 'lanthanide';
  if (s.includes('actinide')) return 'actinide';
  return 'unknown';
}

// ─── Atomic mass parsing ──────────────────────────────────────────────────────
function parseAtomicMass(raw: any): number {
  if (typeof raw === 'number') return raw;
  if (Array.isArray(raw)) return raw[0] ?? 0;
  if (typeof raw === 'string') {
    const m = raw.match(/[\d.]+/);
    return m ? parseFloat(m[0]) : 0;
  }
  return 0;
}

// ─── Null normalizer ──────────────────────────────────────────────────────────
function nn(v: any): number | null {
  if (v === '' || v == null || v === 'no data') return null;
  const n = typeof v === 'number' ? v : parseFloat(String(v));
  return isNaN(n) ? null : n;
}

// ─── Oxidation states parser ──────────────────────────────────────────────────
function parseOxStates(raw: any): number[] {
  if (!raw || raw === '') return [];
  return String(raw)
    .split(',')
    .map((s) => parseInt(s.trim()))
    .filter((n) => !isNaN(n));
}

// ─── Electron config parser ───────────────────────────────────────────────────
const NOBLE_CONFIGS: Record<string, SubshellEntry[]> = {
  He: [{sublevel:'1s', electrons:2}],
  Ne: [{sublevel:'1s',electrons:2},{sublevel:'2s',electrons:2},{sublevel:'2p',electrons:6}],
  Ar: [{sublevel:'1s',electrons:2},{sublevel:'2s',electrons:2},{sublevel:'2p',electrons:6},{sublevel:'3s',electrons:2},{sublevel:'3p',electrons:6}],
  Kr: [{sublevel:'1s',electrons:2},{sublevel:'2s',electrons:2},{sublevel:'2p',electrons:6},{sublevel:'3s',electrons:2},{sublevel:'3p',electrons:6},{sublevel:'3d',electrons:10},{sublevel:'4s',electrons:2},{sublevel:'4p',electrons:6}],
  Xe: [{sublevel:'1s',electrons:2},{sublevel:'2s',electrons:2},{sublevel:'2p',electrons:6},{sublevel:'3s',electrons:2},{sublevel:'3p',electrons:6},{sublevel:'3d',electrons:10},{sublevel:'4s',electrons:2},{sublevel:'4p',electrons:6},{sublevel:'4d',electrons:10},{sublevel:'5s',electrons:2},{sublevel:'5p',electrons:6}],
  Rn: [{sublevel:'1s',electrons:2},{sublevel:'2s',electrons:2},{sublevel:'2p',electrons:6},{sublevel:'3s',electrons:2},{sublevel:'3p',electrons:6},{sublevel:'3d',electrons:10},{sublevel:'4s',electrons:2},{sublevel:'4p',electrons:6},{sublevel:'4d',electrons:10},{sublevel:'4f',electrons:14},{sublevel:'5s',electrons:2},{sublevel:'5p',electrons:6},{sublevel:'5d',electrons:10},{sublevel:'6s',electrons:2},{sublevel:'6p',electrons:6}],
};

function expandConfig(raw: string): SubshellEntry[] {
  const result: SubshellEntry[] = [];
  const nobleMatch = raw.match(/^\[(\w+)\]\s*/);
  if (nobleMatch) {
    const nobleShell = NOBLE_CONFIGS[nobleMatch[1]] ?? [];
    result.push(...nobleShell);
    raw = raw.slice(nobleMatch[0].length);
  }
  const pattern = /(\d+[spdf]\d+)/g;
  let m;
  while ((m = pattern.exec(raw)) !== null) {
    const sub = m[1];
    const electrons = parseInt(sub.match(/\d+$/)![0]);
    const sublevel = sub.replace(/\d+$/, '');
    result.push({ sublevel, electrons });
  }
  return result;
}

function getValenceElectrons(z: number, subshells: SubshellEntry[]): number {
  if (!subshells.length) return 0;
  const block = deriveBlock(z);
  if (block === 's') {
    const last = subshells.filter(s => s.sublevel.endsWith('s')).at(-1);
    return last?.electrons ?? 0;
  }
  if (block === 'p') {
    const s = subshells.filter(e => e.sublevel.endsWith('s')).at(-1)?.electrons ?? 0;
    const p = subshells.filter(e => e.sublevel.endsWith('p')).at(-1)?.electrons ?? 0;
    return s + p;
  }
  if (block === 'd') {
    const s = subshells.filter(e => e.sublevel.endsWith('s')).at(-1)?.electrons ?? 0;
    const d = subshells.filter(e => e.sublevel.endsWith('d')).at(-1)?.electrons ?? 0;
    return s + d;
  }
  return subshells.at(-1)?.electrons ?? 0;
}

// ─── Supplementary data ───────────────────────────────────────────────────────
const USES: Partial<Record<number, string>> = {
  1: 'Rocket fuel, hydrogen fuel cells, weather balloons, refining petroleum.',
  2: 'Cryogenics, MRI cooling, lifting gas in balloons.',
  3: 'Lithium-ion batteries, psychiatric medication, lubricating greases.',
  4: 'Aerospace alloys, X-ray windows, nuclear reactor reflectors.',
  5: 'Borosilicate glass, insulation fiberglass, semiconductors.',
  6: 'Steel and cast iron, diamond tools, graphite electrodes, carbon fiber.',
  7: 'Fertilizers (via Haber process), explosives, industrial inert gas.',
  8: 'Steel production, medical breathing gas, water treatment.',
  9: 'Toothpaste fluoride, Teflon (PTFE), refrigerant blends.',
  10: 'Neon signs, lasers, cryogenics.',
  11: 'Street lights (sodium vapor), table salt (NaCl), soaps.',
  12: 'Lightweight structural alloys, Grignard reagents, antacids.',
  13: 'Aerospace/automotive structural alloys, foil, electrical transmission.',
  14: 'Semiconductors (chips, solar cells), glass, silicone sealants.',
  15: 'Fertilizers (phosphate), detergents, matches, DNA backbone.',
  16: 'Sulfuric acid production, rubber vulcanization, fertilizers.',
  17: 'Water disinfection, PVC plastic, pharmaceuticals.',
  18: 'Welding shield gas, plasma TVs, filling incandescent bulbs.',
  19: 'Fertilizers, gunpowder (KNO₃), electrolyte supplements.',
  20: 'Cement (CaO), bone/teeth mineral (Ca₃(PO₄)₂), food supplement.',
  22: 'Titanium alloys for aircraft and medical implants; white pigment (TiO₂).',
  24: 'Stainless steel, chrome plating, tanning leather.',
  25: 'Steel alloying, dry-cell batteries (MnO₂), purple glass.',
  26: 'Steel and cast iron, hemoglobin (blood), magnets.',
  27: 'Superalloys for turbine blades, permanent magnets, blue pigment.',
  28: 'Stainless steel alloying, rechargeable batteries (NiMH), coins.',
  29: 'Electrical wiring, coins, plumbing, printed circuits.',
  30: 'Galvanizing steel, brass alloys, sunscreen (ZnO).',
  31: 'GaAs semiconductors, LED lights, smartphones.',
  32: 'Semiconductors, fiber optics, infrared optics.',
  33: 'Semiconductor dopant, wood preservative (historical), pharmaceuticals.',
  34: 'Photovoltaics (CdTe, CIGS), glass decolorizing, animal nutrition.',
  35: 'Flame retardants, photography (historical), pharmaceuticals.',
  36: 'Lighting, lasers, MRI agents.',
  37: 'Atomic clocks, photoelectric cells, research.',
  38: 'Red fireworks (SrNO₃), glow-in-the-dark paint (Sr aluminate).',
  39: 'Superconductive alloys, phosphors, lasers.',
  40: 'Nuclear reactor cladding, zirconia ceramics, gemstones.',
  41: 'Stainless steel pipelines, jet/rocket engines.',
  42: 'High-strength steel, lubricants (MoS₂), catalysts.',
  43: 'Medical imaging (technetium-99m) — entirely artificial.',
  44: 'Electrical contacts, catalysts, wear-resistant alloys.',
  45: 'Catalytic converters, electrical contacts.',
  46: 'Catalytic converters, dental alloys, hydrogen fuel cells.',
  47: 'Photography (AgBr), electrical contacts, jewelry, antibacterials.',
  48: 'Nickel-cadmium batteries, pigments, PVC stabilizers.',
  49: 'LCD screens (ITO), low-melting alloys, semiconductor.',
  50: 'Tin plating (cans), solder (Sn-Pb), bronze alloys.',
  51: 'Flame retardants, semiconductor alloys.',
  52: 'Thermoelectric devices, optical storage (CD-RW/DVD), alloys.',
  53: 'Thyroid medicine (iodized salt), medical imaging (I-131), disinfectants.',
  54: 'Xenon arc lamps, anesthetic, medical imaging, ion thrusters.',
  55: 'Atomic clocks (most accurate timekeepers).',
  56: 'BaTiO₃ capacitors, barium meals (X-ray contrast).',
  57: 'Camera lenses, optical fibers, La-doped NiMH batteries.',
  58: 'Mischmetal (cigarette lighter flints), UV glass filters.',
  59: 'Magnets for wind turbines and EV motors; green glass.',
  60: 'Powerful permanent magnets (Nd₂Fe₁₄B), lasers, EV motors.',
  63: 'Phosphor in color TVs and fluorescent lamps.',
  64: 'MRI contrast agents (gadolinium chelates), shielding.',
  66: 'Data storage, permanent magnets, neutron absorbers.',
  67: 'High-field magnets, lasers.',
  68: 'Fiber-optic amplifiers (Er-doped), infrared lasers.',
  70: 'Portable X-ray sources, doping lasers.',
  79: 'Jewelry, electronics (gold contacts), monetary reserve.',
  80: 'Fluorescent lighting, dental amalgams, gold mining (historical).',
  81: 'Formerly rat poison; detector for solar neutrinos.',
  82: 'Lead-acid batteries, radiation shielding, old plumbing.',
  83: 'Bismuth subsalicylate (Pepto-Bismol), lead-free solder.',
  86: 'Radiation therapy seed implants (historical).',
  88: 'Radium dial paint (historical); cancer therapy (historical).',
  92: 'Nuclear power reactor fuel; dense armor-piercing projectiles.',
  94: 'Nuclear weapons and reactor fuel; RTG power sources.',
  95: 'Smoke detectors (Am-241 ionization type).',
};

const ETYMOLOGY: Partial<Record<number, string>> = {
  1: 'From Greek hydro (water) + genes (forming) — "water-former".',
  2: 'From Greek helios (sun) — discovered in solar spectrum before on Earth.',
  3: 'From Greek lithos (stone).',
  4: 'From Greek beryllos — the gemstone beryl.',
  5: 'From Arabic buraq and Persian burah — borax mineral.',
  6: 'From Latin carbo (coal/charcoal).',
  7: 'From Greek niton (niter) + genes — "niter-forming" (found in saltpeter).',
  8: 'From Greek oxys (sharp/acid) + genes — mistakenly thought to form all acids.',
  9: 'From Greek fluorite, related to fluere (to flow).',
  10: 'From Greek neos (new).',
  11: 'From Latin natrium, from Arabic natrun (natron, natural soda).',
  12: 'Named after Magnesia, a region in Greece.',
  13: 'Named after the mineral alum (alumen in Latin).',
  14: 'From Latin silex (flint rock).',
  15: 'From Greek phosphoros (light-bearing) — it glows in air.',
  16: 'From Sanskrit sulvari, Latin sulphur (pale yellow).',
  17: 'From Greek chloros (yellow-green).',
  18: 'From Greek argos (lazy/inactive).',
  19: 'From Arabic al qali (plant ash). Symbol K from Latin kalium.',
  20: 'From the mineral calcite; Latin calcis (lime).',
  21: 'From Latin Scandinavia.',
  22: 'From the Titans of Greek mythology (strength).',
  26: 'Latin ferrum (iron). Symbol Fe.',
  27: 'From German Kobold (goblin) — miners blamed impure ores on goblins.',
  28: 'From German Kupfernickel ("devil\'s copper" — looked like copper but had no Cu).',
  29: 'Latin cuprum, from the island of Cyprus. Symbol Cu.',
  30: 'Origin uncertain; possibly from German Zinken (prongs).',
  33: 'From Greek arsenikon (masculine/potent).',
  47: 'From Latin argentum (silver). Symbol Ag.',
  50: 'Latin stannum (alloy of silver and lead). Symbol Sn.',
  51: 'From Greek anti (against) + monos (alone) — always found with other metals.',
  53: 'From French iode (violet-colored).',
  55: 'From Latin caesius (sky-blue) — blue spectral lines.',
  56: 'From Greek barys (heavy) — high density barium compounds.',
  57: 'From Greek lanthanein (to lurk/hide) — hard to separate.',
  58: 'From asteroid Ceres.',
  59: 'From Greek prasinos didymos (green twin) — split from didymium.',
  60: 'From Greek neos didymos (new twin).',
  62: 'Named after Vasili Samarsky-Bykhovets, Russian mining engineer.',
  63: 'Named after Europe.',
  64: 'Named after Johan Gadolin, Finnish chemist.',
  65: 'Named after Ytterby village in Sweden.',
  66: 'From Greek Dysprositos (hard to get at).',
  67: 'Named after Stockholm (Holmia in Latin).',
  68: 'Named after Erbia, a Swedish town.',
  69: 'Named after Thule, ancient name for Scandinavia.',
  70: 'Named after Ytterby village.',
  71: 'From Lutetia, Latin name for Paris.',
  72: 'From Hafnia, Latin name for Copenhagen.',
  74: 'From Swedish tung sten (heavy stone). Symbol W from Wolfram.',
  75: 'From Greek rhenis (Rhine river).',
  76: 'From Latin Osmium — from Greek osme (smell, the oxide has pungent odor).',
  77: 'From the goddess Iris (rainbow) — many colored salts.',
  78: 'From Spanish platina ("little silver").',
  79: 'Latin aurum (shining dawn). Symbol Au.',
  80: 'From Greek hydrargyros (water-silver). Symbol Hg (hydrargyrum).',
  81: 'From Greek thallos (green shoot) — bright green spectral line.',
  82: 'Latin plumbum (lead). Symbol Pb.',
  83: 'From German wismut (white mass).',
  86: 'From Latin radium emanation (radioactive decay product of radium).',
  88: 'From Latin radius (ray) — highly radioactive.',
  92: 'Named after planet Uranus.',
  93: 'Named after planet Neptune.',
  94: 'Named after planet Pluto.',
  95: 'Named after the Americas.',
  96: 'Named after Marie and Pierre Curie.',
};

const ISOTOPES: Partial<Record<number, IsotopeRecord[]>> = {
  1:[{mass:1, abundance:0.99985, halfLife:'stable'},{mass:2, abundance:0.00015, halfLife:'stable'},{mass:3, halfLife:'12.3 y', decayMode:'β−'}],
  2:[{mass:4, abundance:0.99999, halfLife:'stable'},{mass:3, abundance:0.000001, halfLife:'stable'}],
  6:[{mass:12, abundance:0.9893, halfLife:'stable'},{mass:13, abundance:0.0107, halfLife:'stable'},{mass:14, halfLife:'5730 y', decayMode:'β−'}],
  7:[{mass:14, abundance:0.9963, halfLife:'stable'},{mass:15, abundance:0.0037, halfLife:'stable'}],
  8:[{mass:16, abundance:0.9976, halfLife:'stable'},{mass:17, abundance:0.00038, halfLife:'stable'},{mass:18, abundance:0.002, halfLife:'stable'}],
  17:[{mass:35, abundance:0.7577, halfLife:'stable'},{mass:37, abundance:0.2423, halfLife:'stable'}],
  19:[{mass:39, abundance:0.9326, halfLife:'stable'},{mass:40, halfLife:'1.25 Gy', decayMode:'β−/EC'},{mass:41, abundance:0.0673, halfLife:'stable'}],
  26:[{mass:54, abundance:0.0585, halfLife:'stable'},{mass:56, abundance:0.9175, halfLife:'stable'},{mass:57, abundance:0.0212, halfLife:'stable'},{mass:58, abundance:0.0028, halfLife:'stable'}],
  29:[{mass:63, abundance:0.6917, halfLife:'stable'},{mass:65, abundance:0.3083, halfLife:'stable'}],
  38:[{mass:88, abundance:0.8258, halfLife:'stable'},{mass:90, halfLife:'28.8 y', decayMode:'β−'}],
  43:[{mass:97, halfLife:'2.6 My', decayMode:'β−'},{mass:99, halfLife:'211 ky', decayMode:'β−'}],
  61:[{mass:145, halfLife:'17.7 y', decayMode:'EC/α'},{mass:147, halfLife:'2.62 y', decayMode:'β−'}],
  84:[{mass:209, halfLife:'102 y', decayMode:'α'},{mass:210, halfLife:'138 d', decayMode:'α'}],
  86:[{mass:222, halfLife:'3.82 d', decayMode:'α'}],
  88:[{mass:226, halfLife:'1600 y', decayMode:'α'},{mass:228, halfLife:'5.75 y', decayMode:'β−'}],
  92:[{mass:234, abundance:0.000054, halfLife:'245 ky', decayMode:'α'},{mass:235, abundance:0.0072, halfLife:'703.8 My', decayMode:'α'},{mass:238, abundance:0.9927, halfLife:'4.47 Gy', decayMode:'α'}],
  94:[{mass:239, halfLife:'24.1 ky', decayMode:'α'},{mass:241, halfLife:'14.3 y', decayMode:'β−/α'}],
  95:[{mass:241, halfLife:'432 y', decayMode:'α'}],
};

// ─── Build ElementRecord array ────────────────────────────────────────────────
const rawElements: any[] = periodicTable.all();

function normalize(raw: any): ElementRecord {
  const z = raw.atomicNumber as number;
  const [period, group, gridRow, gridCol] = POS[z] ?? [1, 1, 1, 1];
  const subshells = expandConfig(raw.electronicConfiguration ?? '');
  const valenceElectrons = getValenceElectrons(z, subshells);

  return {
    atomicNumber: z,
    symbol: raw.symbol,
    name: raw.name,
    atomicMass: parseAtomicMass(raw.atomicMass),
    cpkHexColor: raw.cpkHexColor ?? '',

    category: normalizeCategory(raw.groupBlock ?? ''),
    block: deriveBlock(z),
    period,
    group,
    gridRow,
    gridCol,

    meltingPoint: nn(raw.meltingPoint),
    boilingPoint: nn(raw.boilingPoint),
    density: nn(raw.density),
    standardState: raw.standardState || null,

    electronegativity: nn(raw.electronegativity),
    atomicRadius: nn(raw.atomicRadius),
    vanDelWaalsRadius: nn(raw.vanDelWaalsRadius),
    ionizationEnergy: nn(raw.ionizationEnergy),
    electronAffinity: nn(raw.electronAffinity),
    oxidationStates: parseOxStates(raw.oxidationStates),
    bondingType: raw.bondingType || null,

    electronicConfiguration: raw.electronicConfiguration ?? '',
    subshells,
    valenceElectrons,

    yearDiscovered: raw.yearDiscovered ?? null,
    discoveredBy: null,
    namedBy: null,
    uses: USES[z] ?? 'Used in research and industrial applications.',
    etymology: ETYMOLOGY[z] ?? 'Named and discovered in modern chemistry.',

    isotopes: ISOTOPES[z] ?? [],
  };
}

export const elements: ElementRecord[] = rawElements.map(normalize);

// ─── Helper: element by atomic number ────────────────────────────────────────
export function elementByZ(z: number): ElementRecord | undefined {
  return elements.find((e) => e.atomicNumber === z);
}

// ─── Helper: phase at temperature T (Kelvin) ─────────────────────────────────
export function phaseAtTemp(el: ElementRecord, T: number): 'solid' | 'liquid' | 'gas' | 'unknown' {
  const { meltingPoint: mp, boilingPoint: bp } = el;
  if (mp === null && bp === null) return 'unknown';
  if (bp !== null && T >= bp) return 'gas';
  if (mp !== null && T >= mp) return 'liquid';
  if (mp !== null && T < mp) return 'solid';
  if (mp === null && bp !== null && T < bp) return 'solid';
  return 'unknown';
}

// ─── Helper: heatmap value normalizer ────────────────────────────────────────
export function heatmapRange(key: keyof ElementRecord): { min: number; max: number } {
  const vals = elements
    .map((e) => {
      const v = e[key];
      return typeof v === 'number' ? v : null;
    })
    .filter((v): v is number => v !== null);
  return { min: Math.min(...vals), max: Math.max(...vals) };
}

export function heatmapNormalized(el: ElementRecord, key: keyof ElementRecord, min: number, max: number): number | null {
  const v = el[key];
  if (typeof v !== 'number') return null;
  if (max === min) return 0.5;
  return (v - min) / (max - min);
}

// ─── Helper: temperature conversion ──────────────────────────────────────────
export function toKelvin(value: number, unit: 'K' | 'C' | 'F'): number {
  if (unit === 'K') return value;
  if (unit === 'C') return value + 273.15;
  return (value - 32) * 5 / 9 + 273.15;
}

export function fromKelvin(kelvin: number, unit: 'K' | 'C' | 'F'): number {
  if (unit === 'K') return kelvin;
  if (unit === 'C') return kelvin - 273.15;
  return (kelvin - 273.15) * 9 / 5 + 32;
}






