import { useNavigate } from 'react-router-dom'
import { useUI } from '../context/UIContext'

export default function CTASection() {
  const navigate = useNavigate()
  const { toast } = useUI()

  return (
    <section className="container-x py-24">
      <div className="cta-gradient relative overflow-hidden rounded-3xl border border-border px-6 py-20 text-center">
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="font-heading text-4xl md:text-5xl">
            Ready to transform how your{' '}
            <span className="italic text-accent-light">team works?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-muted">
            Join 12,000+ teams already building faster with Vertex. Free to start,
            no credit card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => navigate('/pricing')} className="btn-primary">
              Start free today
            </button>
            <button
              onClick={() => toast('Our sales team will reach out shortly 📨')}
              className="btn-ghost"
            >
              Talk to sales
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
