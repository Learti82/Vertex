import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Hexagon, Menu, X } from './Icons'
import { useUI } from '../context/UIContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { openModal } = useUI()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close mobile menu on route change
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMobileOpen(false), [location.pathname])

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[100] transition-all duration-300"
        style={{
          background: scrolled ? '#0f0f14' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        }}
      >
        <nav className="container-x flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" aria-label="Vertex home">
            <Hexagon size={24} />
            <span className="font-heading text-xl font-bold tracking-tight">VERTEX</span>
          </Link>

          {/* Center links (desktop) */}
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3 py-2 text-sm transition-colors ${
                      isActive ? 'text-text' : 'text-muted hover:text-text'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                          style={{ originX: 0 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right actions (desktop) */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              onClick={() => openModal('signin')}
              className="px-3 py-2 text-sm text-muted transition-colors hover:text-text"
            >
              Sign in
            </button>
            <button onClick={() => navigate('/pricing')} className="btn-primary !py-2">
              Get started
            </button>
          </div>

          {/* Hamburger (mobile) */}
          <button
            className="flex h-10 w-10 items-center justify-center text-text md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-2 bg-bg md:hidden"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
              >
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `font-heading text-3xl ${isActive ? 'text-accent-light' : 'text-text'}`
                  }
                >
                  {l.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.08, duration: 0.3 }}
              className="mt-8 flex flex-col items-center gap-3"
            >
              <button
                onClick={() => {
                  setMobileOpen(false)
                  openModal('signin')
                }}
                className="text-muted"
              >
                Sign in
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false)
                  navigate('/pricing')
                }}
                className="btn-primary"
              >
                Get started
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
