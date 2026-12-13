// Materials Facts & Phenomena Database
// Links elements to materials discoveries and applications

export interface MaterialFact {
  id: string;
  title: string;
  description: string;
  elements: number[]; // atomic numbers involved
  domain: 'semiconductors' | 'superconductors' | '2d-materials' | 'thermoelectrics' | 'quantum-materials' | 'alloys' | 'compounds';
  yearDiscovered?: number;
  keyScientists?: string[];
}

export const MATERIALS_FACTS: MaterialFact[] = [
  {
    id: 'bn-graphene-moiré',
    title: 'h-BN / Graphene Moiré Superlattices',
    description:
      'h-BN (hexagonal boron nitride) with graphene forms moiré superlattices at misalignments. Graphene\'s zero bandgap + BN\'s 5.9 eV wide gap create tunable miniband structure. Enables topological states and fractional quantum Hall effect observation at higher temperatures than pristine graphene.',
    elements: [5, 6, 7], // B, C, N
    domain: '2d-materials',
    yearDiscovered: 2010,
    keyScientists: ['Geim', 'Novoselov', 'Kim'],
  },
  {
    id: 'bn-strain-bandgap',
    title: 'h-BN Strain-Tunable Bandgap',
    description:
      'h-BN lattice structure can be stretched (tensile strain → increases bandgap to 6.5 eV) or compressed (compressive strain → decreases bandgap). Theoretical proposal: layer h-BN on substrate, apply voltage to create local bandgap modulation → artificial atoms and quantum dots for single-photon emitters. Foundation for quantum Carnot engine: modulate phonon spectrum via strain to tune thermal transport.',
    elements: [5, 7], // B, N
    domain: 'quantum-materials',
  },
  {
    id: 'sic-polytypes',
    title: 'SiC Polytypes & Band Structure',
    description:
      'Silicon carbide exists as multiple stacking polytypes: 3C (cubic), 4H (hexagonal), 6H, 15R, 21R. Stacking order directly controls band structure and bandgap (3.0–3.3 eV range). 4H-SiC is used in power electronics (MOSFETs, Schottky diodes >1200V); 6H-SiC in some UV LEDs. Demonstrates how symmetry and lattice stacking, not just chemical composition, controls electronic structure.',
    elements: [14, 6], // Si, C
    domain: 'semiconductors',
    yearDiscovered: 1960,
  },
  {
    id: 'graphite-diamond-allotropes',
    title: 'Graphite vs Diamond: Allotropes',
    description:
      'Same element (carbon), wildly different properties. Graphite is a semimetal with Dirac cones at the Fermi surface; layer stacking is π-bonded (weak van der Waals). Diamond is an insulator with 3.5 eV bandgap; all C atoms sp³ hybridized in tetrahedral 3D network. Layer stacking in graphite is *everything*: rotational faults, turbostratic disorder, and AB/ABC stacking all change electronic structure.',
    elements: [6], // C
    domain: 'alloys',
    yearDiscovered: 1500,
  },
  {
    id: 'cdse-cdte-quantum-dots',
    title: 'CdSe/CdTe Quantum Dots',
    description:
      'Narrow-bandgap semiconductors (CdSe ~1.74 eV, CdTe ~1.44 eV) synthesized as nanocrystals. Quantum confinement effect: bandgap *increases* as particle size shrinks (inverse), enabling tunable color (450 nm blue to 650 nm red). Excitons confined → quantum confinement Stark effect enables electro-optic modulation. Used in photovoltaics, displays, and biomarkers.',
    elements: [48, 34, 52], // Cd, Se, Te
    domain: 'semiconductors',
    yearDiscovered: 1993,
    keyScientists: ['Alivisatos', 'Peng', 'Colvin'],
  },
  {
    id: 'al2o3-sapphire-photonics',
    title: 'Al₂O₃ Sapphire: Wide Bandgap Photonics',
    description:
      'Aluminum oxide sapphire: ultra-wide bandgap (8.8 eV), transparent from UV (120 nm) through mid-IR (5000 nm). Used for high-power laser windows, optical fibers, and as a lattice-matched substrate for GaN growth (critical for blue LEDs, high-power RF transistors). Phonon modes in sapphire support polariton condensation at cryogenic temperatures (quantum optics platform).',
    elements: [13, 8], // Al, O
    domain: 'semiconductors',
    yearDiscovered: 1902,
  },
  {
    id: 'nb-superconducting-cavities',
    title: 'Niobium Superconductor: SRF Cavities & Qubits',
    description:
      'Niobium is the material of choice for superconducting radiofrequency (SRF) cavities in particle accelerators (CERN LHC, SLAC) and for Josephson junction-based superconducting qubits (transmons, fluxoniums). Tc = 9.2 K (boils liquid He at 4.2 K). Gap = 1.5 meV. Mature thin-film processing enables scalable qubit chips. Phonon-mediated pairing; superconductivity emerges from electron-phonon interaction.',
    elements: [41], // Nb
    domain: 'superconductors',
    yearDiscovered: 1930,
    keyScientists: ['Meissner', 'Ochsenfeld'],
  },
  {
    id: 'fe-oxides-spintronics',
    title: 'Iron Oxides: Ferrimagnets & Spintronic Materials',
    description:
      'Iron exists in multiple oxide states: FeO (rock-salt, antiferromagnet), Fe₂O₃ (hematite, weak antiferromagnet), Fe₃O₄ (magnetite, inverse spinel). Fe₃O₄ is a half-metal ferrimagnet: 100% spin polarization in conduction band at Fermi level (one spin channel is metallic, other is insulating). Used in spintronics and magnetic recording. Pourbaix diagram shows which oxide is thermodynamically stable at different pH/potential.',
    elements: [26, 8], // Fe, O
    domain: 'quantum-materials',
    yearDiscovered: 1500,
  },
  {
    id: 'pbte-topological',
    title: 'PbTe: Narrow Bandgap & Topological Surface States',
    description:
      'Lead telluride: narrow bandgap (0.31 eV at 300K), small effective mass, high mobility (>10⁴ cm²/Vs). Temperature-tunable bandgap (inverts near 0 K). 3D topological insulator: bulk is insulating but surface states are metallic and topologically protected. Used in mid-IR detectors, thermoelectric generators, and as a model system for topological materials.',
    elements: [82, 52], // Pb, Te
    domain: 'thermoelectrics',
    yearDiscovered: 1960,
  },
  {
    id: 'bn-strain-artificial-atoms',
    title: 'h-BN Strain Engineering: Artificial Atoms',
    description:
      'Layer h-BN on a piezoelectric substrate (e.g., PMN-PT). Apply voltage → creates local strain gradient. Compression in one region reduces bandgap; tension increases it → creates artificial quantum dots and defect states. Single-photon emitters for quantum networks can be programmed by voltage. Foundation for reconfigurable quantum optics.',
    elements: [5, 7], // B, N
    domain: 'quantum-materials',
  },
  {
    id: 'cs-atomic-clock',
    title: 'Cesium-133: Atomic Clock Standard',
    description:
      'Cs-133 hyperfine transition (9,192,631,770 Hz) defines the SI second. Cesium fountain clocks achieve 1 part in 10¹⁶ accuracy (~0.5 seconds drift over 15 million years). Used for GPS, telecommunications, fundamental physics tests. Cs Bose-Einstein condensates enable quantum memory experiments for quantum repeaters.',
    elements: [55], // Cs
    domain: 'quantum-materials',
    yearDiscovered: 1955,
    keyScientists: ['Ramsey', 'Kusch'],
  },
  {
    id: 'si-quantum-computing',
    title: 'Silicon Spin Qubits: Semiconductor QC Platform',
    description:
      'Silicon is the dominant platform for semiconductor spin qubits. ²⁸Si (purified to 99.99%, removing magnetic ²⁹Si) enables qubit coherence times exceeding 1 second in bulk (1 hour in some optimized systems). SiGe quantum wells provide tunable confinement. Si:P donors (Si doped with P) are basis of Kane quantum computer proposal. Spin manipulation via resonant microwave + g-factor modulation.',
    elements: [14, 15], // Si, P
    domain: 'quantum-materials',
    yearDiscovered: 1998,
    keyScientists: ['Kane', 'Loss', 'DiVincenzo'],
  },
  {
    id: 'pd-hydrogen-storage',
    title: 'Palladium: Hydrogen Storage & Catalysis',
    description:
      'Palladium absorbs hydrogen at ~1× its own volume. Forms PdHₓ (x up to ~1) via interstitial occupation. Used in hydrogen purification membranes and spillover catalysis. Pd/C catalysts are workhorses in organic synthesis (Heck, Suzuki, Negishi cross-coupling reactions). Hydride formation studied as model for hydrogen storage in future energy economy.',
    elements: [46, 1], // Pd, H
    domain: 'alloys',
    yearDiscovered: 1803,
  },
  {
    id: 'au-nanoparticles-plasmonics',
    title: 'Gold Nanoparticles: Plasmonics & Catalysis',
    description:
      'Au nanoparticles (< 100 nm) exhibit surface plasmon resonance: collective oscillation of conduction electrons at nanoparticle surface. Plasmon frequency depends on size and shape (100–300 nm). Used for SERS (Surface Enhanced Raman Spectroscopy) enabling single-molecule detection. Au is remarkably catalytically active at nano-scale (CO oxidation, alcohol oxidation) despite being inert in bulk. Shape-controlled synthesis (rods, stars, shells) tunes plasmonic response.',
    elements: [79], // Au
    domain: '2d-materials',
    yearDiscovered: 1950,
  },
  {
    id: 'yb-optical-lattice-clock',
    title: 'Ytterbium Optical Lattice Clocks',
    description:
      'Yb optical lattice clock (¹S₀→³P₀ transition at 759 nm) is the most accurate clock ever built (~10⁻¹⁸ relative uncertainty). Being deployed to test general relativity: measure time dilation over 1 cm height difference. Yb ions are also a leading qubit type in trapped-ion quantum computers (Quantinuum, IonQ): long coherence times, all-optical manipulation.',
    elements: [70], // Yb
    domain: 'quantum-materials',
    yearDiscovered: 2000,
    keyScientists: ['Takamoto', 'Katori', 'Bruzewicz'],
  },
];

export function getMaterialsByElement(atomicNumber: number): MaterialFact[] {
  return MATERIALS_FACTS.filter((fact) => fact.elements.includes(atomicNumber));
}

export function getMaterialsByDomain(domain: string): MaterialFact[] {
  return MATERIALS_FACTS.filter((fact) => fact.domain === domain);
}
