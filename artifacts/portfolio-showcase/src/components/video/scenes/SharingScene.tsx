import { motion } from 'framer-motion';
import { EASE, img } from './shared';

const TILES = [
  { src: 'session-01.webp', l: '41vw', t: '9vh', w: '30vw', h: '46vh', fit: 'cover' },
  { src: 'poster.webp', l: '72.5vw', t: '9vh', w: '21vw', h: '46vh', fit: 'cover' },
  { src: 'session-02.webp', l: '41vw', t: '57vh', w: '25vw', h: '34vh', fit: 'cover' },
  { src: 'session-03.webp', l: '67.5vw', t: '57vh', w: '26vw', h: '34vh', fit: 'cover' },
] as const;

export function SharingScene() {
  return (
    <motion.div className="absolute inset-0 grain" style={{ background: 'var(--surface)' }}
      initial={{ y: '100vh' }} animate={{ y: 0 }} transition={{ duration: 0.75, ease: [0.7, 0, 0.3, 1] }}
      exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.5 } }}>
      {TILES.map((t, i) => (
        <motion.div key={t.src} className="absolute" style={{ left: t.l, top: t.t, width: t.w, height: t.h, borderRadius: '1.2vw', overflow: 'hidden', background: 'var(--teal-deep)' }}
          initial={{ clipPath: 'inset(0 0 100% 0 round 1.2vw)' }} animate={{ clipPath: 'inset(0 0 0% 0 round 1.2vw)' }}
          exit={{ scale: 0.2, opacity: 0, transition: { duration: 0.55, ease: [0.7, 0, 0.3, 1], delay: i * 0.04 } }}
          transition={{ delay: 0.6 + i * 0.22, duration: 0.8, ease: EASE }}>
          <motion.img src={img(t.src)} alt="" style={{ width: '100%', height: '100%', objectFit: t.fit }}
            initial={{ scale: 1.2 }} animate={{ scale: 1.02 }} transition={{ delay: 0.6 + i * 0.22, duration: 4.2, ease: 'linear' }} />
        </motion.div>
      ))}
      <div className="absolute" style={{ left: '7vw', top: '22vh', width: '31vw' }}>
        <motion.div className="kick" style={{ fontSize: '1.1vw', color: 'var(--teal)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>Sharing knowledge</motion.div>
        {['What I learn,', 'I share.'].map((w, i) => (
          <div key={w} style={{ overflow: 'hidden' }}>
            <motion.div className="disp" style={{ fontSize: '5vw', color: i ? 'var(--teal)' : 'var(--ink)', paddingBottom: '0.3vw' }}
              initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%', transition: { duration: 0.4 } }}
              transition={{ delay: 0.9 + i * 0.15, duration: 0.7, ease: EASE }}>{w}</motion.div>
          </div>
        ))}
        {[['GDSC Tanta University', 'UX Instructor · 8 weeks'], ['Creativa · MCIT', 'UX Instructor · 18 hours']].map(([a, b], i) => (
          <motion.div key={a} style={{ marginTop: i ? '1.2vw' : '3vw', borderTop: '1px solid var(--line)', paddingTop: '1vw' }}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 1.9 + i * 0.25, duration: 0.5, ease: EASE }}>
            <div style={{ fontSize: '1.6vw', fontWeight: 700 }}>{a}</div>
            <div style={{ fontSize: '1.25vw', color: 'var(--muted)' }}>{b}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
