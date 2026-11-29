import { motion } from 'framer-motion';
import { EASE } from './shared';

// Kufic stair of modules (col,row) on a 4vw grid
const MODS: [number, number][] = [[0,0],[1,0],[2,0],[2,1],[2,2],[3,2],[4,2],[4,1],[4,0],[5,0],[6,0],[6,1],[6,2],[6,3],[5,3],[4,3]];

export function OpenScene() {
  return (
    <motion.div className="absolute inset-0 grid-bg grain" style={{ background: 'var(--paper)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.3 } }}
      transition={{ duration: 0.5 }}>
      <motion.div className="absolute" style={{ right: '8vw', top: '22vh' }}
        exit={{ x: '-70vw', transition: { duration: 0.7, ease: [0.7, 0, 0.3, 1] } }}>
        {MODS.map(([c, r], i) => (
          <motion.div key={i} className="absolute"
            style={{ left: `${c * 4}vw`, top: `${r * 4}vw`, width: '4vw', height: '4vw', background: i % 5 === 3 ? 'var(--warm)' : 'var(--teal)' }}
            initial={{ y: '-40vh', opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 + i * 0.045, duration: 0.55, ease: EASE }} />
        ))}
      </motion.div>
      <div className="absolute" style={{ left: '8vw', top: '30vh' }}>
        <motion.div className="kick" style={{ fontSize: '1.15vw', color: 'var(--teal)' }}
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.5, ease: EASE }}>
          Portfolio · 2025
        </motion.div>
        {['Abdulrahman', 'M.Hashem'].map((w, i) => (
          <div key={w} style={{ overflow: 'hidden', marginTop: i ? 0 : '1.2vw' }}>
            <motion.div className="disp" style={{ fontSize: '8.4vw', color: i ? 'var(--teal)' : 'var(--ink)' }}
              initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '-110%', transition: { duration: 0.5, ease: [0.7, 0, 0.3, 1] } }}
              transition={{ delay: 0.9 + i * 0.25, duration: 0.8, ease: EASE }}>{w}</motion.div>
          </div>
        ))}
        <motion.div className="flex items-center" style={{ gap: '1vw', marginTop: '2.2vw', fontSize: '1.9vw', color: 'var(--ink)' }}
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.2, duration: 0.6, ease: EASE }}>
          <span style={{ width: '0.8vw', height: '0.8vw', borderRadius: 99, background: 'var(--status)' }} />
          Product / UX Designer
        </motion.div>
      </div>
    </motion.div>
  );
}
