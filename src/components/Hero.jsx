import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import ThreeHero from './ThreeHero'
import { Arrow, ChevronDown, Play } from './Icons'
import { useUI } from '../context/UIContext'
import { avatar, img } from '../lib/images'

const headline = ['The', 'AI', 'workspace', 'your', 'team', 'actually', 'loves']

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } },
}
const word = {
  hidden: { y: 50, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const navigate = useNavigate()
  const { openModal } = useUI()

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Subtle background image behind the canvas */}
      <img
        src={img.heroBg}
        alt=""
        aria-hidden
        className="absolute inset-0 z-0 h-full w-full object-cover"
        style={{ opacity: 0.08 }}
      />
      {/* Three.js canvas */}
      <ThreeHero />
      {/* vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 40%, transparent 0%, var(--bg) 75%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="eyebrow"
        >
          <span className="h-2 w-2 rounded-full bg-green-500 pulse-dot" />
          Now in Public Beta — Join 12,000+ teams
        </motion.div>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-6 flex flex-wrap justify-center gap-x-4 font-heading font-semibold leading-[1.05] text-white"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 76px)' }}
        >
          {headline.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <motion.span variants={word} className="inline-block">
                {w === 'loves' ? <span className="italic text-accent-light">{w}</span> : w}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-muted md:text-xl"
        >
          Vertex brings AI into every corner of your workflow — writing, planning,
          analytics, and collaboration. One platform, zero friction.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <button onClick={() => navigate('/pricing')} className="btn-primary">
            Start for free <Arrow size={18} />
          </button>
          <button onClick={() => openModal('demo')} className="btn-ghost">
            <Play size={16} /> Watch demo
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-10 flex items-center gap-3"
        >
          <div className="flex -space-x-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={avatar(i, 64)}
                alt=""
                className="h-8 w-8 rounded-full border-2 border-bg object-cover"
              />
            ))}
          </div>
          <span className="text-sm text-muted">Joined by 12,000+ teams this month</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-muted"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em]">scroll</span>
        <ChevronDown size={18} className="chevron-bounce" />
      </motion.div>
    </section>
  )
}
