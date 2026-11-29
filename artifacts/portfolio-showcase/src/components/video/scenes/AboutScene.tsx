import { motion } from 'framer-motion';
import { EASE, img } from './shared';

const CHIPS = ['Mathematics', 'Computer Science', 'Calligrapher', 'Teacher', 'Trainer'];
const LINE = ['4+ years', 'turning complex', 'problems into', 'intuitive products.'];

export function AboutScene() {
  return (
    <motion.div className="absolute inset-0 grid-bg grain" style={{ background: 'var(--paper)' }}
      initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }}
      exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.45 } }} transition={{ duration: 0.75, ease: [0.7, 0, 0.3, 1] }}>
      <motion.div className="absolute" style={{ right: '7vw', bottom: 0, width: '40vw', height: '78vh', background: 'var(--teal-deep)', transformOrigin: '60% 60%' }}
        initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
        exit={{ scale: 3.2, transition: { duration: 0.8, ease: [0.7, 0, 0.3, 1] } }} />
      <motion.img src={img('portrait-cutout.webp')} alt="" className="absolute"
        style={{ right: '7vw', bottom: 0, width: '40vw', height: '90vh', objectFit: 'contain', objectPosition: 'bottom' }}
        initial={{ y: '20vh', opacity: 0, scale: 1.04 }} animate={{ y: 0, opacity: 1, scale: [1.04, 1] }}
        exit={{ y: '10vh', opacity: 0, transition: { duration: 0.4 } }}
        transition={{ delay: 0.55, duration: 1, ease: EASE, scale: { duration: 5, ease: 'linear' } }} />
      <div className="absolute" style={{ left: '8vw', top: '18vh', width: '46vw' }}>
        <motion.div className="kick" style={{ fontSize: '1.1vw', color: 'var(--teal)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>About</motion.div>
        {LINE.map((l, i) => (
          <div key={l} style={{ overflow: 'hidden' }}>
            <motion.div className="disp" style={{ fontSize: '5vw', color: i === 0 ? 'var(--teal)' : 'var(--ink)', paddingBottom: '0.3vw' }}
              initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%', transition: { duration: 0.45, delay: i * 0.04 } }}
              transition={{ delay: 0.7 + i * 0.14, duration: 0.7, ease: EASE }}>{l}</motion.div>
          </div>
        ))}
        <div className="flex flex-wrap" style={{ gap: '0.8vw', marginTop: '3vw' }}>
          {CHIPS.map((c, i) => (
            <motion.span key={c} style={{ border: '1.5px solid var(--ink)', borderRadius: 99, padding: '0.6vw 1.4vw', fontSize: '1.35vw', fontWeight: 500 }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.3 } }}
              transition={{ delay: 2.1 + i * 0.12, duration: 0.5, ease: EASE }}>{c}</motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
