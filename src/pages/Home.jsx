import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import LogoMarquee from '../components/LogoMarquee'
import BentoGrid from '../components/BentoGrid'
import Testimonials from '../components/Testimonials'
import StatsBanner from '../components/StatsBanner'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <LogoMarquee />
      <BentoGrid sub="One platform for writing, planning, analytics, and collaboration — powered by AI that actually understands your work." />
      <Testimonials />
      <StatsBanner />
      <CTASection />
      <Footer />
    </PageTransition>
  )
}
