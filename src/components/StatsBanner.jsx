import { motion } from 'framer-motion'
import AnimatedCounter from './AnimatedCounter'

const stats = [
  { value: 12400, suffix: '+', label: 'Teams' },
  { value: 98, suffix: '%', label: 'Satisfaction' },
  { value: 2.4, prefix: '$', suffix: 'M', decimals: 1, label: 'Saved' },
  { value: 4.9, suffix: '★', decimals: 1, label: 'App rating' },
]

export default function StatsBanner() {
  return (
    <section
      className="py-20"
      style={{ background: 'linear-gradient(135deg, #1a0a2e 0%, #0d0714 100%)' }}
    >
      <div className="container-x grid grid-cols-2 gap-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="text-center"
          >
            <div className="font-heading text-[clamp(2.5rem,5vw,56px)] font-semibold text-white">
              <AnimatedCounter
                value={s.value}
                prefix={s.prefix || ''}
                suffix={s.suffix || ''}
                decimals={s.decimals || 0}
              />
            </div>
            <p className="mt-1 text-base text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
