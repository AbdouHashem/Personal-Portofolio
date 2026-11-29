import { motion } from 'framer-motion';
import { EASE, img } from './shared';

const CARDS = [
  { src: 'content-repository.webp', cap: 'Content repository', rot: -6, x: '4vw', y: '14vh' },
  { src: 'page-templates.webp', cap: 'Page templates', rot: 2, x: '33vw', y: '9vh' },
  { src: 'mega-menu.webp', cap: 'Mega menu', rot: 5, x: '62vw', y: '15vh' },
];
const PATH = [
  { l: 'Business line' }, { l: 'Product line' }, { l: 'Category', o: true }, { l: 'Subcategory', o: true }, { l: 'Product' },
];

export function ProcessScene() {
  return (
    <motion.div className="absolute inset-0 grid-bg grain" style={{ background: 'var(--paper)' }}
      exit={{ y: '-100vh', transition: { duration: 0.75, ease: [0.7, 0, 0.3, 1] } }}>
      <motion.div className="kick absolute" style={{ left: '7vw', top: '5vh', fontSize: '1.1vw', color: 'var(--teal)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
        Process · 40 reusable sections · 12 categories
      </motion.div>
      {CARDS.map((c, i) => (
        <motion.div key={c.src} className="absolute" style={{ left: c.x, top: c.y, width: '31vw', background: '#FFFFFF', border: '1px solid var(--line)', borderRadius: '1.2vw', padding: '1vw', boxShadow: '0 3vw 4vw -2.5vw rgb(40 72 78 / .45)' }}
          initial={{ y: '80vh', rotate: c.rot * 3, opacity: 0 }} animate={{ y: 0, rotate: c.rot, opacity: 1 }}
          transition={{ delay: 0.75 + i * 0.6, duration: 0.9, ease: EASE }}>
          <div style={{ height: '32vh', borderRadius: '0.6vw', overflow: 'hidden', background: 'var(--paper)' }}>
            <motion.img src={img(c.src)} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ delay: 0.75 + i * 0.6, duration: 4, ease: 'linear' }} />
          </div>
          <div style={{ fontSize: '1.4vw', fontWeight: 600, marginTop: '0.8vw' }}>{c.cap}</div>
        </motion.div>
      ))}
      <div className="absolute flex items-center" style={{ left: '7vw', right: '7vw', bottom: '9vh', gap: '1vw' }}>
        {PATH.map((p, i) => (
          <div key={p.l} className="flex items-center" style={{ flex: 1, gap: '1vw' }}>
            <motion.div style={{ flex: 1, borderRadius: '0.9vw', padding: '1.2vw 1.2vw', fontSize: '1.55vw', fontWeight: 700, fontFamily: 'var(--font-display)',
              border: p.o ? '2px dashed var(--ink)' : '2px solid var(--teal-deep)' }}
              initial={{ opacity: 0, y: 20, background: 'rgba(40,72,78,0)', color: '#141414' }}
              animate={{ opacity: 1, y: 0, background: p.o ? 'rgba(40,72,78,0)' : 'rgba(40,72,78,1)', color: p.o ? '#141414' : '#FFFFFF' }}
              transition={{ delay: 2.9 + i * 0.3, duration: 0.45, ease: EASE }}>
              {p.l}{p.o && <span style={{ fontWeight: 500, fontSize: '1vw', opacity: 0.6 }}> optional</span>}
            </motion.div>
            {i < PATH.length - 1 && <motion.div style={{ width: '1.4vw', height: 3, background: 'var(--teal)', transformOrigin: 'left' }}
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 3.1 + i * 0.3, duration: 0.3 }} />}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
