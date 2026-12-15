/* eslint-disable @typescript-eslint/no-explicit-any */
import type { ElementRecord, ElementCategory, ElementBlock, SubshellEntry, IsotopeRecord } from '../types/element';

// Import the raw JSON directly (ESM-safe, no require())
import rawData from '../../node_modules/periodic-table/data.json';
const rawElements: any[] = rawData as any[];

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

// ─── Encyclopedic supplementary data ─────────────────────────────────────────

const DISCOVERY_CONTEXT: Partial<Record<number, string>> = {
  1: 'Hydrogen was identified as a distinct substance by Henry Cavendish in 1766, who called it "inflammable air." Antoine Lavoisier recognized it as an element and coined the name in 1783. Its role as the simplest atom made it central to Bohr\'s 1913 quantum model and to the discovery of nuclear fusion.',
  2: 'Helium was detected spectroscopically in the solar chromosphere by Janssen and Lockyer during the 1868 solar eclipse, decades before it was isolated on Earth. William Ramsay first isolated terrestrial helium from uraninite in 1895. Its superfluidity, discovered in 1937, was one of the first confirmed macroscopic quantum phenomena.',
  3: 'Arfvedson discovered lithium in 1817 as a new alkali in petalite ore. Its psychiatric applications (lithium carbonate for bipolar disorder) were pioneered by John Cade in 1949. Today it underpins rechargeable battery technology powering portable electronics and electric vehicles.',
  4: 'Beryllium was identified by Vauquelin in 1798 in beryl and emerald. It was not isolated in metallic form until 1828 by Wöhler and Bussy independently. Its exceptionally low neutron cross-section made it a crucial reflector material in early fission reactors.',
  5: 'Boron was first isolated impurely in 1808 by Gay-Lussac and Thénard, and independently by Davy. Pure crystalline boron proved very difficult to obtain until the 20th century. Boron-10 is used in neutron capture therapy for cancer treatment and in radiation shielding.',
  6: 'Carbon has been known since prehistory in forms of charcoal, soot, and diamonds. The 1985 discovery of buckminsterfullerene (C₆₀) by Kroto, Curl, and Smalley opened the era of carbon nanomaterials; graphene (Geim & Novoselov, 2004 Nobel) followed.',
  7: 'Nitrogen was identified by Daniel Rutherford in 1772 as "noxious air," with Scheele, Cavendish, and Priestley making parallel discoveries. The Haber-Bosch process (1909), fixing atmospheric nitrogen into ammonia, revolutionized agriculture and is credited with enabling roughly half the current human population to exist.',
  8: 'Oxygen was discovered independently by Scheele (1772) and Priestley (1774), but Lavoisier recognized its elemental nature, correctly linking it to combustion and dismantling phlogiston theory. Liquid oxygen is a critical oxidizer in rocket propulsion.',
  9: 'Fluorine resisted isolation for decades, seriously injuring and killing several chemists who attempted it. Henri Moissan finally succeeded by electrolysis in 1886, winning the 1906 Nobel Prize. Fluorine chemistry underlies Teflon, modern refrigerants, and many pharmaceuticals.',
  10: 'Neon was discovered by Ramsay and Travers in 1898 by fractional distillation of liquid air. The characteristic red-orange glow of neon discharge tubes, exploited commercially from 1910, made it synonymous with electric signage.',
  11: 'Sodium was first isolated by Humphry Davy in 1807 by electrolysis of molten caustic soda — the first metal isolated by electrolysis. Liquid sodium metal serves as a coolant in fast breeder reactors.',
  13: 'Before cheap electrolytic production (Hall-Héroult process, 1886), aluminium was more valuable than gold — the capstone of the Washington Monument was cast from it in 1884. Today it is the most widely used non-ferrous metal.',
  14: 'Silicon was isolated by Berzelius in 1824. The transistor revolution beginning in 1947 at Bell Labs transformed silicon from a minor curiosity into the foundation of modern computing.',
  26: 'Iron has been smelted since at least 3000 BCE. The transition from bronze to iron tools in the Iron Age (~1200 BCE) transformed civilizations globally. The Bessemer process (1856) enabled mass steel production, underpinning industrialization.',
  28: 'Nickel was isolated by Cronstedt in 1751 from an ore miners called "kupfernickel" (devil\'s copper). It is a critical component of NMC batteries and of superalloys used in jet engine turbine blades operating above 1000°C.',
  29: 'Copper is one of the first metals worked by humans, with copper artifacts dating to 9000 BCE. Its alloying with tin to form bronze defines the Bronze Age (~3300–1200 BCE).',
  33: 'Arsenic compounds have been used medicinally and as poisons since antiquity. Paul Ehrlich\'s salvarsan (arsphenamine, 1909) — an organoarsenic compound — was the first modern chemotherapy drug, used against syphilis.',
  47: 'Silver has been valued since at least 3000 BCE. The photosensitivity of silver halides led directly to the invention of photography by Daguerre and Fox Talbot in 1839.',
  50: 'Tin has been used since the Bronze Age. Organotin compounds are potent biocides used in antifouling paints. Tin-based superconductors were discovered in 1953.',
  53: 'Courtois accidentally discovered iodine in 1811 while making gunpowder from seaweed ash. Radioiodine-131 is used both to treat thyroid cancer and as a tracer in medical imaging.',
  55: 'Caesium was the first element discovered by spectroscopy (Bunsen and Kirchhoff, 1860). The caesium-133 hyperfine transition defines the SI second: one second = 9,192,631,770 radiation periods.',
  74: 'Tungsten was predicted from the oxide scheelite by the de Elhuyar brothers in 1783. Its melting point of 3422°C is the highest of all metals, making it indispensable for incandescent lamp filaments and fusion reactor components.',
  78: 'Platinum was used by pre-Columbian South American metallurgists. Its extraordinary catalytic activity drives the catalytic converter, which eliminates ~99% of harmful exhaust emissions. Platinum-based drugs (cisplatin) are front-line chemotherapies.',
  79: 'Gold has been prized across all human civilizations, with worked artifacts dating to 4000 BCE. The California Gold Rush (1848) and Witwatersrand discovery (1886) shaped modern economic history.',
  82: 'Lead has been smelted for over 8000 years. Roman civilization\'s extensive use of lead likely caused widespread chronic poisoning. The discovery of leaded gasoline\'s health hazards (Clair Patterson, 1965) sparked the environmental chemistry movement.',
  92: 'Uranium was discovered by Klaproth in 1789. Becquerel\'s 1896 discovery of its radioactivity launched nuclear physics. Hahn, Strassmann, Meitner, and Frisch\'s 1938–39 identification of nuclear fission led to the Manhattan Project.',
  94: 'Plutonium was first synthesized by Seaborg\'s team at Berkeley in 1940. The secrecy of the Manhattan Project delayed its announcement until 1946. Pu-238 generates electricity via radioactive decay in RTGs powering Voyager, Cassini, and Curiosity.',
};

