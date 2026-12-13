export interface Commodity {
  element: string;
  atomicNumber: number;
  priceHistory: Array<{year: number; price: number}>;
  supplyByCountry: Array<{country: string; percentage: number}>;
  unit: "$/kg" | "$/troy oz";
  spotPrice: number;
  spotDate: string;
  riskLevel: "Low" | "Moderate" | "High";
  industries: string[];
  strategicMineral: boolean;
}

export const commoditiesMock: Commodity[] = [
  {
    element: 'Copper',
    atomicNumber: 29,
    priceHistory: [
      {year: 2004, price: 3.0},
      {year: 2008, price: 3.5},
      {year: 2011, price: 9.5},
      {year: 2015, price: 2.1},
      {year: 2020, price: 2.75},
      {year: 2024, price: 8.5},
    ],
    supplyByCountry: [
      {country: 'Chile', percentage: 28},
      {country: 'Peru', percentage: 12},
      {country: 'China', percentage: 9},
    ],
    unit: '$/kg',
    spotPrice: 8.5,
    spotDate: '2024-12-12',
    riskLevel: 'Low',
    industries: ['electronics', 'construction', 'renewable energy'],
    strategicMineral: false,
  },
  {
    element: 'Lithium',
    atomicNumber: 3,
    priceHistory: [
      {year: 2004, price: 3.0},
      {year: 2008, price: 5.5},
      {year: 2015, price: 6.0},
      {year: 2020, price: 7.5},
      {year: 2022, price: 60.0},
      {year: 2024, price: 15.0},
    ],
    supplyByCountry: [
      {country: 'Australia', percentage: 50},
      {country: 'Chile', percentage: 28},
      {country: 'China', percentage: 15},
    ],
    unit: '$/kg',
    spotPrice: 15.0,
    spotDate: '2024-12-12',
    riskLevel: 'Moderate',
    industries: ['batteries', 'electronics', 'pharmaceuticals'],
    strategicMineral: true,
  },
  {
    element: 'Gold',
    atomicNumber: 79,
    priceHistory: [
      {year: 2004, price: 15.0},
      {year: 2008, price: 20.0},
      {year: 2012, price: 50.0},
      {year: 2016, price: 35.0},
      {year: 2020, price: 55.0},
      {year: 2024, price: 65.0},
    ],
    supplyByCountry: [
      {country: 'China', percentage: 11},
      {country: 'Australia', percentage: 10},
      {country: 'Russia', percentage: 6},
    ],
    unit: '$/troy oz',
    spotPrice: 65.0,
    spotDate: '2024-12-12',
    riskLevel: 'Low',
    industries: ['jewelry', 'electronics', 'dentistry'],
    strategicMineral: false,
  },
  {
    element: 'Cobalt',
    atomicNumber: 27,
    priceHistory: [
      {year: 2004, price: 15.0},
      {year: 2010, price: 20.0},
      {year: 2016, price: 25.0},
      {year: 2018, price: 90.0},
      {year: 2020, price: 12.0},
      {year: 2024, price: 22.0},
    ],
    supplyByCountry: [
      {country: 'Democratic Republic of Congo', percentage: 65},
      {country: 'Zambia', percentage: 7},
      {country: 'Russia', percentage: 5},
    ],
    unit: '$/kg',
    spotPrice: 22.0,
    spotDate: '2024-12-12',
    riskLevel: 'High',
    industries: ['batteries', 'aerospace', 'electronics'],
    strategicMineral: true,
  },
  {
    element: 'Rare Earth Elements (Dysprosium)',
    atomicNumber: 66,
    priceHistory: [
      {year: 2004, price: 20.0},
      {year: 2011, price: 500.0},
      {year: 2015, price: 80.0},
      {year: 2020, price: 150.0},
      {year: 2022, price: 300.0},
      {year: 2024, price: 200.0},
    ],
    supplyByCountry: [
      {country: 'China', percentage: 85},
      {country: 'Myanmar', percentage: 8},
      {country: 'USA', percentage: 2},
    ],
    unit: '$/kg',
    spotPrice: 200.0,
    spotDate: '2024-12-12',
    riskLevel: 'High',
    industries: ['magnets', 'electronics', 'renewable energy'],
    strategicMineral: true,
  },
  {
    element: 'Silver',
    atomicNumber: 47,
    priceHistory: [
      {year: 2004, price: 0.2},
      {year: 2008, price: 0.15},
      {year: 2011, price: 0.8},
      {year: 2015, price: 0.16},
      {year: 2020, price: 0.23},
      {year: 2024, price: 0.78},
    ],
    supplyByCountry: [
      {country: 'Mexico', percentage: 24},
      {country: 'China', percentage: 11},
      {country: 'Russia', percentage: 6},
    ],
    unit: '$/troy oz',
    spotPrice: 0.78,
    spotDate: '2024-12-12',
    riskLevel: 'Low',
    industries: ['electronics', 'jewelry', 'solar'],
    strategicMineral: false,
  },
  {
    element: 'Nickel',
    atomicNumber: 28,
    priceHistory: [
      {year: 2004, price: 8.0},
      {year: 2008, price: 7.0},
      {year: 2011, price: 20.0},
      {year: 2015, price: 4.5},
      {year: 2020, price: 5.8},
      {year: 2024, price: 8.5},
    ],
    supplyByCountry: [
      {country: 'Indonesia', percentage: 35},
      {country: 'Philippines', percentage: 12},
      {country: 'Russia', percentage: 6},
    ],
    unit: '$/kg',
    spotPrice: 8.5,
    spotDate: '2024-12-12',
    riskLevel: 'Moderate',
    industries: ['batteries', 'stainless steel', 'aerospace'],
    strategicMineral: true,
  },
];
