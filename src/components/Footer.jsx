import { Link } from 'react-router-dom'
import { Hexagon, Twitter, Github, Linkedin } from './Icons'

const groups = [
  {
    title: 'Product',
    links: [
      { label: 'Features', to: '/features' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Integrations', to: '/features' },
      { label: 'Changelog', to: '/blog' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Blog', to: '/blog' },
      { label: 'Careers', to: '/about' },
      { label: 'Contact', to: '/about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', to: '/blog' },
      { label: 'Help center', to: '/blog' },
      { label: 'Community', to: '/blog' },
      { label: 'Status', to: '/blog' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="container-x py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <Hexagon size={24} />
              <span className="font-heading text-xl font-bold">VERTEX</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">
              The AI workspace your team actually loves. Writing, planning, analytics,
              and collaboration — one platform, zero friction.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent-light hover:text-text"
                  aria-label="social link"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mb-4 font-heading text-sm font-semibold">{g.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-muted transition-colors hover:text-text"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted md:flex-row">
          <p>© {new Date().getFullYear()} Vertex Labs, Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text">Privacy</a>
            <a href="#" className="hover:text-text">Terms</a>
            <a href="#" className="hover:text-text">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