const TERM_SYMBOLS: Partial<Record<number, string>> = {
  1:'²S₁/₂', 2:'¹S₀', 3:'²S₁/₂', 4:'¹S₀', 5:'²P₁/₂', 6:'³P₀', 7:'⁴S₃/₂',
  8:'³P₂', 9:'²P₃/₂', 10:'¹S₀', 11:'²S₁/₂', 12:'¹S₀', 13:'²P₁/₂', 14:'³P₀',
  15:'⁴S₃/₂', 16:'³P₂', 17:'²P₃/₂', 18:'¹S₀', 19:'²S₁/₂', 20:'¹S₀',
  26:'⁵D₄', 27:'⁴F₉/₂', 28:'³F₄', 29:'²S₁/₂', 30:'¹S₀', 36:'¹S₀',
  47:'²S₁/₂', 54:'¹S₀', 79:'²S₁/₂', 80:'¹S₀', 86:'¹S₀',
};

const CRYSTAL_STRUCTURES: Partial<Record<number, string>> = {
  1:'hexagonal (solid)', 2:'face-centered cubic', 3:'body-centered cubic', 4:'hexagonal close-packed',
  5:'rhombohedral', 6:'hexagonal (graphite) / cubic (diamond)', 7:'hexagonal (solid)',
  8:'cubic (solid)', 10:'face-centered cubic', 11:'body-centered cubic', 12:'hexagonal close-packed',
  13:'face-centered cubic', 14:'cubic diamond', 20:'face-centered cubic', 22:'hexagonal close-packed',
  24:'body-centered cubic', 26:'body-centered cubic', 27:'hexagonal close-packed',
  28:'face-centered cubic', 29:'face-centered cubic', 30:'hexagonal close-packed',
  47:'face-centered cubic', 50:'body-centered tetragonal (white tin)', 54:'face-centered cubic',
  74:'body-centered cubic', 78:'face-centered cubic', 79:'face-centered cubic', 82:'face-centered cubic',
};

