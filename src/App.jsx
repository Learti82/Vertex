import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'

import useLenis from './hooks/useLenis'
import { useUI } from './context/UIContext'

import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Toasts from './components/Toasts'
import SignInModal from './components/modals/SignInModal'
import DemoModal from './components/modals/DemoModal'

import Home from './pages/Home'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import NotFound from './pages/NotFound'

// Scroll to top on route change (instant — Lenis handles in-page smoothness).
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()
  const { modal } = useUI()
  const [loading, setLoading] = useState(true)

  useLenis()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Loader visible={loading} />

      <Navbar />
      <ScrollToTop />

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Toasts />

      {/* Global modals */}
      <AnimatePresence>
        {modal === 'signin' && <SignInModal key="signin" />}
        {modal === 'demo' && <DemoModal key="demo" />}
      </AnimatePresence>
    </>
  )
}
