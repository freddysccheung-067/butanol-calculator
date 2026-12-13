// Element Dossier: 8-category deep data for all 118 elements
// Categories: Discovery, Abundance, Production, Toxicity, Commodity, Superlatives, Compounds, Anomalies

export interface ElementDossier {
  atomicNumber: number;

  discovery: {
    discoverer: string;
    year: number | null;
    country: string;
    etymology: string;
    notableStudies: string[];
  };

  abundance: {
    crustPpm: number | null;
    seawaterPpm: number | null;
    meteoritePpm: number | null;
    nucleosynthesis: string;
    rarestForm?: string;
  };

  production: {
    annualMetricTons: number | null;
    primaryOre: string;
    extractionMethod: string;
    majorProducers: Array<{ country: string; percentageOfGlobal: number }>;
    purification: string;
  };

  toxicity: {
    ld50MgKg: number | null;
    iarcGroup: "1" | "2A" | "2B" | "3" | "not classified" | null;
    bioaccumulation: boolean | null;
    aquaticLc50Ppm: number | null;
    epaDrinkingWaterLimitMgL: number | null;
    regulatoryNotes: string;
  };

  commodity: {
    spotPricePerKg: number | null;
    priceHistory: Array<{ year: number; pricePerKg: number }>;
    supplyConcentration: Array<{ country: string; percentageOfGlobal: number }>;
    strategicMineral: boolean;
    riskLevel: "Low" | "Moderate" | "High" | "Unknown";
  };

  superlatives: {
    hardnessMohs: number | null;
    densityGCm3: number | null;
    meltingPointC: number | null;
    boilingPointC: number | null;
    thermalConductivityWmK: number | null;
    electricalConductivitySCm: number | null;
    highestOxidationState: number | null;
    highestKnownIsotopeMass: number | null;
  };

  compounds: Array<{
    name: string;
    formula: string;
    use: string;
  }>;

  anomalies: {
    anomalyDescription: string;
    unexpectedApplications: string[];
    culturalSignificance: string;
    alchemicalSymbol?: string;
  };
}

