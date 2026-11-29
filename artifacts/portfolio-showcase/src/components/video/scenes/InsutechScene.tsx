import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useSceneTimer } from '@/lib/video';
import { EASE, img } from './shared';

const STATS = [{ v: 92, l: 'Products' }, { v: 60, l: 'Solutions' }, { v: 40, l: 'Projects' }];
const STEPS = 14;

export function InsutechScene() {
  const [step, setStep] = useState(0);
  const events = useMemo(() => Array.from({ length: STEPS }, (_, i) => ({ time: 1800 + i * 70, callback: () => setStep(i + 1) })), []);
  useSceneTimer(events);
  const k = step / STEPS;
  return (
    <motion.div className="absolute inset-0 grid-dark grain" style={{ background: 'var(--teal-deep)' }}
      initial={{ opacity: 1 }} exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.75, ease: [0.7, 0, 0.3, 1], delay: 0.15 } }}>
      <motion.div className="absolute" style={{ right: '3vw', top: '8vh', width: '56vw', height: '84vh' }}
        initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.12 }} animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
        exit={{ scale: 1.35, opacity: 0, transition: { duration: 0.8, ease: [0.7, 0, 0.3, 1] } }}
        transition={{ delay: 0.35, duration: 1.1, ease: EASE, scale: { duration: 6.5, ease: 'linear' } }}>
        <img src={img('hero-products.webp')} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </motion.div>
      <div className="absolute" style={{ left: '7vw', top: '14vh', width: '38vw', color: '#F2EEE6' }}>
        <motion.div className="flex items-center" style={{ gap: '1vw' }} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6, ease: EASE }}>
          <span style={{ background: '#F7F5F0', borderRadius: '0.6vw', padding: '0.6vw 1vw', display: 'inline-flex' }}>
            <img src={img('insutech.svg')} alt="Insutech" style={{ height: '1.9vw' }} />
          </span>
          <span className="kick" style={{ fontSize: '1vw', color: 'var(--teal-light)' }}>Case study · B2B website</span>
        </motion.div>
        {['Insutech', 'Website', 'Revamping'].map((w, i) => (
          <div key={w} style={{ overflow: 'hidden' }}>
            <motion.div className="disp" style={{ fontSize: '5.2vw', paddingBottom: '0.2vw' }} initial={{ y: '110%' }} animate={{ y: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.7, ease: EASE }}>{w}</motion.div>
          </div>
        ))}
        <div className="flex" style={{ gap: '2.4vw', marginTop: '3vw' }}>
          {STATS.map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 + i * 0.1, duration: 0.5, ease: EASE }}>
              <div className="disp" style={{ fontSize: '4.6vw', color: 'var(--teal-light)', fontVariantNumeric: 'tabular-nums' }}>{Math.round(s.v * k)}</div>
              <div style={{ fontSize: '1.3vw', opacity: 0.75, marginTop: '0.4vw' }}>{s.l}</div>
            </motion.div>
          ))}
        </div>
        <motion.div style={{ marginTop: '3.2vw', fontSize: '2vw', fontWeight: 600, borderLeft: '0.35vw solid var(--warm)', paddingLeft: '1.2vw' }}
          initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 3.3, duration: 0.6, ease: EASE }}>
          Five personas. One menu.<br /><span style={{ opacity: 0.7, fontWeight: 400, fontSize: '1.5vw' }}>Rebuilt around how buyers actually look.</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
