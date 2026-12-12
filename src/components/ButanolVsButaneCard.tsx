import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, ChevronDown, ChevronUp, X } from 'lucide-react';

export function ButanolVsButaneCard() {
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8, height: 0 }}
        className="relative rounded-xl border overflow-hidden mb-3"
        style={{ borderColor: '#1e3a5f', background: 'linear-gradient(135deg, #05080f 0%, #0a1628 100%)' }}
      >
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-2 right-2 p-1 rounded opacity-50 hover:opacity-100 transition-opacity z-10"
          style={{ color: '#64748b' }}
          aria-label="Dismiss"
        >
          <X size={14} />
        </button>

        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center gap-3 px-4 py-3 text-left"
        >
          <FlaskConical size={18} style={{ color: '#38bdf8', flexShrink: 0 }} />
          <div className="flex-1 min-w-0">
            <span className="text-sm font-medium" style={{ color: '#e2e8f0' }}>
              Why is this called &quot;Butanol Calculator&quot;?
            </span>
            <span className="text-xs ml-2" style={{ color: '#64748b' }}>
              Butanol &#8800; Butane
            </span>
          </div>
          {expanded ? (
            <ChevronUp size={14} style={{ color: '#64748b', flexShrink: 0 }} />
          ) : (
            <ChevronDown size={14} style={{ color: '#64748b', flexShrink: 0 }} />
          )}
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg p-3 border" style={{ background: '#060f1e', borderColor: '#1e2d45' }}>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-mono font-bold text-base" style={{ color: '#fb923c' }}>Butane</span>
                    <code className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ background: '#1a2740', color: '#94a3b8' }}>C&#8324;H&#8321;&#8320;</code>
                    <span className="text-xs font-tabular" style={{ color: '#64748b' }}>~58.12 g/mol</span>
                  </div>
                  <ul className="text-xs space-y-1" style={{ color: '#94a3b8' }}>
                    <li>&#8226; Alkane (saturated hydrocarbon), only C&#8211;C and C&#8211;H single bonds</li>
                    <li>&#8226; Nonpolar; no &#8211;OH group, no H-bonding</li>
                    <li>&#8226; Gas at room temp and standard pressure (bp = &#8211;1 &#176;C)</li>
                    <li>&#8226; Used as lighter fuel, camping gas, refrigerant blend R-600a</li>
                  </ul>
                </div>

                <div className="rounded-lg p-3 border" style={{ background: '#060f1e', borderColor: '#1e2d45' }}>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-mono font-bold text-base" style={{ color: '#22c55e' }}>Butanol</span>
                    <code className="text-xs px-1.5 py-0.5 rounded font-mono" style={{ background: '#1a2740', color: '#94a3b8' }}>C&#8324;H&#8329;OH</code>
                    <span className="text-xs font-tabular" style={{ color: '#64748b' }}>~74.12 g/mol</span>
                  </div>
                  <ul className="text-xs space-y-1" style={{ color: '#94a3b8' }}>
                    <li>&#8226; Alcohol &#8212; same 4-carbon chain but with a hydroxyl &#8211;OH group</li>
                    <li>&#8226; Polar; forms H-bonds &#8594; liquid at room temp (bp &#8776; 118 &#176;C for 1-butanol)</li>
                    <li>&#8226; Exists as isomers: 1-butanol, 2-butanol, isobutanol, tert-butanol</li>
                    <li>&#8226; Used as solvent, paint thinner, chemical feedstock, biofuel candidate</li>
                  </ul>
                </div>

                <p className="sm:col-span-2 text-xs rounded-lg p-2 border" style={{ color: '#64748b', borderColor: '#1e2d45', background: '#0b1120' }}>
                  <span style={{ color: '#38bdf8' }}>Tip:</span> Try{' '}
                  <code className="font-mono" style={{ color: '#fb923c' }}>C4H10</code>,{' '}
                  <code className="font-mono" style={{ color: '#22c55e' }}>C4H9OH</code>, and{' '}
                  <code className="font-mono" style={{ color: '#22c55e' }}>CH3(CH2)3OH</code>{' '}
                  in the Molar Mass Calculator &#8212; all three produce correct results.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
