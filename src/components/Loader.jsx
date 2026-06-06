import { motion } from 'framer-motion'

const LETTERS = 'VERTEX'.split('')

// Full-screen loader: letters animate in, thin progress bar fills, then fades out.
export default function Loader({ visible }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-bg"
    >
      <div className="flex items-end gap-1">
        {LETTERS.map((l, i) => (
          <motion.span
            key={i}
            initial={{ y: 40, opacity: 0, rotateX: -90 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-5xl font-bold tracking-tight md:text-7xl"
            style={{ color: i === LETTERS.length - 1 ? 'var(--accent-light)' : 'var(--text)' }}
          >
            {l}
          </motion.span>
        ))}
      </div>

      <div className="mt-8 h-[2px] w-[220px] overflow-hidden rounded-full bg-surface2">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          className="h-full"
          style={{ background: 'linear-gradient(90deg, #7C3AED, #ec4899)' }}
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.8 }}
        className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-muted"
      >
        Loading workspace
      </motion.p>
    </motion.div>
  )
}
