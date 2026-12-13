export interface ElementHunt {
  atomicNumber: number;
  element: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  locations: Array<{
    name: string;
    description: string;
    funFact?: string;
  }>;
}

export const elementHuntsMock: ElementHunt[] = [
  {
    atomicNumber: 1,
    element: 'Hydrogen',
    difficulty: 'Hard',
    locations: [
      {
        name: 'Water (H₂O)',
        description: 'Found in all water sources, plants, and living organisms',
        funFact: 'Water is the most abundant compound containing hydrogen on Earth',
      },
      {
        name: 'Natural Gas',
        description: 'Primary component of methane (CH₄) in home heating',
        funFact: 'Natural gas is odorless; mercaptan is added so we can smell leaks',
      },
      {
        name: 'Plastics',
        description: 'All organic polymers contain hydrogen',
        funFact: 'Plastic bags, bottles, and toys all contain hydrogen atoms',
      },
    ],
  },
  {
    atomicNumber: 6,
    element: 'Carbon',
    difficulty: 'Easy',
    locations: [
      {
        name: 'Pencil Lead',
        description: 'Graphite (pure carbon) in pencil cores',
        funFact: 'Despite its name, pencil "lead" is actually graphite, not lead',
      },
      {
        name: 'Charcoal',
        description: 'Burnt wood or coconut shells',
        funFact: 'Charcoal is used in water filters and air purifiers',
      },
      {
        name: 'Diamonds',
        description: 'Carbon atoms arranged in a crystal lattice',
        funFact: 'Diamond is the hardest naturally occurring material',
      },
      {
        name: 'Coal',
        description: 'Fossilized plant material, mostly carbon',
        funFact: 'Coal formed over 300 million years ago from ancient forests',
      },
    ],
  },
  {
    atomicNumber: 7,
    element: 'Nitrogen',
    difficulty: 'Medium',
    locations: [
      {
        name: 'Air',
        description: 'Nitrogen makes up 78% of Earth\'s atmosphere',
        funFact: 'Nitrogen is invisible, odorless, and makes up most of the air we breathe',
      },
      {
        name: 'Fertilizer',
        description: 'Nitrogen compounds in garden and agricultural fertilizer',
        funFact: 'The Haber process synthesizes ammonia from N₂, feeding billions',
      },
      {
        name: 'Protein',
        description: 'All amino acids and proteins contain nitrogen',
        funFact: 'Nitrogen is essential for life; it\'s in your muscle and hair',
      },
    ],
  },
  {
    atomicNumber: 8,
    element: 'Oxygen',
    difficulty: 'Easy',
    locations: [
      {
        name: 'Air',
        description: 'Oxygen makes up 21% of Earth\'s atmosphere',
        funFact: 'You breathe in about 550 liters of oxygen per day',
      },
      {
        name: 'Water',
        description: 'H₂O contains 89% oxygen by mass',
        funFact: 'The name "oxygen" means "acid-maker" in Greek',
      },
      {
        name: 'Sand & Rocks',
        description: 'Silicon dioxide (SiO₂) and other oxides in soil',
        funFact: 'Oxygen is the third most abundant element in the universe',
      },
    ],
  },
  {
    atomicNumber: 26,
    element: 'Iron',
    difficulty: 'Easy',
    locations: [
      {
        name: 'Nails & Hardware',
        description: 'Iron and steel nails, bolts, and screws',
        funFact: 'Steel is an alloy of iron with carbon; it\'s stronger than pure iron',
      },
      {
        name: 'Refrigerator',
        description: 'Iron and steel body and frame',
        funFact: 'A typical refrigerator contains about 30 kg of steel',
      },
      {
        name: 'Car Body',
        description: 'Cars are primarily made of steel and iron alloys',
        funFact: 'Iron oxidizes to form rust, which is why cars need paint',
      },
      {
        name: 'Blood',
        description: 'Iron in hemoglobin carries oxygen in your blood',
        funFact: 'Your body contains about 4 grams of iron; enough to make a nail',
      },
    ],
  },
  {
    atomicNumber: 29,
    element: 'Copper',
    difficulty: 'Easy',
    locations: [
      {
        name: 'Electrical Wiring',
        description: 'Copper wires in walls, power cords, and devices',
        funFact: 'Copper is the second-best electrical conductor, after silver',
      },
      {
        name: 'Pennies (pre-1982)',
        description: 'US pennies minted before 1982 are 95% copper',
        funFact: 'People hoard pre-1982 pennies when copper prices spike',
      },
      {
        name: 'Circuit Boards',
        description: 'Copper traces on PCBs in electronics',
        funFact: 'Copper has been used for 10,000 years, since the Bronze Age',
      },
      {
        name: 'Plumbing Pipes',
        description: 'Copper pipes in homes and buildings',
        funFact: 'Copper is naturally antimicrobial, killing bacteria on contact',
      },
    ],
  },
  {
    atomicNumber: 47,
    element: 'Silver',
    difficulty: 'Medium',
    locations: [
      {
        name: 'Jewelry & Coins',
        description: 'Sterling silver (92.5% silver) in rings, necklaces, and old coins',
        funFact: 'Silver is the most electrically conductive metal',
      },
      {
        name: 'Phone Contacts',
        description: 'Silver-plated connectors in phones and electronics',
        funFact: 'Silver\'s high conductivity makes it ideal for electronic contacts',
      },
      {
        name: 'Photography',
        description: 'Silver halides in old photographic films',
        funFact: 'Photography was invented using silver compounds in the 1800s',
      },
      {
        name: 'Mirrors',
        description: 'Silver coating on the back of mirrors',
        funFact: 'The reflective coating on mirrors has been silver for centuries',
      },
    ],
  },
  {
    atomicNumber: 79,
    element: 'Gold',
    difficulty: 'Medium',
    locations: [
      {
        name: 'Wedding Rings & Jewelry',
        description: 'Gold is a classic jewelry metal due to its beauty and durability',
        funFact: 'Gold is so malleable that 1 ounce can be beaten into a 1-acre sheet',
      },
      {
        name: 'Phone Circuit Boards',
        description: 'Gold plating on electronic connectors and circuit board traces',
        funFact: 'Your phone contains about 50 mg of gold in its circuitry',
      },
      {
        name: 'Dental Fillings',
        description: 'Gold is used in some dental crowns and fillings',
        funFact: 'Gold is biologically inert and doesn\'t react with mouth chemistry',
      },
      {
        name: 'Trophies & Medals',
        description: 'Olympic medals and trophies are gold-plated',
        funFact: 'Olympic gold medals are only 6 grams of gold plating on silver',
      },
    ],
  },
  {
    atomicNumber: 92,
    element: 'Uranium',
    difficulty: 'Hard',
    locations: [
      {
        name: 'Uranium Glass',
        description: 'Old decorative glassware containing uranium oxide (pre-1950s)',
        funFact: 'Uranium glass glows bright green under UV light (black light)',
      },
      {
        name: 'Smoke Detectors',
        description: 'Americium-241 in ionization smoke detectors (not uranium, but radioactive)',
        funFact: 'A single smoke detector contains a small amount of radioactive material',
      },
      {
        name: 'Ceramic Glazes',
        description: 'Some vintage orange or yellow ceramic dishes contain uranium',
        funFact: 'Uranium ceramics are mildly radioactive but generally safe if not consumed from',
      },
    ],
  },
];
