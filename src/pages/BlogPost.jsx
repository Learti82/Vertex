import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import Footer from '../components/Footer'
import { BlogCard } from './Blog'
import { Arrow, ChevronLeft } from '../components/Icons'
import { getPost, relatedPosts, postBody } from '../data/blog'
import { inlineImg } from '../lib/images'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post) return <NotFound />

  const related = relatedPosts(slug)

  return (
    <PageTransition>
      {/* Header image */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <img src={post.wide} alt={post.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      </div>

      <article className="container-x -mt-24 max-w-[760px]">
        <div className="relative z-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-text"
          >
            <ChevronLeft size={16} /> Back to blog
          </Link>

          <span className="mt-6 inline-block rounded-full border border-border bg-surface2 px-3 py-1 text-xs text-accent-light">
            {post.category}
          </span>
          <h1 className="mt-4 font-heading text-3xl leading-tight md:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center gap-3 border-b border-border pb-8">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div className="text-sm">
              <p className="text-text">{post.author.name}</p>
              <p className="text-muted">
                {post.date} · {post.readTime}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="prose-vertex mt-10 flex flex-col gap-6 text-[17px] leading-[1.8] text-slate-300">
          <p>{postBody[0]}</p>
          <p>{postBody[1]}</p>

          <figure className="my-4">
            <img
              src={inlineImg}
              alt=""
              className="w-full rounded-2xl border border-border object-cover"
            />
            <figcaption className="mt-3 text-center text-sm text-muted">
              Inside the workspace teams use to ship every day.
            </figcaption>
          </figure>

          <p>{postBody[2]}</p>

          <blockquote className="border-l-2 border-accent pl-6 font-heading text-xl italic text-text">
            “The best tools disappear into the work. That has been our north star from
            the very first commit.”
          </blockquote>

          <p>{postBody[3]}</p>
          <p>{postBody[4]}</p>
        </div>
      </article>

      {/* Related */}
      <section className="container-x py-24">
        <h2 className="mb-10 font-heading text-3xl">Related posts</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/blog" className="btn-ghost">
            All articles <Arrow size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </PageTransition>
  )
}