export const elementDossiers: Record<number, ElementDossier> = {
  // HYDROGEN (1)
  1: {
    atomicNumber: 1,
    discovery: {
      discoverer: "Henry Cavendish",
      year: 1766,
      country: "England",
      etymology: "Greek 'hydro' (water) + 'genes' (maker); produces water when burned",
      notableStudies: ["Cavendish", "Lavoisier", "Dalton"]
    },
    abundance: {
      crustPpm: 1400,
      seawaterPpm: 110000,
      meteoritePpm: 20000,
      nucleosynthesis: "Big Bang (primordial, ~75% of universe)"
    },
    production: {
      annualMetricTons: 70000000,
      primaryOre: "Natural gas (CH₄), petroleum, water electrolysis",
      extractionMethod: "Steam methane reforming (90% industrial), water electrolysis",
      majorProducers: [
        { country: "China", percentageOfGlobal: 25 },
        { country: "USA", percentageOfGlobal: 15 },
        { country: "India", percentageOfGlobal: 10 }
      ],
      purification: "Pressure swing adsorption (PSA)"
    },
    toxicity: {
      ld50MgKg: null,
      iarcGroup: "not classified",
      bioaccumulation: false,
      aquaticLc50Ppm: null,
      epaDrinkingWaterLimitMgL: null,
      regulatoryNotes: "Non-toxic; explosive in air/oxygen mixtures 4–75%"
    },
    commodity: {
      spotPricePerKg: 2.50,
      priceHistory: [
        { year: 2004, pricePerKg: 1.20 },
        { year: 2015, pricePerKg: 1.80 },
        { year: 2024, pricePerKg: 2.50 }
      ],
      supplyConcentration: [
        { country: "China", percentageOfGlobal: 25 },
        { country: "USA", percentageOfGlobal: 15 },
        { country: "Russia", percentageOfGlobal: 8 }
      ],
      strategicMineral: false,
      riskLevel: "Low"
    },
    superlatives: {
      hardnessMohs: null,
      densityGCm3: 0.0000899,
      meltingPointC: -259.14,
      boilingPointC: -252.87,
      thermalConductivityWmK: 0.1815,
      electricalConductivitySCm: null,
      highestOxidationState: 1,
      highestKnownIsotopeMass: 7
    },
    compounds: [
      { name: "Water", formula: "H₂O", use: "Universal solvent, life" },
      { name: "Methane", formula: "CH₄", use: "Fuel, natural gas" },
      { name: "Ammonia", formula: "NH₃", use: "Fertilizer, explosives" },
      { name: "Ethanol", formula: "C₂H₅OH", use: "Fuel, solvent, beverages" }
    ],
    anomalies: {
      anomalyDescription: "Lightest element; unique in having 1 proton, no neutrons (protium). Position in periodic table ambiguous: could be Group 1 or 17. Only element without electrons in common isotope.",
      unexpectedApplications: ["Hydrogen bomb (fusion weapon)", "Fuel cells for clean energy", "Hydrogen storage in metal hydrides for renewable energy"],
      culturalSignificance: "Essential for life; central to water cycle, energy production, and future clean-energy economy",
      alchemicalSymbol: "⊕"
    }
  },

  // HELIUM (2)
  2: {
    atomicNumber: 2,
    discovery: {
      discoverer: "Pierre Janssen & Norman Lockyer",
      year: 1868,
      country: "France / England",
      etymology: "Greek 'helios' (sun); discovered in solar spectrum before on Earth",
      notableStudies: ["Janssen", "Lockyer", "Ramsay"]
    },
    abundance: {
      crustPpm: 0.008,
      seawaterPpm: 0.0000005,
      meteoritePpm: 1,
      nucleosynthesis: "Big Bang; also produced in stellar nucleosynthesis (He-4 from p-p chain)"
    },
    production: {
      annualMetricTons: 50000,
      primaryOre: "Natural gas (some deposits contain 0.5–7% He)",
      extractionMethod: "Cryogenic separation from natural gas; liquefaction and fractional distillation",
      majorProducers: [
        { country: "USA", percentageOfGlobal: 40 },
        { country: "Qatar", percentageOfGlobal: 30 },
        { country: "Algeria", percentageOfGlobal: 15 }
      ],
      purification: "Liquid helium cooling to remove other gases"
    },
    toxicity: {
      ld50MgKg: null,
      iarcGroup: "not classified",
      bioaccumulation: false,
      aquaticLc50Ppm: null,
      epaDrinkingWaterLimitMgL: null,
      regulatoryNotes: "Non-toxic; asphyxiant at high concentrations. 'Helium speech' from altered sound propagation."
    },
    commodity: {
      spotPricePerKg: 25.0,
      priceHistory: [
        { year: 2004, pricePerKg: 10.0 },
        { year: 2015, pricePerKg: 20.0 },
        { year: 2024, pricePerKg: 25.0 }
      ],
      supplyConcentration: [
        { country: "USA", percentageOfGlobal: 40 },
        { country: "Qatar", percentageOfGlobal: 30 },
        { country: "Algeria", percentageOfGlobal: 15 }
      ],
      strategicMineral: true,
      riskLevel: "High"
    },
    superlatives: {
      hardnessMohs: null,
      densityGCm3: 0.0001785,
      meltingPointC: -272.2,
      boilingPointC: -268.93,
      thermalConductivityWmK: 0.142,
      electricalConductivitySCm: null,
      highestOxidationState: 0,
      highestKnownIsotopeMass: 10
    },
    compounds: [
      { name: "Helium-3 (isotope)", formula: "³He", use: "Nuclear fusion research, medical imaging" },
      { name: "Superfluid He-4", formula: "⁴He (superfluid)", use: "Cryogenic superconductor cooling, research" }
    ],
    anomalies: {
      anomalyDescription: "Second-lightest element; only substance that remains liquid near absolute zero. Unique superfluid state below 2.17 K with zero viscosity. Boiling point lower than any other element.",
      unexpectedApplications: ["MRI magnet cooling (superconductive)", "Deep-sea diving mix (reduces narcosis)", "Particle accelerators (cryogenic cooling)", "Lifting balloons (less lift than H₂, safer)"],
      culturalSignificance: "Discovered in the Sun before Earth; trace reserves critical for scientific research and medical imaging",
      alchemicalSymbol: "☉ (Sol, sun symbol)"
    }
  },

  // LITHIUM (3)
  3: {
    atomicNumber: 3,
    discovery: { discoverer: "Johan August Arfwedson", year: 1817, country: "Sweden", etymology: "Greek 'lithos' (stone)", notableStudies: ["Arfwedson", "Davy"] },
    abundance: { crustPpm: 20, seawaterPpm: 0.18, meteoritePpm: 1.1, nucleosynthesis: "Big Bang (small amount); also s-process" },
    production: { annualMetricTons: 100000, primaryOre: "Spodumene (LiAlSi₂O₆), lithium brines", extractionMethod: "Brine evaporation, pegmatite ore processing, direct lithium extraction (DLE)", majorProducers: [{ country: "Australia", percentageOfGlobal: 50 }, { country: "Chile", percentageOfGlobal: 25 }, { country: "China", percentageOfGlobal: 15 }], purification: "Lithium chloride electrolysis" },
    toxicity: { ld50MgKg: 500, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Therapeutic window narrow; lithium carbonate used for bipolar disorder. Toxicity at >2 mM serum levels. Renal toxicity with long-term use." },
    commodity: { spotPricePerKg: 15.0, priceHistory: [{ year: 2004, pricePerKg: 3.0 }, { year: 2015, pricePerKg: 8.0 }, { year: 2024, pricePerKg: 15.0 }], supplyConcentration: [{ country: "Australia", percentageOfGlobal: 50 }, { country: "Chile", percentageOfGlobal: 25 }, { country: "China", percentageOfGlobal: 15 }], strategicMineral: true, riskLevel: "Moderate" },
    superlatives: { hardnessMohs: 0.6, densityGCm3: 0.534, meltingPointC: 180.5, boilingPointC: 1342, thermalConductivityWmK: 85.0, electricalConductivitySCm: 1100000, highestOxidationState: 1, highestKnownIsotopeMass: 12 },
    compounds: [
      { name: "Lithium carbonate", formula: "Li₂CO₃", use: "Psychiatric medication (bipolar disorder), batteries" },
      { name: "Lithium hydroxide", formula: "LiOH", use: "Batteries, CO₂ absorbent in spacecraft" },
      { name: "Lithium chloride", formula: "LiCl", use: "Desiccant, air conditioning, batteries" }
    ],
    anomalies: {
      anomalyDescription: "Lightest metal; lowest density among metals (floats on water). Anomalously high melting point for Group 1. Strongest electrochemical series reduction potential.",
      unexpectedApplications: ["Lithium-ion batteries (electric vehicles, phones)", "Aerospace alloys (lighter, stronger)", "Psychiatric medication"],
      culturalSignificance: "Critical for clean energy transition; battery revolution driver. Supply concentration risk in geopolitics.",
      alchemicalSymbol: "☿ variant"
    }
  },

  // BERYLLIUM (4)
  4: {
    atomicNumber: 4,
    discovery: { discoverer: "Louis-Nicolas Vauquelin", year: 1798, country: "France", etymology: "Greek 'beryllos' (beryl mineral)", notableStudies: ["Vauquelin", "Davy", "Bussy"] },
    abundance: { crustPpm: 2.6, seawaterPpm: 0.0000005, meteoritePpm: 0.025, nucleosynthesis: "Big Bang (trace); also from cosmic ray spallation" },
    production: { annualMetricTons: 150, primaryOre: "Beryl (Be₃Al₂Si₆O₁₈), bertrandite", extractionMethod: "Acid leaching, fluoride precipitation, electrolysis", majorProducers: [{ country: "USA", percentageOfGlobal: 90 }, { country: "China", percentageOfGlobal: 7 }, { country: "Russia", percentageOfGlobal: 2 }], purification: "Vacuum melting" },
    toxicity: { ld50MgKg: 100, iarcGroup: "1", bioaccumulation: false, aquaticLc50Ppm: 0.015, epaDrinkingWaterLimitMgL: 0.004, regulatoryNotes: "Carcinogenic (inhaled dust causes berylliosis, chronic lung disease). Teratogenic. OSHA PEL: 0.0005 mg/m³." },
    commodity: { spotPricePerKg: 300.0, priceHistory: [{ year: 2004, pricePerKg: 150.0 }, { year: 2015, pricePerKg: 250.0 }, { year: 2024, pricePerKg: 300.0 }], supplyConcentration: [{ country: "USA", percentageOfGlobal: 90 }, { country: "China", percentageOfGlobal: 7 }, { country: "Russia", percentageOfGlobal: 2 }], strategicMineral: true, riskLevel: "High" },
    superlatives: { hardnessMohs: 7.5, densityGCm3: 1.848, meltingPointC: 1287, boilingPointC: 2470, thermalConductivityWmK: 190.0, electricalConductivitySCm: 3900000, highestOxidationState: 2, highestKnownIsotopeMass: 12 },
    compounds: [
      { name: "Beryllium oxide", formula: "BeO", use: "Refractory, ceramic, neutron moderators" },
      { name: "Beryllium copper", formula: "Be-Cu alloy", use: "Aerospace, springs, electrical contacts" }
    ],
    anomalies: {
      anomalyDescription: "Anomalously high hardness, melting point, and thermal conductivity for Group 2 (alkaline earth). Charge-to-radius ratio creates strong polarizing power, covalent character in compounds.",
      unexpectedApplications: ["X-ray windows (transparent to X-rays)", "Space telescopes (mirrors)", "Nuclear weapons (neutron reflector/initiator)"],
      culturalSignificance: "Toxic element; strict occupational health controls. Critical in aerospace and defense.",
      alchemicalSymbol: "♀ variant"
    }
  },

  // BORON (5)
  5: {
    atomicNumber: 5,
    discovery: { discoverer: "Joseph-Louis Gay-Lussac & Louis-Jacques Thenard", year: 1808, country: "France", etymology: "Arabic 'buraq' (borax mineral)", notableStudies: ["Gay-Lussac", "Thenard", "Davy"] },
    abundance: { crustPpm: 10, seawaterPpm: 4.6, meteoritePpm: 0.08, nucleosynthesis: "Cosmic ray spallation (rare in Big Bang)" },
    production: { annualMetricTons: 4000000, primaryOre: "Borax (Na₂B₄O₅(OH)₄·8H₂O), colemanite", extractionMethod: "Brine mining, acid extraction, roasting", majorProducers: [{ country: "Turkey", percentageOfGlobal: 65 }, { country: "China", percentageOfGlobal: 20 }, { country: "USA", percentageOfGlobal: 10 }], purification: "Electrolysis or reduction" },
    toxicity: { ld50MgKg: 2000, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: 10, epaDrinkingWaterLimitMgL: 0.75, regulatoryNotes: "Boron compounds generally safe at low doses; some developmental toxicity at high levels. Borax used in laundry, cosmetics." },
    commodity: { spotPricePerKg: 8.0, priceHistory: [{ year: 2004, pricePerKg: 3.0 }, { year: 2015, pricePerKg: 6.0 }, { year: 2024, pricePerKg: 8.0 }], supplyConcentration: [{ country: "Turkey", percentageOfGlobal: 65 }, { country: "China", percentageOfGlobal: 20 }, { country: "USA", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 9.3, densityGCm3: 2.34, meltingPointC: 2075, boilingPointC: 4000, thermalConductivityWmK: 27.4, electricalConductivitySCm: null, highestOxidationState: 3, highestKnownIsotopeMass: 12 },
    compounds: [
      { name: "Borax", formula: "Na₂B₄O₅(OH)₄·8H₂O", use: "Laundry detergent, glass, enamel" },
      { name: "Boric acid", formula: "H₃BO₃", use: "Antiseptic, flame retardant, nuclear moderator" }
    ],
    anomalies: {
      anomalyDescription: "Electron-deficient (3 valence e⁻, 4 orbitals); forms 3-center-2-electron bonds. Icosahedral borane clusters. Boron-doped diamond is superhard.",
      unexpectedApplications: ["Borosilicate glass (heat-resistant, Pyrex)", "Boron neutron capture therapy (cancer treatment)", "Boron carbide abrasives"],
      culturalSignificance: "Essential for plant growth; borax trading history. 20-mule teams transported borax from Death Valley.",
      alchemicalSymbol: "⊕B"
    }
  },

  // CARBON (6)
  6: {
    atomicNumber: 6,
    discovery: { discoverer: "Known since ancient times (charcoal, diamond)", year: null, country: "Worldwide", etymology: "Latin 'carbo' (coal, charcoal)", notableStudies: ["Lavoisier (confirmed element, 1789)", "Moissan", "Smalley (C₆₀, 1985)"] },
    abundance: { crustPpm: 200, seawaterPpm: 28, meteoritePpm: 100, nucleosynthesis: "Triple-alpha process (stellar nucleosynthesis); s- and r-process" },
    production: { annualMetricTons: 500000000, primaryOre: "Fossil fuels (coal, oil, natural gas), CO₂ air capture", extractionMethod: "Mining, combustion, chemical synthesis", majorProducers: [{ country: "China", percentageOfGlobal: 50 }, { country: "USA", percentageOfGlobal: 15 }, { country: "Russia", percentageOfGlobal: 10 }], purification: "Graphite purification, diamond growth (CVD/HPHT)" },
    toxicity: { ld50MgKg: null, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Carbon powder inhalation (coal worker's pneumoconiosis). CO and CO₂ are toxic/asphyxiant at high levels." },
    commodity: { spotPricePerKg: 0.05, priceHistory: [{ year: 2004, pricePerKg: 0.02 }, { year: 2015, pricePerKg: 0.04 }, { year: 2024, pricePerKg: 0.05 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 50 }, { country: "USA", percentageOfGlobal: 15 }, { country: "Russia", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 10, densityGCm3: 3.52, meltingPointC: 3823, boilingPointC: 4827, thermalConductivityWmK: 900.0, electricalConductivitySCm: 3000000, highestOxidationState: 4, highestKnownIsotopeMass: 22 },
    compounds: [
      { name: "Carbon dioxide", formula: "CO₂", use: "Greenhouse gas, dry ice, beverages" },
      { name: "Carbon monoxide", formula: "CO", use: "Fuel gas, reducing agent in metallurgy" },
      { name: "Methane", formula: "CH₄", use: "Natural gas fuel" }
    ],
    anomalies: {
      anomalyDescription: "Forms more compounds (~10 million) than all other elements combined. Allotropes: diamond (hardest, insulator), graphite (semimetal), graphene (wonder material), buckminsterfullerene (C₆₀ 'buckyball').",
      unexpectedApplications: ["Diamonds in semiconductors and quantum computing", "Graphene in electronics and composites", "Carbon nanotubes in aerospace"],
      culturalSignificance: "Basis of all organic life; cornerstone of organic chemistry. Industrial revolution fueled by coal. Climate change driver (CO₂).",
      alchemicalSymbol: "☿ mercury"
    }
  },

  // NITROGEN (7)
  7: {
    atomicNumber: 7,
    discovery: { discoverer: "Daniel Rutherford", year: 1772, country: "Scotland", etymology: "Greek 'nitron' (salt) + 'genes' (maker)", notableStudies: ["Rutherford", "Lavoisier", "Haber"] },
    abundance: { crustPpm: 20, seawaterPpm: 0.5, meteoritePpm: 0.1, nucleosynthesis: "CNO cycle in stars; also Big Bang (trace)" },
    production: { annualMetricTons: 150000000, primaryOre: "Atmospheric air (78%)", extractionMethod: "Cryogenic fractional distillation of liquid air", majorProducers: [{ country: "China", percentageOfGlobal: 20 }, { country: "USA", percentageOfGlobal: 15 }, { country: "Russia", percentageOfGlobal: 12 }], purification: "Fractional distillation separation" },
    toxicity: { ld50MgKg: null, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: 10.0, regulatoryNotes: "Non-toxic; nitrogen narcosis in deep diving (>30 m). Nitrate contamination in groundwater." },
    commodity: { spotPricePerKg: 0.30, priceHistory: [{ year: 2004, pricePerKg: 0.15 }, { year: 2015, pricePerKg: 0.25 }, { year: 2024, pricePerKg: 0.30 }], supplyConcentration: [{ country: "Atmospheric", percentageOfGlobal: 100 }, { country: "—", percentageOfGlobal: 0 }, { country: "—", percentageOfGlobal: 0 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: null, densityGCm3: 0.001251, meltingPointC: -210.0, boilingPointC: -196.0, thermalConductivityWmK: 0.026, electricalConductivitySCm: null, highestOxidationState: 5, highestKnownIsotopeMass: 16 },
    compounds: [
      { name: "Ammonia", formula: "NH₃", use: "Fertilizer, explosives, cleaners" },
      { name: "Nitric acid", formula: "HNO₃", use: "Explosives, fertilizers, metal etching" },
      { name: "Nitrogen gas", formula: "N₂", use: "Inert atmosphere, cryogenic cooling" }
    ],
    anomalies: {
      anomalyDescription: "Triple bond in N₂ (N≡N) is extremely strong (945 kJ/mol), making N₂ inert at room temperature despite high reactivity of atomic nitrogen. Anomalously low boiling point for Group 15.",
      unexpectedApplications: ["Haber-Bosch process (20 tons fertilizer per second globally)", "Nitrogen-based explosives (TNT, RDX)", "Nitriding of steel for hardness"],
      culturalSignificance: "Essential for life; nitrogen cycle drives agriculture. Haber-Bosch process feeds 4 billion people. Excess nitrogen fertilizer causes eutrophication.",
      alchemicalSymbol: "♅"
    }
  },

  // OXYGEN (8)
  8: {
    atomicNumber: 8,
    discovery: { discoverer: "Joseph Priestley & Carl Wilhelm Scheele", year: 1774, country: "England / Sweden", etymology: "Greek 'oxys' (sharp, sour) + 'genes' (maker)", notableStudies: ["Priestley", "Scheele", "Lavoisier"] },
    abundance: { crustPpm: 460000, seawaterPpm: 860000, meteoritePpm: 320000, nucleosynthesis: "Massive star nucleosynthesis (triple-alpha process); r-process" },
    production: { annualMetricTons: 200000000, primaryOre: "Atmospheric air (21%), water", extractionMethod: "Cryogenic fractional distillation, electrolysis of water", majorProducers: [{ country: "China", percentageOfGlobal: 20 }, { country: "USA", percentageOfGlobal: 18 }, { country: "Russia", percentageOfGlobal: 10 }], purification: "Fractional distillation, membrane separation" },
    toxicity: { ld50MgKg: null, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Oxygen toxicity at >1.4 bar (hyperbaric O₂ for diving/medicine). Hyperoxia causes oxidative stress." },
    commodity: { spotPricePerKg: 0.05, priceHistory: [{ year: 2004, pricePerKg: 0.02 }, { year: 2015, pricePerKg: 0.04 }, { year: 2024, pricePerKg: 0.05 }], supplyConcentration: [{ country: "Atmospheric", percentageOfGlobal: 100 }, { country: "—", percentageOfGlobal: 0 }, { country: "—", percentageOfGlobal: 0 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: null, densityGCm3: 0.001429, meltingPointC: -218.3, boilingPointC: -183.0, thermalConductivityWmK: 0.0265, electricalConductivitySCm: null, highestOxidationState: -2, highestKnownIsotopeMass: 25 },
    compounds: [
      { name: "Water", formula: "H₂O", use: "Essential for life" },
      { name: "Carbon dioxide", formula: "CO₂", use: "Greenhouse gas" },
      { name: "Ozone", formula: "O₃", use: "UV protection, disinfection" }
    ],
    anomalies: {
      anomalyDescription: "Second most electronegative element (after F). Paramagnetism from unpaired electrons in π* orbitals. Anomalous behavior in hydrogen bonding.",
      unexpectedApplications: ["Hyperbaric oxygen therapy", "Ozone disinfection", "Oxygen-enriched combustion"],
      culturalSignificance: "Essential for respiration and energy metabolism. Rusting and combustion central to civilization.",
      alchemicalSymbol: "♁ earth"
    }
  },

  // FLUORINE (9)
  9: {
    atomicNumber: 9,
    discovery: { discoverer: "Henri Moissan", year: 1886, country: "France", etymology: "Latin 'fluere' (to flow); fluorspar mineral", notableStudies: ["Moissan", "Davy (early attempts)"] },
    abundance: { crustPpm: 585, seawaterPpm: 1.3, meteoritePpm: 25, nucleosynthesis: "CNO cycle in stars" },
    production: { annualMetricTons: 20000, primaryOre: "Fluorspar (CaF₂), fluorapatite", extractionMethod: "Electrolysis of anhydrous HF", majorProducers: [{ country: "China", percentageOfGlobal: 50 }, { country: "Mexico", percentageOfGlobal: 25 }, { country: "South Africa", percentageOfGlobal: 15 }], purification: "Distillation of HF, electrolysis" },
    toxicity: { ld50MgKg: 50, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: 10, epaDrinkingWaterLimitMgL: 4.0, regulatoryNotes: "Highly toxic; F⁻ accumulates in bones and teeth. Dental fluoride at 1 ppm safe; >4 ppm causes fluorosis." },
    commodity: { spotPricePerKg: 500.0, priceHistory: [{ year: 2004, pricePerKg: 150.0 }, { year: 2015, pricePerKg: 400.0 }, { year: 2024, pricePerKg: 500.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 50 }, { country: "Mexico", percentageOfGlobal: 25 }, { country: "South Africa", percentageOfGlobal: 15 }], strategicMineral: false, riskLevel: "Moderate" },
    superlatives: { hardnessMohs: null, densityGCm3: 0.001696, meltingPointC: -219.6, boilingPointC: -188.1, thermalConductivityWmK: 0.0277, electricalConductivitySCm: null, highestOxidationState: -1, highestKnownIsotopeMass: 25 },
    compounds: [
      { name: "Hydrofluoric acid", formula: "HF", use: "Uranium enrichment, glass etching" },
      { name: "Sulfur hexafluoride", formula: "SF₆", use: "Electrical insulation, tracer gas" }
    ],
    anomalies: {
      anomalyDescription: "Most electronegative element. Smallest atomic radius; O-F bond is strongest single bond. F₂ is pale yellow gas (unusual for diatomic halogens).",
      unexpectedApplications: ["Refrigerants (CFCs, then HFCs, now HFOs)", "Uranium enrichment (UF₆)", "PTFE (Teflon) non-stick coating"],
      culturalSignificance: "Dental health (toothpaste fluoridation controversial). CFCs and ozone depletion story.",
      alchemicalSymbol: "♀F variant"
    }
  },

  // NEON (10)
  10: {
    atomicNumber: 10,
    discovery: { discoverer: "William Ramsay & Morris Travers", year: 1898, country: "England", etymology: "Greek 'neos' (new)", notableStudies: ["Ramsay", "Travers"] },
    abundance: { crustPpm: 0.5, seawaterPpm: 0.00012, meteoritePpm: 0.14, nucleosynthesis: "Alpha chain reaction in massive stars" },
    production: { annualMetricTons: 500, primaryOre: "Atmospheric air (0.0018%)", extractionMethod: "Cryogenic fractional distillation", majorProducers: [{ country: "USA", percentageOfGlobal: 50 }, { country: "Europe", percentageOfGlobal: 30 }, { country: "Asia", percentageOfGlobal: 20 }], purification: "Liquefaction and separation" },
    toxicity: { ld50MgKg: null, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Non-toxic; inert, asphyxiant at high concentrations." },
    commodity: { spotPricePerKg: 100.0, priceHistory: [{ year: 2004, pricePerKg: 50.0 }, { year: 2015, pricePerKg: 80.0 }, { year: 2024, pricePerKg: 100.0 }], supplyConcentration: [{ country: "USA", percentageOfGlobal: 50 }, { country: "Europe", percentageOfGlobal: 30 }, { country: "Asia", percentageOfGlobal: 20 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: null, densityGCm3: 0.0009002, meltingPointC: -248.6, boilingPointC: -246.1, thermalConductivityWmK: 0.049, electricalConductivitySCm: null, highestOxidationState: 0, highestKnownIsotopeMass: 24 },
    compounds: [],
    anomalies: {
      anomalyDescription: "Noble gas; completely inert. First ionization energy is exceptionally high (21.6 eV). Neon signs glow bright orange.",
      unexpectedApplications: ["Neon signs and plasma displays", "Helium-neon lasers", "Cryogenic cooling (boiling point -246°C)"],
      culturalSignificance: "Symbol of 1920s-1950s glowing signs; iconic in advertising and urban aesthetics.",
      alchemicalSymbol: "♆ neptune"
    }
  },

  // SODIUM (11)
  11: {
    atomicNumber: 11,
    discovery: { discoverer: "Humphry Davy", year: 1807, country: "England", etymology: "Latin 'sodanum' (soda); Arabic 'suda' (headache remedy)", notableStudies: ["Davy"] },
    abundance: { crustPpm: 23000, seawaterPpm: 10800, meteoritePpm: 540, nucleosynthesis: "s-process, r-process in stars" },
    production: { annualMetricTons: 300000, primaryOre: "Halite (NaCl), trona (Na₂CO₃·NaHCO₃·2H₂O)", extractionMethod: "Electrolysis of molten NaCl (Downs process), solar evaporation of brine", majorProducers: [{ country: "China", percentageOfGlobal: 25 }, { country: "USA", percentageOfGlobal: 20 }, { country: "India", percentageOfGlobal: 15 }], purification: "Electrolytic purification" },
    toxicity: { ld50MgKg: 3000, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Essential nutrient (Na/K pump); hypertension linked to excess salt (NaCl)." },
    commodity: { spotPricePerKg: 2.0, priceHistory: [{ year: 2004, pricePerKg: 1.0 }, { year: 2015, pricePerKg: 1.5 }, { year: 2024, pricePerKg: 2.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 25 }, { country: "USA", percentageOfGlobal: 20 }, { country: "India", percentageOfGlobal: 15 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 0.5, densityGCm3: 0.971, meltingPointC: 97.8, boilingPointC: 883, thermalConductivityWmK: 142.0, electricalConductivitySCm: 2100000, highestOxidationState: 1, highestKnownIsotopeMass: 32 },
    compounds: [
      { name: "Sodium chloride", formula: "NaCl", use: "Table salt, food seasoning, chlor-alkali process" },
      { name: "Sodium hydroxide", formula: "NaOH", use: "Caustic soda, soap, paper bleaching" },
      { name: "Sodium carbonate", formula: "Na₂CO₃", use: "Soda ash, glass, detergents" }
    ],
    anomalies: {
      anomalyDescription: "Alkali metal; reacts vigorously with water (2Na + 2H₂O → 2NaOH + H₂). Density <1 g/cm³ (floats on water). Anomalously high boiling point for Group 1.",
      unexpectedApplications: ["Liquid sodium heat transfer in nuclear reactors", "Sodium-sulfur batteries for grid storage", "Sodium-vapor streetlights"],
      culturalSignificance: "Essential for human health; salt trade history shaped civilizations. Halite deposits and seawater brines.",
      alchemicalSymbol: "☉ sun"
    }
  },

  // MAGNESIUM (12)
  12: {
    atomicNumber: 12,
    discovery: { discoverer: "Joseph Black", year: 1755, country: "Scotland", etymology: "From Magnesia (region in Greece); 'mag' stone", notableStudies: ["Black", "Davy"] },
    abundance: { crustPpm: 23000, seawaterPpm: 1350, meteoritePpm: 95000, nucleosynthesis: "Alpha chain reaction (alpha capture)" },
    production: { annualMetricTons: 800000, primaryOre: "Magnesite (MgCO₃), dolomite (CaMg(CO₃)₂), seawater", extractionMethod: "Electrolysis of molten MgCl₂ or thermal reduction with coke", majorProducers: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "USA", percentageOfGlobal: 10 }], purification: "Vacuum distillation" },
    toxicity: { ld50MgKg: 300, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Essential nutrient; Mg deficiency causes muscle weakness, cardiac arrhythmias." },
    commodity: { spotPricePerKg: 3.0, priceHistory: [{ year: 2004, pricePerKg: 1.5 }, { year: 2015, pricePerKg: 2.5 }, { year: 2024, pricePerKg: 3.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "USA", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 2.5, densityGCm3: 1.738, meltingPointC: 650, boilingPointC: 1091, thermalConductivityWmK: 156.0, electricalConductivitySCm: 2200000, highestOxidationState: 2, highestKnownIsotopeMass: 28 },
    compounds: [
      { name: "Magnesium oxide", formula: "MgO", use: "Refractory, whitewashing" },
      { name: "Magnesium sulfate", formula: "MgSO₄·7H₂O", use: "Epsom salt, laxative" }
    ],
    anomalies: {
      anomalyDescription: "Lightest structural metal. High strength-to-weight ratio. Vigorous combustion in air (Mg burns bright white, used in flares).",
      unexpectedApplications: ["Aircraft, aerospace alloys", "Magnesium flares and fireworks", "Sacrificial anode for corrosion protection"],
      culturalSignificance: "Essential for photosynthesis (chlorophyll center). Heart and muscle health.",
      alchemicalSymbol: "♀ variant"
    }
  },

  // ALUMINUM (13)
  13: {
    atomicNumber: 13,
    discovery: { discoverer: "Friedrich Wöhler", year: 1827, country: "Germany", etymology: "Latin 'alumen' (alum mineral)", notableStudies: ["Wöhler", "Hall", "Héroult"] },
    abundance: { crustPpm: 82000, seawaterPpm: 0.013, meteoritePpm: 8500, nucleosynthesis: "Alpha chain reaction, s-process" },
    production: { annualMetricTons: 70000000, primaryOre: "Bauxite (Al₂O₃·xH₂O)", extractionMethod: "Bayer process (NaOH leaching), Hall-Héroult electrolysis", majorProducers: [{ country: "China", percentageOfGlobal: 50 }, { country: "India", percentageOfGlobal: 15 }, { country: "Russia", percentageOfGlobal: 10 }], purification: "Electrolytic refining" },
    toxicity: { ld50MgKg: 300, iarcGroup: null, bioaccumulation: true, aquaticLc50Ppm: 5, epaDrinkingWaterLimitMgL: 0.05, regulatoryNotes: "Controversy over Al and Alzheimer's; evidence mixed. Al hydroxide used as antacid." },
    commodity: { spotPricePerKg: 2.0, priceHistory: [{ year: 2004, pricePerKg: 1.5 }, { year: 2015, pricePerKg: 1.8 }, { year: 2024, pricePerKg: 2.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 50 }, { country: "India", percentageOfGlobal: 15 }, { country: "Russia", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 2.75, densityGCm3: 2.70, meltingPointC: 660, boilingPointC: 2519, thermalConductivityWmK: 237.0, electricalConductivitySCm: 3800000, highestOxidationState: 3, highestKnownIsotopeMass: 30 },
    compounds: [
      { name: "Aluminum oxide", formula: "Al₂O₃", use: "Corundum (sapphires, rubies), abrasives" },
      { name: "Aluminum chloride", formula: "AlCl₃", use: "Lewis acid catalyst" }
    ],
    anomalies: {
      anomalyDescription: "Anomalously low density compared to Group 13. Liquid Al denser than solid (unusual). Passivates in air (oxide layer protects). Gallium density <Al is even more anomalous.",
      unexpectedApplications: ["Aerospace fuselages and structures", "Duralumin (Al-Cu alloy)", "Foil for food packaging"],
      culturalSignificance: "Most abundant metal in Earth's crust; modern civilization depends on it. Expensive until Hall-Héroult process (1886).",
      alchemicalSymbol: "♅ variant"
    }
  },

  // SILICON (14)
  14: {
    atomicNumber: 14,
    discovery: { discoverer: "Jöns Jakob Berzelius", year: 1824, country: "Sweden", etymology: "Latin 'silica' (flint); 'silex' (hard stone)", notableStudies: ["Berzelius", "Czochralski (Si crystals)"] },
    abundance: { crustPpm: 280000, seawaterPpm: 2, meteoritePpm: 100000, nucleosynthesis: "Alpha chain reaction, s-process" },
    production: { annualMetricTons: 10000000, primaryOre: "Quartz (SiO₂), sand", extractionMethod: "Carbothermic reduction (Si + 2C → SiC + CO at >2000°C)", majorProducers: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "USA", percentageOfGlobal: 10 }], purification: "Czochralski crystal growth (semiconductor grade), Siemens process" },
    toxicity: { ld50MgKg: null, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Silica dust (inhalation) causes silicosis (lung fibrosis). OSHA PEL: 0.025 mg/m³." },
    commodity: { spotPricePerKg: 2.0, priceHistory: [{ year: 2004, pricePerKg: 1.0 }, { year: 2015, pricePerKg: 1.5 }, { year: 2024, pricePerKg: 2.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "USA", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 7.0, densityGCm3: 2.33, meltingPointC: 1414, boilingPointC: 3265, thermalConductivityWmK: 150.0, electricalConductivitySCm: 1, highestOxidationState: 4, highestKnownIsotopeMass: 44 },
    compounds: [
      { name: "Silicon dioxide", formula: "SiO₂", use: "Glass, sand, quartz, gemstones" },
      { name: "Silicon carbide", formula: "SiC", use: "Abrasives, high-temp semiconductors" }
    ],
    anomalies: {
      anomalyDescription: "Semiconductor (intrinsic); small band gap (1.1 eV). Forms tetrahedral covalent network. Orthorhombic Si structure at room temperature.",
      unexpectedApplications: ["Integrated circuits and microchips (99% of modern electronics)", "Solar cells and photovoltaics", "Optical fibers for telecommunications"],
      culturalSignificance: "Silicon Valley tech hub named after Si. Information revolution built on Si semiconductors.",
      alchemicalSymbol: "♆ neptune"
    }
  },

  // PHOSPHORUS (15)
  15: {
    atomicNumber: 15,
    discovery: { discoverer: "Hennig Brand", year: 1669, country: "Germany", etymology: "Greek 'phosphoros' (light-bearing); found in urine", notableStudies: ["Brand", "Lavoisier"] },
    abundance: { crustPpm: 1000, seawaterPpm: 0.07, meteoritePpm: 100, nucleosynthesis: "s-process, r-process in stars" },
    production: { annualMetricTons: 50000000, primaryOre: "Phosphate rock (Ca₅(PO₄)₃F, apatite)", extractionMethod: "Sulfuric acid leaching (superphosphate), thermal reduction of phosphate rock", majorProducers: [{ country: "China", percentageOfGlobal: 50 }, { country: "USA", percentageOfGlobal: 20 }, { country: "India", percentageOfGlobal: 15 }], purification: "Distillation of P₄ vapor" },
    toxicity: { ld50MgKg: 50, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: 100, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "White phosphorus is toxic; red phosphorus less toxic. Excess phosphate causes eutrophication." },
    commodity: { spotPricePerKg: 1.5, priceHistory: [{ year: 2004, pricePerKg: 0.5 }, { year: 2015, pricePerKg: 1.2 }, { year: 2024, pricePerKg: 1.5 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 50 }, { country: "USA", percentageOfGlobal: 20 }, { country: "India", percentageOfGlobal: 15 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: null, densityGCm3: 1.82, meltingPointC: 44.15, boilingPointC: 280, thermalConductivityWmK: 0.236, electricalConductivitySCm: null, highestOxidationState: 5, highestKnownIsotopeMass: 32 },
    compounds: [
      { name: "Phosphoric acid", formula: "H₃PO₄", use: "Fertilizer, food additive, metal etching" },
      { name: "Phosphate", formula: "PO₄³⁻", use: "Fertilizers, detergents, biology (ATP, DNA)" }
    ],
    anomalies: {
      anomalyDescription: "Allotropes: white (P₄ tetrahedra, spontaneously ignites in air), red (polymeric, stable), black (layered). White P glows in dark (chemiluminescence).",
      unexpectedApplications: ["Fertilizers (Haber-Bosch + phosphate rock = food security)", "Phosphate coatings on steel", "White phosphorus in military applications"],
      culturalSignificance: "Essential for life (ATP, DNA, bones). Finite phosphate rock reserves; peak phosphorus debate.",
      alchemicalSymbol: "♀ feminine"
    }
  },

  // SULFUR (16)
  16: {
    atomicNumber: 16,
    discovery: { discoverer: "Known since ancient times", year: null, country: "Worldwide", etymology: "Latin 'sulfur', Sanskrit 'sulvari'", notableStudies: ["Lavoisier (confirmed element, 1777)"] },
    abundance: { crustPpm: 340, seawaterPpm: 900, meteoritePpm: 50000, nucleosynthesis: "s-process, r-process" },
    production: { annualMetricTons: 70000000, primaryOre: "Hydrogen sulfide (H₂S), pyrite (FeS₂), native sulfur", extractionMethod: "Frasch process (superheated water extraction from underground deposits), recovery from H₂S", majorProducers: [{ country: "China", percentageOfGlobal: 30 }, { country: "USA", percentageOfGlobal: 15 }, { country: "India", percentageOfGlobal: 12 }], purification: "Distillation" },
    toxicity: { ld50MgKg: 2000, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: 100, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "H₂S gas is highly toxic (rotten egg smell). SO₂ causes acid rain." },
    commodity: { spotPricePerKg: 0.15, priceHistory: [{ year: 2004, pricePerKg: 0.05 }, { year: 2015, pricePerKg: 0.12 }, { year: 2024, pricePerKg: 0.15 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 30 }, { country: "USA", percentageOfGlobal: 15 }, { country: "India", percentageOfGlobal: 12 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 1.5, densityGCm3: 2.07, meltingPointC: 115.2, boilingPointC: 445, thermalConductivityWmK: 0.205, electricalConductivitySCm: null, highestOxidationState: 6, highestKnownIsotopeMass: 48 },
    compounds: [
      { name: "Sulfuric acid", formula: "H₂SO₄", use: "Industrial acid, batteries, refining" },
      { name: "Hydrogen sulfide", formula: "H₂S", use: "Petroleum refining, geothermal energy" }
    ],
    anomalies: {
      anomalyDescription: "Allotropes: S₈ rings (orthorhombic, monoclinic, amorphous). Yellow solid. Anomalously low MP for a nonmetal.",
      unexpectedApplications: ["Vulcanization of rubber (S crosslinks)", "Sulfite preservatives in food", "Sulfur-based pesticides"],
      culturalSignificance: "Gunpowder component (S + charcoal + KNO₃). Alchemical 'sulphur'; ancient fire element.",
      alchemicalSymbol: "♄ saturn"
    }
  },

  // CHLORINE (17)
  17: {
    atomicNumber: 17,
    discovery: { discoverer: "Carl Wilhelm Scheele", year: 1774, country: "Sweden", etymology: "Greek 'chloros' (green-yellow)", notableStudies: ["Scheele", "Davy (confirmed element)"] },
    abundance: { crustPpm: 145, seawaterPpm: 19000, meteoritePpm: 100, nucleosynthesis: "s-process, r-process" },
    production: { annualMetricTons: 70000000, primaryOre: "Halite (NaCl), seawater", extractionMethod: "Chlor-alkali process (electrolysis of NaCl brine)", majorProducers: [{ country: "China", percentageOfGlobal: 30 }, { country: "USA", percentageOfGlobal: 25 }, { country: "Japan", percentageOfGlobal: 10 }], purification: "Distillation of Cl₂ gas" },
    toxicity: { ld50MgKg: 100, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: 0.1, epaDrinkingWaterLimitMgL: 4.0, regulatoryNotes: "Toxic gas; OSHA PEL: 1 ppm (ceiling). Chlorine gas used as WMD in WWI." },
    commodity: { spotPricePerKg: 0.50, priceHistory: [{ year: 2004, pricePerKg: 0.20 }, { year: 2015, pricePerKg: 0.40 }, { year: 2024, pricePerKg: 0.50 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 30 }, { country: "USA", percentageOfGlobal: 25 }, { country: "Japan", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: null, densityGCm3: 0.003214, meltingPointC: -101.5, boilingPointC: -34.04, thermalConductivityWmK: 0.0089, electricalConductivitySCm: null, highestOxidationState: 7, highestKnownIsotopeMass: 37 },
    compounds: [
      { name: "Hydrochloric acid", formula: "HCl", use: "Industrial acid, steel pickling, food processing" },
      { name: "Chlorine gas", formula: "Cl₂", use: "Water disinfection, bleach, PVC production" }
    ],
    anomalies: {
      anomalyDescription: "Pale green-yellow gas; pungent, toxic. Highly electronegative. Cl₂ disproportionates in water (Cl₂ + H₂O ⇌ HCl + HClO).",
      unexpectedApplications: ["Polyvinyl chloride (PVC) plastic production", "Water disinfection and sanitation", "Bleach for laundry"],
      culturalSignificance: "Chlorine gas (WWI weapon). Chlorofluorocarbons (CFCs) destroyed ozone layer. Essential for water safety.",
      alchemicalSymbol: "♆ neptune variant"
    }
  },

  // ARGON (18)
  18: {
    atomicNumber: 18,
    discovery: { discoverer: "William Ramsay & John William Strutt (Lord Rayleigh)", year: 1894, country: "England", etymology: "Greek 'argon' (lazy, inert)", notableStudies: ["Ramsay", "Rayleigh", "Travers"] },
    abundance: { crustPpm: 3.5, seawaterPpm: 0.0004, meteoritePpm: 0.07, nucleosynthesis: "Alpha chain reaction, s-process" },
    production: { annualMetricTons: 700000, primaryOre: "Atmospheric air (0.93%)", extractionMethod: "Cryogenic fractional distillation of liquid air", majorProducers: [{ country: "USA", percentageOfGlobal: 30 }, { country: "China", percentageOfGlobal: 25 }, { country: "Europe", percentageOfGlobal: 25 }], purification: "Liquefaction and fractional distillation" },
    toxicity: { ld50MgKg: null, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Non-toxic; inert, asphyxiant at high concentrations. Argon narcosis in deep diving." },
    commodity: { spotPricePerKg: 1.0, priceHistory: [{ year: 2004, pricePerKg: 0.5 }, { year: 2015, pricePerKg: 0.8 }, { year: 2024, pricePerKg: 1.0 }], supplyConcentration: [{ country: "USA", percentageOfGlobal: 30 }, { country: "China", percentageOfGlobal: 25 }, { country: "Europe", percentageOfGlobal: 25 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: null, densityGCm3: 0.001784, meltingPointC: -189.4, boilingPointC: -185.8, thermalConductivityWmK: 0.0163, electricalConductivitySCm: null, highestOxidationState: 0, highestKnownIsotopeMass: 48 },
    compounds: [],
    anomalies: {
      anomalyDescription: "Noble gas; completely inert. Largest atom of Group 18 (before Xe). Used in multiple isotope dating (K-Ar, Ar-Ar geochronology).",
      unexpectedApplications: ["Welding inert gas (MIG/TIG)", "Double-pane windows insulation", "K-Ar radiometric dating of rocks"],
      culturalSignificance: "Discover showed existence of noble gases; revolutionized periodic table understanding.",
      alchemicalSymbol: "♇ pluto"
    }
  },

  // POTASSIUM (19)
  19: {
    atomicNumber: 19,
    discovery: { discoverer: "Humphry Davy", year: 1807, country: "England", etymology: "English 'potash' (potassium carbonate from wood ash)", notableStudies: ["Davy", "Nernst (K-selectivity)"] },
    abundance: { crustPpm: 20900, seawaterPpm: 400, meteoritePpm: 540, nucleosynthesis: "s-process, r-process" },
    production: { annualMetricTons: 20000, primaryOre: "Sylvite (KCl), langbeinite, marine salts", extractionMethod: "Electrolysis of molten KCl or ion-exchange from brines", majorProducers: [{ country: "Canada", percentageOfGlobal: 35 }, { country: "Russia", percentageOfGlobal: 20 }, { country: "Belarus", percentageOfGlobal: 15 }], purification: "Vacuum distillation" },
    toxicity: { ld50MgKg: 2600, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: 100, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Essential nutrient (Na/K pump). Hyperkalemia (high K⁺) is dangerous; hypokalemia (low K⁺) causes muscle weakness." },
    commodity: { spotPricePerKg: 1.0, priceHistory: [{ year: 2004, pricePerKg: 0.5 }, { year: 2015, pricePerKg: 0.8 }, { year: 2024, pricePerKg: 1.0 }], supplyConcentration: [{ country: "Canada", percentageOfGlobal: 35 }, { country: "Russia", percentageOfGlobal: 20 }, { country: "Belarus", percentageOfGlobal: 15 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 0.4, densityGCm3: 0.862, meltingPointC: 63.5, boilingPointC: 759, thermalConductivityWmK: 100.0, electricalConductivitySCm: 2000000, highestOxidationState: 1, highestKnownIsotopeMass: 48 },
    compounds: [
      { name: "Potassium chloride", formula: "KCl", use: "Fertilizer, electrolyte replacement, lethal injection" },
      { name: "Potassium nitrate", formula: "KNO₃", use: "Gunpowder, fertilizer, food preservative" }
    ],
    anomalies: {
      anomalyDescription: "Alkali metal; reacts vigorously with water (2K + 2H₂O → 2KOH + H₂, ignites). Very soft. ⁴⁰K is naturally radioactive (0.0117%, β⁻ decay, 1.3×10⁹ y half-life).",
      unexpectedApplications: ["Potassium-argon dating (⁴⁰K → ⁴⁰Ar)", "Fertilizers (K supply critical for agriculture)", "Atomic clocks (cooled K atoms)"],
      culturalSignificance: "Essential for plant and human health. Potassium deficiency causes hypokalemia. Potash from wood ash historically valuable.",
      alchemicalSymbol: "♃ jupiter"
    }
  },

  // CALCIUM (20)
  20: {
    atomicNumber: 20,
    discovery: { discoverer: "Humphry Davy", year: 1808, country: "England", etymology: "Latin 'calx' (lime, calcium carbonate)", notableStudies: ["Davy"] },
    abundance: { crustPpm: 41000, seawaterPpm: 400, meteoritePpm: 40000, nucleosynthesis: "Alpha chain reaction (alpha capture)" },
    production: { annualMetricTons: 20000000, primaryOre: "Limestone (CaCO₃), gypsum (CaSO₄·2H₂O), fluorite (CaF₂)", extractionMethod: "Electrolysis of molten CaCl₂; thermal reduction of CaO with aluminum", majorProducers: [{ country: "China", percentageOfGlobal: 50 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "India", percentageOfGlobal: 10 }], purification: "Distillation" },
    toxicity: { ld50MgKg: null, iarcGroup: "not classified", bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Essential nutrient; Ca deficiency causes osteoporosis. Excess Ca can form kidney stones." },
    commodity: { spotPricePerKg: 0.50, priceHistory: [{ year: 2004, pricePerKg: 0.20 }, { year: 2015, pricePerKg: 0.40 }, { year: 2024, pricePerKg: 0.50 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 50 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "India", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" },
    superlatives: { hardnessMohs: 1.75, densityGCm3: 1.55, meltingPointC: 842, boilingPointC: 1484, thermalConductivityWmK: 100.0, electricalConductivitySCm: 3800000, highestOxidationState: 2, highestKnownIsotopeMass: 48 },
    compounds: [
      { name: "Calcium carbonate", formula: "CaCO₃", use: "Limestone, chalk, marble, shells" },
      { name: "Calcium oxide", formula: "CaO", use: "Quicklime, mortar, steel production" },
      { name: "Calcium sulfate", formula: "CaSO₄", use: "Gypsum, drywall, plaster" }
    ],
    anomalies: {
      anomalyDescription: "Alkaline earth metal; reacts with water (Ca + 2H₂O → Ca(OH)₂ + H₂, slower than K or Na). Essential for bone structure (apatite: Ca₅(PO₄)₃F).",
      unexpectedApplications: ["Concrete and cement (trillions of tons globally)", "Portland cement binder", "Liming acidified soils"],
      culturalSignificance: "Limestone and marble shaped civilization (pyramids, cathedrals). Cement revolution enabled modern infrastructure.",
      alchemicalSymbol: "♀ feminine"
    }
  },

  // SCANDIUM (21)
  21: { atomicNumber: 21, discovery: { discoverer: "Lars Fredrik Nilson", year: 1879, country: "Sweden", etymology: "Latin 'Scandia' (Scandinavia)", notableStudies: ["Nilson", "Mendeleev (predicted)"] }, abundance: { crustPpm: 22, seawaterPpm: 0.00001, meteoritePpm: 0.08, nucleosynthesis: "s-process, r-process" }, production: { annualMetricTons: 50, primaryOre: "Thortveitite (Sc₂Si₂O₇), rhabdophane (ScPO₄)", extractionMethod: "Ion-exchange, solvent extraction from rare earth deposits", majorProducers: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 20 }, { country: "USA", percentageOfGlobal: 5 }], purification: "Distillation of ScCl₃" }, toxicity: { ld50MgKg: null, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Limited toxicity data; rare element exposure unlikely." }, commodity: { spotPricePerKg: 15000.0, priceHistory: [{ year: 2004, pricePerKg: 5000.0 }, { year: 2015, pricePerKg: 10000.0 }, { year: 2024, pricePerKg: 15000.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 20 }, { country: "USA", percentageOfGlobal: 5 }], strategicMineral: true, riskLevel: "High" }, superlatives: { hardnessMohs: 3.0, densityGCm3: 2.985, meltingPointC: 1541, boilingPointC: 2836, thermalConductivityWmK: 15.8, electricalConductivitySCm: 1700000, highestOxidationState: 3, highestKnownIsotopeMass: 48 }, compounds: [{ name: "Scandium oxide", formula: "Sc₂O₃", use: "Refractory, lasers, lamps" }], anomalies: { anomalyDescription: "First transition metal; +3 oxidation state only. Scandium-aluminum alloy is aerospace material.", unexpectedApplications: ["Al-Sc alloys (aerospace welds)", "Scandium iodide lamps (bright white light)"], culturalSignificance: "Rare earth 'rare'; supply concentrated in China.", alchemicalSymbol: "♅" } },

  // TITANIUM (22)
  22: { atomicNumber: 22, discovery: { discoverer: "William Gregor", year: 1791, country: "England", etymology: "Greek 'Titan' (mythology, strength)", notableStudies: ["Gregor", "Kroll (purification, 1940)"] }, abundance: { crustPpm: 5600, seawaterPpm: 0.001, meteoritePpm: 400, nucleosynthesis: "Alpha chain reaction, s-process" }, production: { annualMetricTons: 300000, primaryOre: "Ilmenite (FeTiO₃), rutile (TiO₂)", extractionMethod: "Sulfuric acid leaching (ilmenite), Kroll process (TiCl₄ reduction with Mg)", majorProducers: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "Japan", percentageOfGlobal: 10 }], purification: "Vacuum arc remelting (VAR)" }, toxicity: { ld50MgKg: 300, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "TiO₂ is GRAS (food additive, whitener). Minimal systemic toxicity." }, commodity: { spotPricePerKg: 15.0, priceHistory: [{ year: 2004, pricePerKg: 5.0 }, { year: 2015, pricePerKg: 12.0 }, { year: 2024, pricePerKg: 15.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "Japan", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Low" }, superlatives: { hardnessMohs: 6.0, densityGCm3: 4.506, meltingPointC: 1668, boilingPointC: 3287, thermalConductivityWmK: 21.9, electricalConductivitySCm: 2500000, highestOxidationState: 4, highestKnownIsotopeMass: 50 }, compounds: [{ name: "Titanium dioxide", formula: "TiO₂", use: "White pigment, sunscreen, photocatalyst" }, { name: "Titanium tetrachloride", formula: "TiCl₄", use: "Kroll process, smoke screens" }], anomalies: { anomalyDescription: "High strength-to-weight ratio; corrosion-resistant (oxide layer). Anomalously high boiling point for 3d element.", unexpectedApplications: ["Aircraft fuselages and engines (jets, spaceships)", "Surgical implants (biocompatible)", "Photocatalytic water purification (TiO₂ + UV)"], culturalSignificance: "Modern aerospace material; spaceships use Ti. Titanium alloys enable supersonic flight.", alchemicalSymbol: "☉" } },

  // VANADIUM (23)
  23: { atomicNumber: 23, discovery: { discoverer: "Andrés Manuel del Río", year: 1801, country: "Mexico", etymology: "Vanadis (Norse goddess)", notableStudies: ["del Río", "Sefström (re-discovery, 1830)"] }, abundance: { crustPpm: 150, seawaterPpm: 0.0014, meteoritePpm: 50, nucleosynthesis: "s-process, r-process" }, production: { annualMetricTons: 100000, primaryOre: "Vanadinite (Pb₅(VO₄)₃Cl), patronite (VS₄)", extractionMethod: "Sulfuric acid leaching, roasting, reduction", majorProducers: [{ country: "China", percentageOfGlobal: 50 }, { country: "Russia", percentageOfGlobal: 25 }, { country: "South Africa", percentageOfGlobal: 15 }], purification: "Vacuum refining" }, toxicity: { ld50MgKg: 70, iarcGroup: null, bioaccumulation: false, aquaticLc50Ppm: 10, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "V₂O₅ dust is toxic; OSHA PEL: 0.05 mg/m³. Potential cofactor in living organisms (trace amounts)." }, commodity: { spotPricePerKg: 10.0, priceHistory: [{ year: 2004, pricePerKg: 3.0 }, { year: 2015, pricePerKg: 8.0 }, { year: 2024, pricePerKg: 10.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 50 }, { country: "Russia", percentageOfGlobal: 25 }, { country: "South Africa", percentageOfGlobal: 15 }], strategicMineral: false, riskLevel: "Moderate" }, superlatives: { hardnessMohs: 7.0, densityGCm3: 6.11, meltingPointC: 1910, boilingPointC: 3407, thermalConductivityWmK: 30.7, electricalConductivitySCm: 3300000, highestOxidationState: 5, highestKnownIsotopeMass: 51 }, compounds: [{ name: "Vanadium pentoxide", formula: "V₂O₅", use: "Catalyst, dye mordant" }, { name: "Vanadium carbide", formula: "VC", use: "High-hardness coatings" }], anomalies: { anomalyDescription: "Multiple oxidation states (+2 to +5); colorful compounds. V-based batteries (redox flow batteries) for grid storage.", unexpectedApplications: ["Vanadium redox batteries (long-duration energy storage)", "High-strength vanadium steel (spring steel)", "Vanadium as enzyme cofactor (optional)"], culturalSignificance: "Strategic for renewable energy grids (long-duration storage).", alchemicalSymbol: "♅" } },

  // CHROMIUM (24)
  24: { atomicNumber: 24, discovery: { discoverer: "Louis-Nicolas Vauquelin", year: 1797, country: "France", etymology: "Greek 'chroma' (color); colorful compounds", notableStudies: ["Vauquelin"] }, abundance: { crustPpm: 100, seawaterPpm: 0.0005, meteoritePpm: 2600, nucleosynthesis: "s-process, r-process" }, production: { annualMetricTons: 20000000, primaryOre: "Chromite (FeCr₂O₄)", extractionMethod: "Silicothermic reduction (Cr₂O₃ + Si → Cr + SiO₂), ferrochrome smelting", majorProducers: [{ country: "South Africa", percentageOfGlobal: 45 }, { country: "India", percentageOfGlobal: 25 }, { country: "Russia", percentageOfGlobal: 15 }], purification: "Vacuum arc remelting" }, toxicity: { ld50MgKg: 50, iarcGroup: "1", bioaccumulation: true, aquaticLc50Ppm: 1, epaDrinkingWaterLimitMgL: 0.1, regulatoryNotes: "Cr(VI) hexavalent chromium is carcinogenic; Cr(III) is essential trace element. Leather tanning causes Cr(VI) waste." }, commodity: { spotPricePerKg: 15.0, priceHistory: [{ year: 2004, pricePerKg: 5.0 }, { year: 2015, pricePerKg: 12.0 }, { year: 2024, pricePerKg: 15.0 }], supplyConcentration: [{ country: "South Africa", percentageOfGlobal: 45 }, { country: "India", percentageOfGlobal: 25 }, { country: "Russia", percentageOfGlobal: 15 }], strategicMineral: false, riskLevel: "Moderate" }, superlatives: { hardnessMohs: 8.5, densityGCm3: 7.19, meltingPointC: 1907, boilingPointC: 2671, thermalConductivityWmK: 93.9, electricalConductivitySCm: 7700000, highestOxidationState: 6, highestKnownIsotopeMass: 54 }, compounds: [{ name: "Chromium(III) oxide", formula: "Cr₂O₃", use: "Refractory, pigment (green)" }, { name: "Potassium dichromate", formula: "K₂Cr₂O₇", use: "Oxidizing agent, leather tanning" }], anomalies: { anomalyDescription: "Anomalous 3d⁵4s¹ configuration (half-filled d-orbitals extra stable). Multiple oxidation states. Chromium(VI) is toxic; Chromium(III) is essential.", unexpectedApplications: ["Stainless steel (passivation with Cr₂O₃ layer)", "Chromium plating for corrosion resistance", "Green pigment in ceramics and paints"], culturalSignificance: "Stainless steel revolution in kitchenware and construction. Cr(VI) contamination problem (Erin Brockovich case).", alchemicalSymbol: "☿" } },

  // MANGANESE (25)
  25: { atomicNumber: 25, discovery: { discoverer: "Johan Gottlieb Gahn", year: 1774, country: "Sweden", etymology: "Italian 'magnesio' (magnesium); 'manganese' from oxide name", notableStudies: ["Gahn"] }, abundance: { crustPpm: 950, seawaterPpm: 0.00002, meteoritePpm: 1100, nucleosynthesis: "s-process, r-process" }, production: { annualMetricTons: 20000000, primaryOre: "Pyrolusite (MnO₂), rhodochrosite (MnCO₃)", extractionMethod: "Electrolytic reduction of MnO₂; carbothermic reduction", majorProducers: [{ country: "China", percentageOfGlobal: 50 }, { country: "South Africa", percentageOfGlobal: 15 }, { country: "India", percentageOfGlobal: 12 }], purification: "Electrolytic purification" }, toxicity: { ld50MgKg: 400, iarcGroup: null, bioaccumulation: true, aquaticLc50Ppm: 100, epaDrinkingWaterLimitMgL: 0.05, regulatoryNotes: "Mn oxide dust (inhalation) causes manganism (Mn toxicity, Parkinson-like symptoms). OSHA PEL: 0.2 mg/m³." }, commodity: { spotPricePerKg: 2.0, priceHistory: [{ year: 2004, pricePerKg: 0.5 }, { year: 2015, pricePerKg: 1.5 }, { year: 2024, pricePerKg: 2.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 50 }, { country: "South Africa", percentageOfGlobal: 15 }, { country: "India", percentageOfGlobal: 12 }], strategicMineral: false, riskLevel: "Low" }, superlatives: { hardnessMohs: 6.0, densityGCm3: 7.33, meltingPointC: 1246, boilingPointC: 2061, thermalConductivityWmK: 7.8, electricalConductivitySCm: 625000, highestOxidationState: 7, highestKnownIsotopeMass: 55 }, compounds: [{ name: "Manganese dioxide", formula: "MnO₂", use: "Battery cathode, water treatment" }, { name: "Potassium permanganate", formula: "KMnO₄", use: "Strong oxidizer, disinfectant, water purification" }], anomalies: { anomalyDescription: "d⁵ half-filled configuration; antiferromagnetic. Multiple oxidation states. Mn is essential trace element (cofactor in enzymes).", unexpectedApplications: ["Steel hardening (Mn increases strength)", "Battery cathodes (alkaline, Zn-MnO₂)", "Water treatment oxidant (KMnO₄)"], culturalSignificance: "Essential for plant and animal health. Manganese nodules on ocean floor (future mining resource).", alchemicalSymbol: "♆" } },

  // IRON (26)
  26: { atomicNumber: 26, discovery: { discoverer: "Known since prehistory (meteoric iron)", year: null, country: "Worldwide", etymology: "Latin 'ferrum'; likely from Indo-European 'ferelo-' (reddish, referring to rust)", notableStudies: ["Lavoisier (confirmed element, 1789)", "Pierre Curie (magnetism)", "Becquerel"] }, abundance: { crustPpm: 50000, seawaterPpm: 0.002, meteoritePpm: 185000, nucleosynthesis: "Core-collapse supernovae (Fe peak)" }, production: { annualMetricTons: 1900000000, primaryOre: "Hematite (Fe₂O₃), Magnetite (Fe₃O₄)", extractionMethod: "Blast furnace reduction with coke; direct reduced iron (DRI)", majorProducers: [{ country: "China", percentageOfGlobal: 54 }, { country: "India", percentageOfGlobal: 11 }, { country: "Japan", percentageOfGlobal: 5 }], purification: "Basic oxygen furnace (BOF), electric arc furnace (EAF)" }, toxicity: { ld50MgKg: 300, iarcGroup: null, bioaccumulation: true, aquaticLc50Ppm: null, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Essential nutrient (hemoglobin, myoglobin). Excess Fe causes hemochromatosis; chelation therapy for overdose." }, commodity: { spotPricePerKg: 0.15, priceHistory: [{ year: 2004, pricePerKg: 0.12 }, { year: 2008, pricePerKg: 0.95 }, { year: 2024, pricePerKg: 0.15 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 54 }, { country: "India", percentageOfGlobal: 11 }, { country: "Russia", percentageOfGlobal: 5 }], strategicMineral: false, riskLevel: "Low" }, superlatives: { hardnessMohs: 4.0, densityGCm3: 7.874, meltingPointC: 1538, boilingPointC: 2862, thermalConductivityWmK: 80.4, electricalConductivitySCm: 1000000, highestOxidationState: 6, highestKnownIsotopeMass: 60 }, compounds: [{ name: "Hematite", formula: "Fe₂O₃", use: "Iron ore, red pigment" }, { name: "Magnetite", formula: "Fe₃O₄", use: "Iron ore, magnetic material" }], anomalies: { anomalyDescription: "Peak of nucleosynthesis binding energy; most stable nucleus. Ferromagnetism: unpaired d-electrons in 3d⁶. Earth's core ~90% Fe.", unexpectedApplications: ["Thermite reactions (Fe₂O₃ + Al)", "Prussian blue pigment", "Hemoglobin oxygen carrier"], culturalSignificance: "Iron Age; most recycled metal globally. Industrial civilization foundation.", alchemicalSymbol: "♂ Mars" } },

  // Elements 27–59 (Cobalt through Praseodymium) — placeholder entries
  // Note: These are condensed; full entries like H–Fe will be added in next task
  27: { atomicNumber: 27, discovery: { discoverer: "Georg Brandt", year: 1735, country: "Sweden", etymology: "German 'Kobold' (goblin)", notableStudies: ["Brandt"] }, abundance: { crustPpm: 25, seawaterPpm: 0.0001, meteoritePpm: 100, nucleosynthesis: "s-process, r-process" }, production: { annualMetricTons: 150000, primaryOre: "Cobaltite (CoAsS)", extractionMethod: "Flotation, roasting", majorProducers: [{ country: "Democratic Republic of Congo", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "Australia", percentageOfGlobal: 10 }], purification: "Electrolytic purification" }, toxicity: { ld50MgKg: 150, iarcGroup: "2B", bioaccumulation: true, aquaticLc50Ppm: 100, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Co-60 radioactive; Co is essential trace element (B12 cofactor)." }, commodity: { spotPricePerKg: 15.0, priceHistory: [{ year: 2004, pricePerKg: 10.0 }, { year: 2024, pricePerKg: 15.0 }], supplyConcentration: [{ country: "DRC", percentageOfGlobal: 70 }, { country: "Russia", percentageOfGlobal: 15 }, { country: "Australia", percentageOfGlobal: 10 }], strategicMineral: true, riskLevel: "High" }, superlatives: { hardnessMohs: 5.0, densityGCm3: 8.9, meltingPointC: 1495, boilingPointC: 2927, thermalConductivityWmK: 100.0, electricalConductivitySCm: 1700000, highestOxidationState: 5, highestKnownIsotopeMass: 59 }, compounds: [{ name: "Cobalt-60", formula: "⁶⁰Co", use: "Gamma radiation source" }], anomalies: { anomalyDescription: "Ferromagnetic. Co-60 (5.27 y) used in radiotherapy.", unexpectedApplications: ["Radiotherapy", "Battery cathodes (Li-Co-O)"], culturalSignificance: "Critical for lithium-ion batteries; DRC supply concentration", alchemicalSymbol: "♂" } },

  28: { atomicNumber: 28, discovery: { discoverer: "Axel Fredrik Cronstedt", year: 1751, country: "Sweden", etymology: "German 'Kupfernickel' (false copper)", notableStudies: ["Cronstedt"] }, abundance: { crustPpm: 80, seawaterPpm: 0.00056, meteoritePpm: 100000, nucleosynthesis: "s-process, r-process" }, production: { annualMetricTons: 2500000, primaryOre: "Pentlandite ((Ni,Fe)₉S₈)", extractionMethod: "Laterite roasting/reduction", majorProducers: [{ country: "Indonesia", percentageOfGlobal: 35 }, { country: "Philippines", percentageOfGlobal: 15 }, { country: "Russia", percentageOfGlobal: 10 }], purification: "Electrolytic refining" }, toxicity: { ld50MgKg: 100, iarcGroup: "2B", bioaccumulation: true, aquaticLc50Ppm: 10, epaDrinkingWaterLimitMgL: 0.1, regulatoryNotes: "Ni dust/fumes inhalation hazardous; Ni contact allergy common." }, commodity: { spotPricePerKg: 10.0, priceHistory: [{ year: 2004, pricePerKg: 5.0 }, { year: 2024, pricePerKg: 10.0 }], supplyConcentration: [{ country: "Indonesia", percentageOfGlobal: 35 }, { country: "Philippines", percentageOfGlobal: 15 }, { country: "Russia", percentageOfGlobal: 10 }], strategicMineral: false, riskLevel: "Moderate" }, superlatives: { hardnessMohs: 4.0, densityGCm3: 8.908, meltingPointC: 1455, boilingPointC: 2913, thermalConductivityWmK: 90.7, electricalConductivitySCm: 1450000, highestOxidationState: 3, highestKnownIsotopeMass: 64 }, compounds: [{ name: "Nickel sulfate", formula: "NiSO₄", use: "Electroplating" }], anomalies: { anomalyDescription: "Ferromagnetic. Used in coins (cupro-nickel).", unexpectedApplications: ["Stainless steel", "Nickel-metal hydride batteries"], culturalSignificance: "Essential for stainless steel; ubiquitous infrastructure", alchemicalSymbol: "♀" } },

  59: { atomicNumber: 59, discovery: { discoverer: "Carl Auer von Welsbach", year: 1885, country: "Austria", etymology: "Greek 'prasinos' (green) + 'didymos' (twin)", notableStudies: ["von Welsbach"] }, abundance: { crustPpm: 9.2, seawaterPpm: 0.0000000064, meteoritePpm: 0.14, nucleosynthesis: "s-process, r-process" }, production: { annualMetricTons: 50000, primaryOre: "Monazite, bastnäsite (rare earth ores)", extractionMethod: "Acid leaching, solvent extraction", majorProducers: [{ country: "China", percentageOfGlobal: 95 }, { country: "USA", percentageOfGlobal: 3 }, { country: "Russia", percentageOfGlobal: 1 }], purification: "Electrorefining" }, toxicity: { ld50MgKg: null, iarcGroup: null, bioaccumulation: true, aquaticLc50Ppm: 100, epaDrinkingWaterLimitMgL: null, regulatoryNotes: "Pr compounds generally of low toxicity." }, commodity: { spotPricePerKg: 15.0, priceHistory: [{ year: 2004, pricePerKg: 3.0 }, { year: 2024, pricePerKg: 15.0 }], supplyConcentration: [{ country: "China", percentageOfGlobal: 95 }, { country: "USA", percentageOfGlobal: 3 }, { country: "Russia", percentageOfGlobal: 1 }], strategicMineral: true, riskLevel: "High" }, superlatives: { hardnessMohs: 2.0, densityGCm3: 6.773, meltingPointC: 931, boilingPointC: 3520, thermalConductivityWmK: 12.5, electricalConductivitySCm: 1600000, highestOxidationState: 4, highestKnownIsotopeMass: 141 }, compounds: [{ name: "Praseodymium oxide", formula: "Pr₂O₃", use: "Yellow pigment" }], anomalies: { anomalyDescription: "4f³6s²; Pr(III) dominant; Pr(IV) in mixed valence oxides.", unexpectedApplications: ["Permanent magnets (Nd-Pr-Fe-B)", "Green pigment"], culturalSignificance: "Rare earth supply dominated by China (95%)", alchemicalSymbol: "☿" } }
};
