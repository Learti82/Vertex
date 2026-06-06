import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import TiltCard from '../components/TiltCard'
import Testimonials from '../components/Testimonials'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'
import AnimatedCounter from '../components/AnimatedCounter'
import { Bolt, Heart, Eye, Globe, Linkedin, Twitter, Github } from '../components/Icons'
import { teamMembers } from '../data/team'
import { img } from '../lib/images'

const missionStats = [
  { value: 12400, suffix: '+', label: 'Teams' },
  { value: 2.4, prefix: '$', suffix: 'M', decimals: 1, label: 'Saved' },
  { value: 98, suffix: '%', label: 'Satisfaction' },
]

const values = [
  { icon: Bolt, title: 'Ship fast', text: 'We move quickly and learn in public. Momentum compounds.' },
  { icon: Heart, title: 'Customer obsessed', text: 'Every decision starts with the people who use Vertex.' },
  { icon: Eye, title: 'Default to transparency', text: 'Open by default — with our team, and with you.' },
  { icon: Globe, title: 'Always be learning', text: 'Curiosity is our edge. We stay students of the craft.' },
]

const socialIcons = { linkedin: Linkedin, twitter: Twitter, github: Github }

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="container-x grid grid-cols-1 items-center gap-12 pt-32 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Our story</span>
          <h1 className="mt-5 font-heading text-4xl md:text-6xl">
            We’re building the <span className="italic text-accent-light">future of work</span>
          </h1>
          <p className="mt-5 max-w-lg text-muted">
            Vertex started with a simple frustration: great teams were drowning in tools.
            We set out to build one calm, intelligent workspace where AI does the busywork
            and people do the work that matters.
          </p>
          <div className="mt-8 flex gap-10">
            <div>
              <div className="font-heading text-4xl font-semibold text-gradient">
                <AnimatedCounter value={2021} />
              </div>
              <p className="text-sm text-muted">Founded</p>
            </div>
            <div>
              <div className="font-heading text-4xl font-semibold text-gradient">
                <AnimatedCounter value={140} suffix="+" />
              </div>
              <p className="text-sm text-muted">Team members</p>
            </div>
          </div>
        </div>

        <TiltCard className="overflow-hidden rounded-2xl border border-border" max={9}>
          <img src={img.officeTeam} alt="The Vertex team" className="h-[420px] w-full object-cover" />
        </TiltCard>
      </section>

      {/* Mission stats */}
      <section className="container-x py-24">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-border bg-surface p-12 md:grid-cols-3">
          {missionStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.12 }}
              className="text-center"
            >
              <div className="font-heading text-5xl font-semibold text-gradient">
                <AnimatedCounter
                  value={s.value}
                  prefix={s.prefix || ''}
                  suffix={s.suffix || ''}
                  decimals={s.decimals || 0}
                />
              </div>
              <p className="mt-2 text-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="container-x pb-8">
        <div className="mb-14 text-center">
          <h2 className="section-title font-heading">Meet the team</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            A small, senior team obsessed with craft, speed, and the people we build for.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {teamMembers.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={m.photo}
                  alt={m.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* bio overlay */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-bg via-bg/95 to-transparent p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <p className="text-sm text-text">{m.bio}</p>
                  <div className="mt-3 flex gap-2">
                    {Object.entries(m.socials).map(([k]) => {
                      const Icon = socialIcons[k]
                      return (
                        <a
                          key={k}
                          href="#"
                          aria-label={k}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:text-text"
                        >
                          <Icon size={15} />
                        </a>
                      )
                    })}
                  </div>
                </motion.div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg">{m.name}</h3>
                <p className="text-sm text-accent-light">{m.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Testimonials heading="What our customers say" />

      {/* Values */}
      <section className="container-x pb-24">
        <h2 className="section-title mb-14 text-center font-heading">What we value</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = v.icon
            return (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-light">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-heading text-lg">{v.title}</h3>
                <p className="mt-2 text-sm text-muted">{v.text}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <CTASection />
      <Footer />
    </PageTransition>
  )
}
