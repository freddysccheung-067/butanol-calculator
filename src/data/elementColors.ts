import type { ElementCategory } from '../types/element';

export const CATEGORY_COLORS: Record<ElementCategory, string> = {
  'alkali-metal':          'var(--cat-alkali)',
  'alkaline-earth-metal':  'var(--cat-alkaline)',
  'transition-metal':      'var(--cat-transition)',
  'post-transition-metal': 'var(--cat-post)',
  'metalloid':             'var(--cat-metalloid)',
  'reactive-nonmetal':     'var(--cat-nonmetal)',
  'noble-gas':             'var(--cat-noble)',
  'lanthanide':            'var(--cat-lanthanide)',
  'actinide':              'var(--cat-actinide)',
  'unknown':               'var(--cat-unknown)',
};

// Resolved hex values for heatmap interpolation (must match :root CSS token values)
export const CATEGORY_HEX: Record<ElementCategory, string> = {
  'alkali-metal':          '#C0392B',
  'alkaline-earth-metal':  '#E67E22',
  'transition-metal':      '#2980B9',
  'post-transition-metal': '#16A085',
  'metalloid':             '#8E6B1A',
  'reactive-nonmetal':     '#27AE60',
  'noble-gas':             '#7D3C98',
  'lanthanide':            '#B03070',
  'actinide':              '#B7770D',
  'unknown':               '#7F8C8D',
};

export const PHASE_COLORS = {
  solid:   'var(--phase-solid)',
  liquid:  'var(--phase-liquid)',
  gas:     'var(--phase-gas)',
  unknown: 'var(--phase-unknown)',
} as const;
