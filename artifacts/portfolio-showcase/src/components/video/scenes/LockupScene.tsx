import { motion } from 'framer-motion';
import { EASE } from './shared';

export function LockupScene() {
  return (
    <motion.div className="absolute inset-0 grid-bg" style={{ background: 'var(--paper)' }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}>
      <motion.div className="absolute grid-dark grain" style={{ inset: 0, background: 'var(--teal-deep)' }}
        initial={{ clipPath: 'inset(45% 45% 45% 45%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.3, 1] }} />
      <div className="absolute flex flex-col items-center justify-center text-center" style={{ inset: 0, color: '#F2EEE6' }}>
        <div className="flex" style={{ gap: '0.5vw', marginBottom: '2.4vw' }}>
          {[0, 1, 2, 3].map((i) => (
            <motion.span key={i} style={{ width: '1.6vw', height: '1.6vw', background: i === 2 ? 'var(--warm)' : 'var(--teal-light)' }}
              initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 + i * 0.08, duration: 0.5, ease: EASE }} />
          ))}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <motion.div className="disp" style={{ fontSize: '7vw' }} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease: EASE }}>
            Abdulrahman <span style={{ color: 'var(--teal-light)' }}>M.Hashem</span>
          </motion.div>
        </div>
        <motion.div className="kick" style={{ fontSize: '1.4vw', marginTop: '1.8vw', opacity: 0.8 }}
          initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 1.2, duration: 0.6 }}>
          Product / UX Designer
        </motion.div>
      </div>
    </motion.div>
  );
}
