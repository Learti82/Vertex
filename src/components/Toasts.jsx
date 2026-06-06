import { AnimatePresence, motion } from 'framer-motion'
import { useUI } from '../context/UIContext'
import { Check, X } from './Icons'

export default function Toasts() {
  const { toasts, removeToast } = useUI()

  return (
    <div className="fixed bottom-6 right-6 z-[1100] flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className="flex items-center gap-3 rounded-xl border bg-surface2 px-4 py-3 shadow-glow-lg"
          >
            <span
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
              style={{
                background:
                  t.type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.15)',
                color: t.type === 'error' ? '#ef4444' : '#22c55e',
              }}
            >
              {t.type === 'error' ? <X size={14} /> : <Check size={14} />}
            </span>
            <span className="pr-2 text-sm text-text">{t.message}</span>
            <button
              onClick={() => removeToast(t.id)}
              className="text-muted transition-colors hover:text-text"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