const QUANTUM_NOTES: Partial<Record<number, string>> = {
  1: 'Hydrogen is the original test-bed of quantum mechanics: Bohr\'s 1913 model explained its spectral lines, and the 1926 Schrödinger equation gave exact solutions for its wave functions. ¹H nuclear spin-1/2 makes it the dominant signal in MRI and NMR spectroscopy. Hydrogen masers exploit the 21-cm hyperfine transition for the most stable passive frequency standards.',
  2: '⁴He becomes a superfluid below 2.17 K (the lambda point), exhibiting zero viscosity and quantized vortices — a macroscopic manifestation of Bose-Einstein statistics. ³He forms a distinct superfluid below 2.5 mK through Cooper pairing, analogous to BCS superconductivity. ⁴He dilution refrigerators cool quantum computing hardware to 10–20 mK.',
  3: '⁷Li Bose-Einstein condensates were among the first realized (1995, Rice University). ⁶Li Fermi gases are used to study the BEC-BCS crossover — a fundamental test of many-body quantum theory. Lithium niobate (LiNbO₃) is a critical electro-optic modulator for quantum photonic circuits.',
  4: 'Trapped ⁹Be⁺ was used in early ion-trap quantum logic gates at NIST. Its nuclear spin-3/2 enables quadrupole NMR. Its extremely low neutron absorption cross-section makes it an ideal neutron reflector in fission reactors.',
  5: 'Boron-10 has the highest neutron capture cross-section of any stable isotope, used in BNCT cancer therapy and neutron detectors. Hexagonal boron nitride (h-BN) is used as a substrate for graphene quantum devices. Boron vacancy centers in h-BN are emerging solid-state spin qubits operable at room temperature.',
  6: 'Diamond nitrogen-vacancy (NV) centers are room-temperature solid-state qubits (coherence times >1 ms) used in quantum sensing, quantum networks, and nanoscale magnetometry. Graphene\'s linear Dirac dispersion demonstrates Klein tunneling and anomalous quantum Hall effect. Carbon nanotubes host spin qubits with long coherence.',
  7: 'The ¹⁴N nuclear spin (I=1) adjacent to diamond NV centers provides an additional qubit register. ¹⁵N isotopic labeling is central to biomolecular NMR structure determination. Nitrogen in endofullerene N@C₆₀ has been proposed for molecular quantum gates.',
  14: 'Silicon is the dominant platform for semiconductor spin qubits. ²⁸Si, purified to remove the magnetic ²⁹Si (I=1/2), enables qubit coherence times exceeding 1 second. SiGe quantum wells provide tunable confinement. Si:P donors are the basis of the Kane quantum computer proposal.',
  15: 'Phosphorus donors in isotopically pure ²⁸Si have demonstrated coherence times exceeding 3 hours in bulk at cryogenic temperatures — among the longest for any solid-state qubit. ³¹P nuclear spin (I=1/2) makes phosphorus-doped silicon a leading qubit platform.',
  27: 'Co-based superalloys are used in dilution refrigerator hardware cooling superconducting qubits. Cobalt single-molecule magnets are studied as quantum information carriers. ⁵⁹Co NMR probes electronic structure in organometallic catalysts.',
  31: 'GaAs quantum dots were the first mature quantum dot qubit platform. GaAs/AlGaAs heterostructures host the fractional quantum Hall effect, home to non-Abelian anyons proposed as topological qubits. Nuclear spin noise from ⁶⁹Ga and ⁷¹Ga limits coherence, motivating the shift to silicon.',
  32: 'Germanium hole spin qubits in Ge/SiGe heterostructures are a leading scalable quantum computing platform, with strong spin-orbit coupling enabling all-electrical qubit control. Ge quantum wells show hole mobility exceeding 10⁷ cm²/Vs at low temperature.',
  41: 'Niobium is the material of choice for superconducting radiofrequency (SRF) cavities in particle accelerators and for Josephson junction-based superconducting qubits (transmons, fluxoniums). Its T_c of 9.2 K and mature thin-film processing make it the substrate for the majority of current superconducting qubit chips.',
  42: 'Molybdenum disulfide (MoS₂) is a 2D semiconductor with direct bandgap, valley polarization, and spin-valley locking — a platform for valleytronics and spin-photon interfaces.',
  47: 'Silver\'s highest room-temperature electrical conductivity makes it the material of record for microwave resonators in quantum sensing. Silver nanoparticles support plasmonic resonances used in SERS for single-molecule detection. Ag thin films are used in superconducting nanowire single-photon detectors (SNSPDs).',
  54: '¹²⁹Xe and ¹³¹Xe are hyperpolarized for hyperpolarized MRI — enabling lung imaging with dramatically enhanced signal. ¹²⁹Xe NMR chemical shift is exquisitely sensitive to chemical environment. Xenon ion thrusters power deep-space spacecraft propulsion.',
  55: 'Cs-133 hyperfine transition defines the SI second (9,192,631,770 Hz). Caesium fountain clocks achieve 1 part in 10¹⁶ accuracy. Cs Bose-Einstein condensates study Feshbach resonances. Cs atomic ensembles are the leading platform for quantum memories in photonic quantum networks.',
  57: 'La₂CuO₄ is the parent compound of the first cuprate high-temperature superconductors (Bednorz & Müller, 1986 Nobel). LaB₆ is a bright coherent electron source for electron microscopes probing quantum materials.',
  63: 'Eu³⁺ ions in crystals (Y₂SiO₅:Eu) are among the most coherent solid-state optical emitters for quantum memories, with optical coherence times up to 6 hours at cryogenic temperatures — a leading platform for rare-earth quantum memories in photonic networks.',
  64: 'Gadolinium has the largest magnetic moment of any stable element (7 unpaired f-electrons). Gd²TiO₂ spin-ice is studied for topological excitations. Gd single-molecule magnets are investigated for magnetic refrigeration and spin qubits.',
  66: 'Dy₂Ti₂O₇ spin-ice hosts emergent magnetic monopole excitations — a topologically non-trivial quantum state of matter. Dy is an essential additive in Nd₂Fe₁₄B permanent magnets to maintain coercivity at high temperatures in EV motors.',
  67: 'Single Ho atoms on MgO surfaces function as the smallest magnetic memory bits (IBM, 2016). Ho single-atom magnets are studied as a realization of a quantum two-level system with magnetic hysteresis.',
  68: 'Erbium\'s 4f transition at 1550 nm coincides with the telecom C-band. Er-doped fiber amplifiers (EDFAs) made transcontinental fiber-optic communication possible. Er³⁺ in silicon waveguides are studied as spin-photon interfaces for quantum networks.',
  70: 'Yb optical lattice clocks (¹S₀→³P₀ at 759 nm) are the most accurate clocks ever built (~10⁻¹⁸), being deployed to test general relativity at centimeter height differences. Yb ions are a leading qubit type in trapped-ion quantum computers (Quantinuum, IonQ).',
  71: 'LSO:Ce (Lu₂SiO₅:Ce) is the dominant scintillator in clinical PET scanners. ¹⁷⁶Lu is used in geochronology (Lu-Hf dating) and in targeted radionuclide therapy (Lu-177 DOTATATE for neuroendocrine tumors).',
  74: 'Tungsten\'s extreme melting point makes it the first-wall material for ITER and future fusion reactors. W-based superconducting transition edge sensors (TES) are among the most sensitive microcalorimeters for single-photon detection in quantum sensing.',
  79: 'Gold is the standard material for bonding wires in semiconductor packaging and contact pads in superconducting qubit chips. Au thin films are used as normal-metal quasiparticle traps to suppress quasiparticle poisoning in superconducting qubits.',
  82: 'Lead tungstate (PbWO₄) scintillating crystals are used in the CMS electromagnetic calorimeter at the LHC to detect Higgs boson decay products. The 2023 LK-99 room-temperature superconductivity claim in a lead-copper phosphate compound was subsequently refuted.',
  92: 'U-235 sustains the only naturally occurring chain reaction (Oklo, Gabon, 2 Ga ago). The actinide series demonstrates spin-orbit coupling so strong it rivals crystal-field effects, challenging relativistic DFT calculations.',
  94: 'Plutonium\'s complex phase diagram (six allotropic phases) makes it one of the most difficult materials to model computationally, requiring beyond-DFT methods (DFT+U, DMFT). Pu-238\'s ~560 W/kg specific power makes it ideal for RTGs in deep-space missions.',
};

