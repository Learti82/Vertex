import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import TiltCard from '../components/TiltCard'
import BentoGrid from '../components/BentoGrid'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'
import { Arrow, Check, Pen, Calendar, Users, Chart } from '../components/Icons'
import { img } from '../lib/images'

const tabs = [
  {
    id: 'writing',
    label: 'AI Writing',
    icon: Pen,
    headline: 'Writing that keeps up with your thinking',
    desc: 'Draft, edit, and polish anything — from product specs to customer emails. Vertex AI learns your voice and adapts to your team’s style guide.',
    bullets: [
      'Context-aware autocomplete across every doc',
      'One-click tone and length adjustments',
      'Inline grammar, clarity, and fact checks',
      'Reusable prompt templates for the whole team',
    ],
    image: img.writing,
  },
  {
    id: 'calendar',
    label: 'Smart Calendar',
    icon: Calendar,
    headline: 'A calendar that plans itself',
    desc: 'Vertex finds the best time for every meeting, protects your focus blocks, and turns conversations into scheduled action items automatically.',
    bullets: [
      'AI-suggested meeting times across time zones',
      'Automatic focus-time protection',
      'Turn chats into events in one click',
      'Smart reminders that adapt to your day',
    ],
    image: img.calendar,
  },
  {
    id: 'collab',
    label: 'Team Collab',
    icon: Users,
    headline: 'Collaboration without the chaos',
    desc: 'Real-time, conflict-free editing with presence, comments, and threads. Everyone stays in sync — no refresh, no lost work, ever.',
    bullets: [
      'Conflict-free real-time co-editing',
      'Live presence and shared cursors',
      'Threaded comments and mentions',
      'Granular roles and permissions',
    ],
    image: img.collab,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: Chart,
    headline: 'Answers, not just dashboards',
    desc: 'Ask a question in plain English and get a chart back in seconds. Vertex turns your data into decisions the whole team can act on.',
    bullets: [
      'Natural-language data queries',
      'Auto-generated charts and summaries',
      'Shareable, always-live reports',
      'Anomaly alerts before they become problems',
    ],
    image: img.analytics,
  },
]

const steps = [
  {
    n: '01',
    title: 'Connect your tools',
    text: 'Plug in Slack, GitHub, Notion, and 40+ more in a couple of clicks. Vertex pulls context from everywhere your team already works.',
  },
  {
    n: '02',
    title: 'Let the AI learn',
    text: 'Vertex builds an understanding of your projects, voice, and goals — securely and privately — so every suggestion fits your world.',
  },
  {
    n: '03',
    title: 'Ship faster, together',
    text: 'Write, plan, analyze, and collaborate in one place. Watch busywork disappear and your team move three times as fast.',
  },
]

export default function Features() {
  const [active, setActive] = useState(0)
  const tab = tabs[active]

  return (
    <PageTransition>
      <div className="container-x pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Features</span>
          <h1 className="mt-5 font-heading text-4xl md:text-6xl">
            Everything you need, <span className="italic text-accent-light">nothing you don’t</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            Four powerful pillars, one seamless workspace. Explore what makes Vertex
            the home for modern teams.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {tabs.map((t, i) => {
            const Icon = t.icon
            return (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-all ${
                  active === i
                    ? 'border-accent bg-accent/10 text-text'
                    : 'border-border text-muted hover:text-text'
                }`}
              >
                <Icon size={16} /> {t.label}
              </button>
            )
          })}
        </div>

        {/* Tab panel */}
        <div className="mt-12 min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
            >
              <div>
                <h2 className="font-heading text-3xl md:text-4xl">{tab.headline}</h2>
                <p className="mt-4 text-muted">{tab.desc}</p>
                <ul className="mt-6 flex flex-col gap-3">
                  {tab.bullets.map((b, i) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500/15 text-green-400">
                        <Check size={14} />
                      </span>
                      <span className="text-text">{b}</span>
                    </motion.li>
                  ))}
                </ul>
                <button className="btn-ghost mt-8">
                  Learn more <Arrow size={16} />
                </button>
              </div>

              <TiltCard className="overflow-hidden rounded-2xl border border-border" max={10}>
                <img
                  src={tab.image}
                  alt={tab.label}
                  className="h-[360px] w-full object-cover"
                />
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <BentoGrid heading="Built for the way you work" />

      {/* How it works */}
      <section className="container-x py-12">
        <h2 className="section-title mb-16 text-center font-heading">How it works</h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8"
            >
              <span
                className="pointer-events-none absolute -right-4 -top-10 font-heading font-bold leading-none text-white/[0.04]"
                style={{ fontSize: '200px' }}
              >
                {s.n}
              </span>
              <div className="relative z-10">
                <span className="font-mono text-sm text-accent-light">{s.n}</span>
                <h3 className="mt-3 font-heading text-2xl">{s.title}</h3>
                <p className="mt-3 text-muted">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </PageTransition>
  )
}
