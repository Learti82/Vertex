const companies = [
  'Stripe',
  'Notion',
  'Vercel',
  'Linear',
  'Figma',
  'Loom',
  'Slack',
  'Raycast',
]

export default function LogoMarquee() {
  const list = [...companies, ...companies]
  return (
    <section className="border-y border-border bg-bg py-12">
      <div className="container-x">
        <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted">
          Trusted by teams at
        </p>
        <div className="marquee-wrap relative overflow-hidden">
          {/* edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
          <div className="marquee-track">
            {list.map((name, i) => (
              <span
                key={i}
                className="mx-8 select-none whitespace-nowrap font-heading text-2xl font-semibold text-muted transition-colors hover:text-text"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
