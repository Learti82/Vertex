import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import TiltCard from './TiltCard'
import AnimatedCounter from './AnimatedCounter'
import { Check, Sparkles, Users } from './Icons'

/* ---------- Card A: typing AI chat ---------- */
const chatScript = [
  { role: 'user', text: 'Summarize this quarter and draft the all-hands.' },
  { role: 'ai', text: 'Done. Revenue is up 32%. Here is a 5-slide outline →' },
  { role: 'user', text: 'Perfect — schedule it for Friday and invite the team.' },
]

function Bubble({ role, text, ghost }) {
  return (
    <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
          role === 'user'
            ? 'bg-accent text-white'
            : 'border border-border bg-surface2 text-text'
        } ${ghost ? 'opacity-90' : ''}`}
      >
        {text}
        {ghost && <span className="ml-0.5 inline-block animate-pulse">▋</span>}
      </div>
    </div>
  )
}

function AIChat() {
  const [messages, setMessages] = useState([])
  const [typing, setTyping] = useState('')

  useEffect(() => {
    let mounted = true
    let timer

    const run = async () => {
      while (mounted) {
        setMessages([])
        setTyping('')
        for (const msg of chatScript) {
          if (!mounted) return
          // type the message char by char
          await new Promise((resolve) => {
            let i = 0
            timer = setInterval(() => {
              if (!mounted) return
              i++
              setTyping(msg.text.slice(0, i))
              if (i >= msg.text.length) {
                clearInterval(timer)
                resolve()
              }
            }, 28)
          })
          if (!mounted) return
          setMessages((m) => [...m, msg])
          setTyping('')
          await new Promise((r) => (timer = setTimeout(r, 700)))
        }
        await new Promise((r) => (timer = setTimeout(r, 1600)))
      }
    }
    run()
    return () => {
      mounted = false
      clearInterval(timer)
      clearTimeout(timer)
    }
  }, [])

  // figure out who is currently typing (next message in sequence)
  const nextRole = chatScript[messages.length]?.role ?? 'user'

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent-light">
          <Sparkles size={16} />
        </span>
        <span className="font-heading text-base">Vertex AI</span>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-green-500" /> online
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2.5">
        {messages.map((m, i) => (
          <Bubble key={i} role={m.role} text={m.text} />
        ))}
        {typing && <Bubble role={nextRole} text={typing} ghost />}
      </div>
    </div>
  )
}

/* ---------- Card C: integration badges ---------- */
const integrations = ['Slack', 'GitHub', 'Figma', 'Notion', 'Stripe', 'Zapier', 'Linear', 'Jira']

function Integrations() {
  return (
    <div className="grid grid-cols-2 gap-2.5">
      {integrations.map((name) => (
        <motion.div
          key={name}
          whileHover={{ y: -6, scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="flex items-center justify-center rounded-lg border border-border bg-surface2 py-2.5 text-sm font-medium text-text"
        >
          {name}
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- Card D: collaboration cursors ---------- */
function CollabCursor({ name, color, cls }) {
  return (
    <div className={`collab-cursor ${cls}`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill={color}>
        <path d="M4 2l16 7-7 2.5L11 20z" />
      </svg>
      <span
        className="ml-3 inline-block rounded-md px-2 py-0.5 text-xs font-medium text-white"
        style={{ background: color }}
      >
        {name}
      </span>
    </div>
  )
}

function Collab() {
  return (
    <div className="relative h-full min-h-[180px] overflow-hidden rounded-xl border border-border bg-surface2/40">
      <CollabCursor name="Alex" color="#3b82f6" cls="collab-1" />
      <CollabCursor name="Maria" color="#a855f7" cls="collab-2" />
      <CollabCursor name="Sam" color="#22c55e" cls="collab-3" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <Users size={40} className="text-white/5" />
      </div>
    </div>
  )
}

/* ---------- Card E: ship timeline ---------- */
const steps = ['Plan the sprint', 'Build with AI', 'Review & ship', 'Measure impact']

function Timeline() {
  const ref = useRef(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShow(true),
      { threshold: 0.3 }
    )
    if (el) obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className="flex flex-col gap-4">
      {steps.map((s, i) => (
        <motion.div
          key={s}
          initial={{ opacity: 0, x: -10 }}
          animate={show ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: i * 0.3, duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-light">
            <motion.span
              initial={{ scale: 0 }}
              animate={show ? { scale: 1 } : {}}
              transition={{ delay: i * 0.3 + 0.15, type: 'spring', stiffness: 400 }}
            >
              <Check size={15} />
            </motion.span>
          </span>
          <span className="text-sm text-text">{s}</span>
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- Bento wrapper ---------- */
function BentoCard({ children, className = '', title, desc }) {
  return (
    <TiltCard className={`rounded-2xl border border-border bg-surface p-6 ${className}`}>
      {title && <h3 className="mb-1 font-heading text-xl">{title}</h3>}
      {desc && <p className="mb-4 text-sm text-muted">{desc}</p>}
      {children}
    </TiltCard>
  )
}

export default function BentoGrid({ heading = 'Everything your team needs', sub }) {
  return (
    <section className="container-x py-24">
      <div className="mb-14 text-center">
        <h2 className="section-title font-heading">{heading}</h2>
        {sub && <p className="mx-auto mt-4 max-w-xl text-muted">{sub}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* A — span 2, tall */}
        <BentoCard className="md:col-span-2 md:row-span-2" title="AI that understands you">
          <AIChat />
        </BentoCard>

        {/* B — uptime counter */}
        <BentoCard>
          <div className="flex h-full flex-col justify-center text-center">
            <div className="font-heading text-5xl text-gradient">
              <AnimatedCounter value={99.9} decimals={1} suffix="%" />
            </div>
            <p className="mt-2 text-sm text-muted">Guaranteed uptime</p>
          </div>
        </BentoCard>

        {/* C — integrations */}
        <BentoCard title="40+ Integrations">
          <Integrations />
        </BentoCard>

        {/* D — collaboration, span 2 */}
        <BentoCard className="md:col-span-2" title="Real-time collaboration">
          <Collab />
        </BentoCard>

        {/* E — ship faster, tall */}
        <BentoCard className="md:row-span-1" title="Ship 3x faster">
          <Timeline />
        </BentoCard>
      </div>
    </section>
  )
}
