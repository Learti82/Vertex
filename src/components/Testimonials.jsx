import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/testimonials'
import { ChevronLeft, ChevronRight, Quote, Star } from './Icons'

export default function Testimonials({ heading = 'Loved by teams worldwide' }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const trackRef = useRef(null)
  const count = testimonials.length

  // auto-advance every 4s
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 4000)
    return () => clearInterval(id)
  }, [paused, count])

  const go = (i) => setIndex((i + count) % count)

  return (
    <section
      className="container-x py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h2 className="section-title mb-14 text-center font-heading">{heading}</h2>

      <div className="relative">
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((t, i) => (
              <div key={i} className="w-full shrink-0 px-2 md:w-1/2 lg:w-1/3">
                <figure className="glass flex h-full flex-col rounded-2xl p-8">
                  <Quote size={40} className="text-accent/40" />
                  <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-text">
                    {t.quote}
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      loading="lazy"
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    <div>
                      <figcaption className="text-sm font-semibold text-text">
                        {t.name}
                      </figcaption>
                      <p className="text-xs text-muted">{t.role}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={15} />
                    ))}
                  </div>
                </figure>
              </div>
            ))}
          </div>
        </div>

        {/* arrows */}
        <button
          onClick={() => go(index - 1)}
          aria-label="Previous"
          className="absolute -left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors hover:border-accent-light md:-left-5"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => go(index + 1)}
          aria-label="Next"
          className="absolute -right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors hover:border-accent-light md:-right-5"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* dots */}
      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: i === index ? 24 : 8,
              background: i === index ? 'var(--accent)' : 'var(--surface2)',
            }}
          />
        ))}
      </div>
    </section>
  )
}