const BIOLOGICAL_ROLES: Partial<Record<number, string>> = {
  1: 'Essential: forms water and all organic molecules; proton gradients drive ATP synthesis (chemiosmosis) in mitochondria and chloroplasts.',
  2: 'No known biological role; inert and non-toxic.',
  3: 'No essential role known; lithium carbonate is used therapeutically in bipolar disorder, but its precise neurological mechanism remains incompletely understood.',
  5: 'Boron is a micronutrient essential for plant cell-wall structural integrity and pollen germination; evidence for a role in mammalian bone health is growing.',
  6: 'The backbone of all organic chemistry and life; every biological molecule contains carbon–carbon and carbon–hydrogen bonds.',
  7: 'Essential component of amino acids, proteins, DNA, RNA, ATP, and chlorophyll; nitrogen fixation by Rhizobium bacteria bridges atmospheric N₂ into the food chain.',
  8: 'Essential for aerobic respiration; bound by hemoglobin (Fe–O₂) for transport; structural component of carbohydrates, nucleic acids, proteins.',
  9: 'Fluorine itself is toxic; fluoride ions at <1 ppm in drinking water strengthen tooth enamel (fluorapatite formation) and reduce cavity formation.',
  11: 'Sodium ions (Na⁺) maintain osmotic balance, generate nerve action potentials (via Na⁺/K⁺-ATPase), and regulate blood pressure.',
  12: 'Magnesium is a cofactor for >300 enzymatic reactions including ATP hydrolysis; it anchors chlorophyll\'s porphyrin ring and stabilizes DNA structure.',
  15: 'Phosphorus forms the phosphodiester backbone of DNA and RNA, the phosphate groups of ATP, and hydroxyapatite in bone and teeth; it is essential to all life.',
  16: 'Sulfur is found in the amino acids cysteine and methionine; disulfide bridges (S–S) are crucial for protein folding and antibody structure.',
  17: 'Chloride ions (Cl⁻) are essential for gastric acid (HCl), maintaining membrane potential, and osmotic regulation.',
  19: 'Potassium (K⁺) is the dominant intracellular cation; with sodium it maintains resting membrane potential and drives nerve and muscle action potentials.',
  20: 'Calcium ions (Ca²⁺) trigger muscle contraction, regulate neurotransmitter release, support blood clotting, and form bone (hydroxyapatite).',
  26: 'Iron in hemoglobin transports oxygen; in myoglobin it stores oxygen in muscle; iron-sulfur clusters are electron carriers in the respiratory chain.',
  27: 'Cobalt is the central atom of vitamin B₁₂ (cobalamin); deficiency causes pernicious anemia and neurological damage.',
  29: 'Copper is a cofactor for cytochrome c oxidase, superoxide dismutase, and ceruloplasmin. Excess causes Wilson\'s disease.',
  30: 'Zinc is essential in over 300 metalloenzymes including carbonic anhydrase and zinc finger transcription factors. Deficiency impairs growth, immunity, and wound healing.',
  34: 'Selenium is a component of selenocysteine, found in glutathione peroxidase (antioxidant defense) and thyroid deiodinase enzymes. Both deficiency (Keshan disease) and excess (selenosis) are toxic.',
  53: 'Iodine is essential for thyroid hormone synthesis (T₃ and T₄); deficiency during pregnancy causes cretinism.',
  55: 'No known biological role; caesium is toxic to cells and partially mimics potassium, disrupting ion channels.',
  80: 'Mercury is a severe neurotoxin; methylmercury bioaccumulates in the food chain and causes Minamata disease.',
  82: 'Lead is a cumulative neurotoxin with no safe exposure level; it inhibits enzymes involved in heme synthesis and impairs cognitive development in children.',
  92: 'Uranium is toxic primarily as a heavy metal (nephrotoxic), damaging proximal tubule cells of the kidney.',
};

