import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import Footer from '../components/Footer'
import { Search } from '../components/Icons'
import { posts, categories } from '../data/blog'

export function BlogCard({ post }) {
  return (
    <motion.div layout>
      <Link
        to={`/blog/${post.slug}`}
        className="group block h-full overflow-hidden rounded-2xl border border-border bg-surface transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="h-48 overflow-hidden">
          <img
            src={post.cover}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <div className="p-6">
          <span className="rounded-full border border-border bg-surface2 px-3 py-1 text-xs text-accent-light">
            {post.category}
          </span>
          <h3 className="mt-3 font-heading text-xl leading-snug">{post.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
          <div className="mt-5 flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              loading="lazy"
              className="h-9 w-9 rounded-full object-cover"
            />
            <div className="text-xs">
              <p className="text-text">{post.author.name}</p>
              <p className="text-muted">
                {post.date} · {post.readTime}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Blog() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchesCat = cat === 'All' || p.category === cat
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [query, cat])

  return (
    <PageTransition>
      <div className="container-x pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Blog</span>
          <h1 className="mt-5 font-heading text-4xl md:text-6xl">
            Ideas, <span className="italic text-accent-light">insights</span> & updates
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            Lessons from building Vertex — on product, engineering, design, and the
            future of work.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mt-10 flex max-w-md items-center gap-3 rounded-full border border-border bg-surface px-4 py-3">
          <Search size={18} className="text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
          />
        </div>

        {/* Category pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                cat === c
                  ? 'border-accent bg-accent/10 text-text'
                  : 'border-border text-muted hover:text-text'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-muted">
            No articles match your search. Try a different term.
          </p>
        )}
      </div>

      <div className="mt-24">
        <Footer />
      </div>
    </PageTransition>
  )
}
