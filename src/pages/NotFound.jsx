import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { Arrow } from '../components/Icons'

export default function NotFound() {
  return (
    <PageTransition>
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="font-heading font-bold leading-none text-gradient"
          style={{ fontSize: 'clamp(6rem, 22vw, 16rem)' }}
        >
          404
        </motion.h1>
        <p className="mt-2 font-heading text-2xl text-text">
          This page got lost in the void
        </p>
        <p className="mt-3 max-w-md text-muted">
          The page you’re looking for drifted off into deep space. Let’s get you back
          to solid ground.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Back home <Arrow size={18} />
        </Link>
      </div>
    </PageTransition>
  )
}