const NOTABLE_COMPOUNDS: Partial<Record<number, string[]>> = {
  1:  ['H₂O (water)', 'H₂SO₄ (sulfuric acid)', 'NH₃ (ammonia)', 'HCl (hydrochloric acid)', 'CH₄ (methane)'],
  2:  ['He — no stable compounds under normal conditions'],
  6:  ['CO₂ (carbon dioxide)', 'CH₄ (methane)', 'C₆H₁₂O₆ (glucose)', 'C₆₀ (buckminsterfullerene)', 'diamond (C, cubic)'],
  7:  ['N₂ (dinitrogen, 78% of air)', 'NH₃ (ammonia)', 'HNO₃ (nitric acid)', 'NO (nitric oxide)', 'N₂O (nitrous oxide)'],
  8:  ['H₂O (water)', 'O₂ (dioxygen)', 'O₃ (ozone)', 'CO₂ (carbon dioxide)', 'SiO₂ (silica)'],
  11: ['NaCl (table salt)', 'Na₂CO₃ (soda ash)', 'NaOH (lye)', 'NaHCO₃ (baking soda)', 'Na₂SO₄ (Glauber\'s salt)'],
  14: ['SiO₂ (silica/quartz)', 'SiC (silicon carbide)', 'Si₃N₄ (silicon nitride)', 'SiH₄ (silane)', 'Na₂SiO₃ (waterglass)'],
  26: ['Fe₂O₃ (hematite)', 'Fe₃O₄ (magnetite)', 'FeSO₄ (ferrous sulfate)', 'Fe(CO)₅ (iron pentacarbonyl)', 'FeS₂ (pyrite)'],
  29: ['CuSO₄ (copper sulfate)', 'CuO (cupric oxide)', 'Cu₂O (cuprous oxide)', 'CuCl₂ (copper chloride)', 'Cu(NH₃)₄²⁺ (tetraamminecopper)'],
  47: ['AgNO₃ (silver nitrate)', 'AgBr (silver bromide, photography)', 'Ag₂S (tarnish)', 'AgCl (silver chloride)', 'Ag₂O (silver oxide)'],
  79: ['HAuCl₄ (chloroauric acid)', 'Au₂S₃ (gold sulfide)', 'AuCN (gold cyanide)', 'AuNPs (gold nanoparticles)'],
  92: ['UO₂ (reactor fuel)', 'UF₆ (enrichment)', 'U₃O₈ (yellowcake)', 'UO₂(NO₃)₂ (uranyl nitrate)'],
};

