import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Fragment } from 'react'
import PageTransition from '../components/PageTransition'
import Footer from '../components/Footer'
import { Check, X, Plus, ChevronDown } from '../components/Icons'
import { useUI } from '../context/UIContext'
import { plans, faqs, comparison } from '../data/pricing'

/* ---------- Billing toggle ---------- */
function Toggle({ yearly, setYearly }) {
  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      <span className={yearly ? 'text-muted' : 'text-text'}>Monthly</span>
      <button
        onClick={() => setYearly((v) => !v)}
        className="relative flex h-8 w-16 items-center rounded-full border border-border bg-surface2 p-1"
        aria-label="Toggle billing period"
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="h-6 w-6 rounded-full bg-white"
          style={{ marginLeft: yearly ? 'auto' : 0 }}
        />
      </button>
      <span className={yearly ? 'text-text' : 'text-muted'}>
        Yearly
        <span className="ml-2 rounded-full bg-green-500/15 px-2 py-0.5 text-xs text-green-400">
          Save 20%
        </span>
      </span>
    </div>
  )
}

/* ---------- Pricing card ---------- */
function PriceCard({ plan, yearly }) {
  const { toast } = useUI()
  const price = yearly ? plan.yearly : plan.monthly

  return (
    <div
      className={`relative flex flex-col rounded-2xl border bg-surface p-8 ${
        plan.featured ? 'border-accent' : 'border-border'
      }`}
      style={
        plan.featured
          ? {
              boxShadow: '0 0 0 2px #7C3AED, 0 0 60px rgba(124,58,237,0.2)',
              transform: 'scale(1.03)',
            }
          : undefined
      }
    >
      {plan.featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
          Most Popular
        </span>
      )}
      <h3 className="font-heading text-xl">{plan.name}</h3>
      <p className="mt-1 text-sm text-muted">{plan.tagline}</p>

      <div className="mt-6 flex items-end gap-1">
        <span className="text-muted">$</span>
        <AnimatePresence mode="popLayout">
          <motion.span
            key={price}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="font-heading text-5xl font-semibold"
          >
            {price}
          </motion.span>
        </AnimatePresence>
        <span className="mb-1 text-sm text-muted">/mo</span>
      </div>
      <p className="mt-1 text-xs text-muted">
        {price === 0 ? 'Free forever' : plan.note}
        {yearly && price !== 0 ? ', billed annually' : ''}
      </p>

      <button
        onClick={() => toast('Starting your free trial…', 'success')}
        className={`mt-6 w-full ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
      >
        {plan.cta}
      </button>

      <ul className="mt-8 flex flex-col gap-3">
        {plan.features.map((f) => (
          <li key={f.label} className="flex items-center gap-3 text-sm">
            {f.included ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/15 text-green-400">
                <Check size={13} />
              </span>
            ) : (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/5 text-muted">
                <X size={13} />
              </span>
            )}
            <span className={f.included ? 'text-text' : 'text-muted'}>{f.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- FAQ accordion ---------- */
function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="container-x py-24">
      <h2 className="section-title mb-12 text-center font-heading">
        Frequently asked questions
      </h2>
      <div className="mx-auto max-w-2xl">
        {faqs.map((f, i) => (
          <div key={i} className="border-b border-border">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-heading text-lg">{f.q}</span>
              <motion.span
                animate={{ rotate: open === i ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="shrink-0 text-accent-light"
              >
                <Plus size={20} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Comparison table ---------- */
function cellValue(v) {
  if (v === true) return <Check size={16} className="mx-auto text-green-400" />
  if (v === false) return <X size={16} className="mx-auto text-muted" />
  if (v === '—') return <span className="text-muted">—</span>
  return <span className="text-text">{v}</span>
}

function Comparison() {
  const [show, setShow] = useState(false)
  return (
    <section className="container-x pb-24">
      <div className="text-center">
        <button onClick={() => setShow((v) => !v)} className="btn-ghost">
          {show ? 'Hide full comparison' : 'See full comparison'}
          <motion.span animate={{ rotate: show ? 180 : 0 }}>
            <ChevronDown size={16} />
          </motion.span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {show && (
          <motion.div
            layout
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface2/50">
                    <th className="p-4 text-left font-heading font-medium">Feature</th>
                    <th className="p-4 text-center font-heading font-medium">Starter</th>
                    <th className="p-4 text-center font-heading font-medium text-accent-light">
                      Pro
                    </th>
                    <th className="p-4 text-center font-heading font-medium">Team</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.groups.map((g) => (
                    <Fragment key={g.name}>
                      <tr className="bg-surface/60">
                        <td
                          colSpan={4}
                          className="px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted"
                        >
                          {g.name}
                        </td>
                      </tr>
                      {g.rows.map((r) => (
                        <tr key={r.label} className="border-b border-border last:border-0">
                          <td className="p-4 text-text">{r.label}</td>
                          <td className="p-4 text-center">{cellValue(r.starter)}</td>
                          <td className="p-4 text-center">{cellValue(r.pro)}</td>
                          <td className="p-4 text-center">{cellValue(r.team)}</td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <PageTransition>
      <div className="container-x pt-32 text-center">
        <span className="eyebrow">Pricing</span>
        <h1 className="mt-5 font-heading text-4xl md:text-6xl">
          Simple, <span className="italic text-accent-light">transparent</span> pricing
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-muted">
          Start free, upgrade when you’re ready. No hidden fees, cancel anytime.
        </p>
        <Toggle yearly={yearly} setYearly={setYearly} />
      </div>

      <div className="container-x mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5 md:px-10">
        {plans.map((p) => (
          <PriceCard key={p.id} plan={p} yearly={yearly} />
        ))}
      </div>

      <Comparison />
      <FAQ />
      <Footer />
    </PageTransition>
  )
}
