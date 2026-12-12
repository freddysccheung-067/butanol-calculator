import { elements } from '../data/elements';

export interface ParsedFormula {
  formula: string;
  molarMass: number;
  breakdown: Array<{ symbol: string; count: number; mass: number; percent: number }>;
  valid: boolean;
  error?: string;
}

type ElementCounts = Record<string, number>;

function parseNumber(chars: string[], pos: { i: number }): number {
  let numStr = '';
  while (pos.i < chars.length && /\d/.test(chars[pos.i])) {
    numStr += chars[pos.i++];
  }
  return numStr ? parseInt(numStr, 10) : 0;
}

function parseGroup(chars: string[], pos: { i: number }): ElementCounts {
  const counts: ElementCounts = {};

  while (pos.i < chars.length && chars[pos.i] !== ')') {
    const ch = chars[pos.i];

    if (ch === '(') {
      pos.i++; // skip '('
      const inner = parseGroup(chars, pos);
      pos.i++; // skip ')'
      const mult = parseNumber(chars, pos) || 1;
      for (const [sym, cnt] of Object.entries(inner)) {
        counts[sym] = (counts[sym] ?? 0) + cnt * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let sym = chars[pos.i++];
      while (pos.i < chars.length && /[a-z]/.test(chars[pos.i])) {
        sym += chars[pos.i++];
      }
      const mult = parseNumber(chars, pos) || 1;
      counts[sym] = (counts[sym] ?? 0) + mult;
    } else {
      pos.i++;
    }
  }

  return counts;
}

function parsePart(formula: string): ElementCounts {
  const leadCoeff = formula.match(/^(\d+)([A-Z(].*)$/);
  let coeff = 1;
  let f = formula;
  if (leadCoeff) {
    coeff = parseInt(leadCoeff[1], 10);
    f = leadCoeff[2];
  }
  const chars = f.split('');
  const pos = { i: 0 };
  const counts = parseGroup(chars, pos);
  if (coeff === 1) return counts;
  const result: ElementCounts = {};
  for (const [sym, cnt] of Object.entries(counts)) {
    result[sym] = cnt * coeff;
  }
  return result;
}

function mergeCounts(a: ElementCounts, b: ElementCounts): ElementCounts {
  const result = { ...a };
  for (const [sym, cnt] of Object.entries(b)) {
    result[sym] = (result[sym] ?? 0) + cnt;
  }
  return result;
}

export function parseFormula(input: string): ParsedFormula {
  const formula = input.trim();
  if (!formula) {
    return { formula, molarMass: 0, breakdown: [], valid: false, error: 'Empty formula' };
  }

  try {
    const normalized = formula.replace(/[·•·]/g, '*').replace(/\s+/g, '');
    const parts = normalized.split('*');
    let totalCounts: ElementCounts = {};
    for (const part of parts) {
      const partCounts = parsePart(part);
      totalCounts = mergeCounts(totalCounts, partCounts);
    }

    const breakdown: ParsedFormula['breakdown'] = [];
    let molarMass = 0;

    for (const [sym, count] of Object.entries(totalCounts)) {
      const el = elements.find((e) => e.symbol === sym);
      if (!el) {
        return {
          formula,
          molarMass: 0,
          breakdown: [],
          valid: false,
          error: `Unknown element symbol: ${sym}`,
        };
      }
      const mass = el.atomicMass * count;
      molarMass += mass;
      breakdown.push({ symbol: sym, count, mass, percent: 0 });
    }

    const symbolOrder: string[] = [];
    const scanChars = formula.replace(/[^A-Za-z]/g, '');
    const symPattern = /[A-Z][a-z]?/g;
    let m;
    const seen = new Set<string>();
    while ((m = symPattern.exec(formula)) !== null) {
      const s = m[0];
      if (!seen.has(s)) {
        seen.add(s);
        symbolOrder.push(s);
      }
    }
    breakdown.sort((a, b) => {
      const ia = symbolOrder.indexOf(a.symbol);
      const ib = symbolOrder.indexOf(b.symbol);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
    void scanChars;

    for (const item of breakdown) {
      item.percent = molarMass > 0 ? (item.mass / molarMass) * 100 : 0;
    }

    return { formula, molarMass, breakdown, valid: true };
  } catch (err) {
    return {
      formula,
      molarMass: 0,
      breakdown: [],
      valid: false,
      error: err instanceof Error ? err.message : 'Parse error',
    };
  }
}