const ABUNDANCE_CRUST: Partial<Record<number, string>> = {
  1:'1400 ppm', 2:'0.000008 ppm', 3:'20 ppm', 4:'2.8 ppm',
  5:'10 ppm', 6:'200 ppm', 7:'19 ppm', 8:'461000 ppm (most abundant)',
  9:'585 ppm', 10:'0.000005 ppm', 11:'23600 ppm', 12:'23300 ppm',
  13:'82300 ppm (3rd most abundant)', 14:'282000 ppm (2nd most abundant)',
  15:'1050 ppm', 16:'350 ppm', 17:'145 ppm', 18:'3.5 ppm',
  19:'20900 ppm', 20:'41500 ppm', 22:'5650 ppm', 24:'102 ppm',
  25:'950 ppm', 26:'56300 ppm (4th most abundant metal)', 27:'25 ppm',
  28:'84 ppm', 29:'60 ppm', 30:'70 ppm', 47:'0.075 ppm',
  79:'0.004 ppm', 80:'0.085 ppm', 82:'14 ppm', 92:'2.7 ppm',
};

// ─── Build ElementRecord array ────────────────────────────────────────────────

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

    discoveryYear: raw.yearDiscovered != null ? String(raw.yearDiscovered) : null,
    discoveryContext: DISCOVERY_CONTEXT[z] ?? `${raw.name} was identified and characterized during the systematic development of chemistry and physics.`,
    termSymbol: TERM_SYMBOLS[z] ?? null,
    crystalStructure: CRYSTAL_STRUCTURES[z] ?? null,
    magneticOrdering: null,
    quantumNotes: QUANTUM_NOTES[z] ?? `${raw.name} participates in standard quantum mechanical descriptions of atomic and molecular structure through its electron configuration and spectroscopic properties.`,
    notableCompounds: NOTABLE_COMPOUNDS[z] ?? [],
    biologicalRole: BIOLOGICAL_ROLES[z] ?? 'No significant biological role established.',
    abundanceCrust: ABUNDANCE_CRUST[z] ?? null,
    abundanceCosmic: null,
  };
}

