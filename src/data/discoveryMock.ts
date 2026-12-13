export interface DiscoveryRecord {
  atomicNumber: number;
  element: string;
  year: number | null;
  discoverer: string;
  country: string;
}

export const discoveryData: DiscoveryRecord[] = [
  // Ancient (known since prehistory)
  { atomicNumber: 1, element: 'Hydrogen', year: 1766, discoverer: 'Henry Cavendish', country: 'England' },
  { atomicNumber: 6, element: 'Carbon', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },
  { atomicNumber: 7, element: 'Nitrogen', year: 1772, discoverer: 'Daniel Rutherford', country: 'Scotland' },
  { atomicNumber: 8, element: 'Oxygen', year: 1774, discoverer: 'Joseph Priestley', country: 'England' },
  { atomicNumber: 15, element: 'Phosphorus', year: 1669, discoverer: 'Hennig Brandt', country: 'Germany' },
  { atomicNumber: 16, element: 'Sulfur', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },
  { atomicNumber: 29, element: 'Copper', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },
  { atomicNumber: 47, element: 'Silver', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },
  { atomicNumber: 79, element: 'Gold', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },

  // 1700s
  { atomicNumber: 11, element: 'Sodium', year: 1807, discoverer: 'Humphry Davy', country: 'England' },
  { atomicNumber: 12, element: 'Magnesium', year: 1808, discoverer: 'Humphry Davy', country: 'England' },
  { atomicNumber: 13, element: 'Aluminum', year: 1825, discoverer: 'Hans Christian Ørsted', country: 'Denmark' },
  { atomicNumber: 14, element: 'Silicon', year: 1823, discoverer: 'Jöns Berzelius', country: 'Sweden' },
  { atomicNumber: 17, element: 'Chlorine', year: 1774, discoverer: 'Carl Wilhelm Scheele', country: 'Sweden' },
  { atomicNumber: 19, element: 'Potassium', year: 1807, discoverer: 'Humphry Davy', country: 'England' },
  { atomicNumber: 20, element: 'Calcium', year: 1808, discoverer: 'Humphry Davy', country: 'England' },

  // 1800s
  { atomicNumber: 26, element: 'Iron', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },
  { atomicNumber: 28, element: 'Nickel', year: 1751, discoverer: 'Axel Fredrik Cronstedt', country: 'Sweden' },
  { atomicNumber: 30, element: 'Zinc', year: 1746, discoverer: 'Andreas Marggraf', country: 'Germany' },
  { atomicNumber: 50, element: 'Tin', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },
  { atomicNumber: 82, element: 'Lead', year: null, discoverer: 'Known since prehistory', country: 'Worldwide' },

  // 1800s expansion
  { atomicNumber: 2, element: 'Helium', year: 1868, discoverer: 'Pierre Jules César Janssen', country: 'France' },
  { atomicNumber: 10, element: 'Neon', year: 1898, discoverer: 'William Ramsay', country: 'England' },
  { atomicNumber: 18, element: 'Argon', year: 1894, discoverer: 'William Ramsay', country: 'England' },
  { atomicNumber: 25, element: 'Manganese', year: 1774, discoverer: 'Johann Gahn', country: 'Sweden' },
  { atomicNumber: 27, element: 'Cobalt', year: 1735, discoverer: 'Georg Brandt', country: 'Sweden' },
  { atomicNumber: 33, element: 'Arsenic', year: 1250, discoverer: 'Albert the Great', country: 'Germany' },
  { atomicNumber: 35, element: 'Bromine', year: 1826, discoverer: 'Antoine-Jérôme Balard', country: 'France' },
  { atomicNumber: 53, element: 'Iodine', year: 1811, discoverer: 'Bernard Courtois', country: 'France' },
  { atomicNumber: 80, element: 'Mercury', year: null, discoverer: 'Known since antiquity', country: 'Worldwide' },

  // 1900s rare earths and actinides
  { atomicNumber: 92, element: 'Uranium', year: 1789, discoverer: 'Martin Heinrich Klaproth', country: 'Germany' },
  { atomicNumber: 65, element: 'Terbium', year: 1843, discoverer: 'Carl Gustaf Mosander', country: 'Sweden' },
  { atomicNumber: 67, element: 'Holmium', year: 1878, discoverer: 'Per Teodor Cleve', country: 'Sweden' },
  { atomicNumber: 68, element: 'Erbium', year: 1842, discoverer: 'Carl Gustaf Mosander', country: 'Sweden' },
  { atomicNumber: 70, element: 'Ytterbium', year: 1878, discoverer: 'Jean Charles Galissard de Marignac', country: 'Switzerland' },

  // Modern (synthetic)
  { atomicNumber: 43, element: 'Technetium', year: 1937, discoverer: 'Emilio Segrè', country: 'Italy' },
  { atomicNumber: 61, element: 'Promethium', year: 1945, discoverer: 'Jacob A. Marinsky', country: 'USA' },
  { atomicNumber: 93, element: 'Neptunium', year: 1940, discoverer: 'Edwin McMillan', country: 'USA' },
  { atomicNumber: 94, element: 'Plutonium', year: 1940, discoverer: 'Glenn T. Seaborg', country: 'USA' },
  { atomicNumber: 118, element: 'Oganesson', year: 2006, discoverer: 'Joint Inst. for Nuclear Research', country: 'Russia' },
];

export const discoveryStatsByCountry = (data: DiscoveryRecord[]) => {
  const counts: Record<string, number> = {};
  data.forEach(d => {
    if (d.country) counts[d.country] = (counts[d.country] || 0) + 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
};

export const discoveryStatsByCentury = (data: DiscoveryRecord[]) => {
  const counts: Record<number, number> = {};
  data.forEach(d => {
    if (d.year) {
      const century = Math.floor(d.year / 100) * 100;
      counts[century] = (counts[century] || 0) + 1;
    }
  });
  return Object.entries(counts).sort((a, b) => Number(a[0]) - Number(b[0])).map(([c, count]) => ({
    century: Number(c),
    count,
  }));
};