export const elements: ElementRecord[] = rawElements.map(normalize);

// ─── O(1) lookup map built once ──────────────────────────────────────────────
const elementsByZ = new Map<number, ElementRecord>(
  elements.map((e) => [e.atomicNumber, e])
);

// ─── O(1) lookup by symbol ────────────────────────────────────────────────────
const elementsBySymbol = new Map<string, ElementRecord>(
  elements.map((e) => [e.symbol, e])
);

// ─── Helper: element by atomic number ────────────────────────────────────────
export function elementByZ(z: number): ElementRecord | undefined {
  return elementsByZ.get(z);
}

// ─── Helper: element by symbol ────────────────────────────────────────────────
export function elementBySymbol(sym: string): ElementRecord | undefined {
  return elementsBySymbol.get(sym);
}

// ─── Helper: phase at temperature T (Kelvin) ─────────────────────────────────
export function phaseAtTemp(el: ElementRecord, T: number): 'solid' | 'liquid' | 'gas' | 'unknown' {
  const { meltingPoint: mp, boilingPoint: bp } = el;
  if (bp !== null && T >= bp) return 'gas';
  if (mp !== null && T >= mp) return 'liquid';
  if (mp !== null && T < mp) return 'solid';
  if (mp === null && bp !== null && T < bp) return 'solid';
  return 'unknown';
}

// ─── Helper: heatmap value normalizer ────────────────────────────────────────
// Pre-compute ranges once per key rather than on every render call.
const _hmRangeCache = new Map<string, { min: number; max: number }>();

export function heatmapRange(key: keyof ElementRecord): { min: number; max: number } {
  const cached = _hmRangeCache.get(key as string);
  if (cached) return cached;
  const vals = elements
    .map((e) => { const v = e[key]; return typeof v === 'number' ? v : null; })
    .filter((v): v is number => v !== null);
  const range = { min: Math.min(...vals), max: Math.max(...vals) };
  _hmRangeCache.set(key as string, range);
  return range;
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






