import { blogCover, blogWide, avatar } from '../lib/images'

export const categories = ['All', 'Product', 'Engineering', 'Design', 'Company']

const para = (s) => s

export const posts = [
  {
    slug: 'introducing-vertex-ai-workspace',
    title: 'Introducing Vertex: the AI workspace your team actually loves',
    category: 'Product',
    excerpt:
      'Today we are opening Vertex to the public. Here is the story of why we built an AI workspace from the ground up.',
    cover: blogCover.product,
    wide: blogWide.product,
    readTime: '6 min read',
    date: 'May 28, 2026',
    author: { name: 'Sarah Chen', avatar: avatar(0, 80) },
    keyword: 'product',
  },
  {
    slug: 'how-we-built-realtime-collaboration',
    title: 'How we built conflict-free real-time collaboration',
    category: 'Engineering',
    excerpt:
      'CRDTs, presence, and a lot of edge cases. A deep dive into the engine that keeps every cursor in sync.',
    cover: blogCover.engineering,
    wide: blogWide.engineering,
    readTime: '11 min read',
    date: 'May 19, 2026',
    author: { name: 'Marcus Reid', avatar: avatar(1, 80) },
    keyword: 'engineering',
  },
  {
    slug: 'designing-motion-that-means-something',
    title: 'Designing motion that means something',
    category: 'Design',
    excerpt:
      'Animation is not decoration. We share the principles behind every transition in the Vertex interface.',
    cover: blogCover.design,
    wide: blogWide.design,
    readTime: '8 min read',
    date: 'May 11, 2026',
    author: { name: 'Ayla Kowalski', avatar: avatar(6, 80) },
    keyword: 'design',
  },
  {
    slug: 'our-series-b-and-whats-next',
    title: 'Our Series B and what comes next',
    category: 'Company',
    excerpt:
      'We raised to go further, faster. A note on the milestone and the responsibility that comes with it.',
    cover: blogCover.company,
    wide: blogWide.company,
    readTime: '4 min read',
    date: 'May 2, 2026',
    author: { name: 'Jordan Park', avatar: avatar(3, 80) },
    keyword: 'company',
  },
  {
    slug: 'prompting-patterns-for-teams',
    title: 'Prompting patterns that scale across a whole team',
    category: 'Product',
    excerpt:
      'Reusable prompts, shared context, and guardrails. How high-performing teams get the most out of Vertex AI.',
    cover: blogCover.ai,
    wide: blogWide.ai,
    readTime: '7 min read',
    date: 'Apr 24, 2026',
    author: { name: 'Sarah Chen', avatar: avatar(0, 80) },
    keyword: 'ai',
  },
  {
    slug: 'automating-the-busywork',
    title: 'Automating the busywork: workflows in Vertex',
    category: 'Engineering',
    excerpt:
      'From triage to triggers, see how teams wire Vertex into the rest of their stack with zero glue code.',
    cover: blogCover.workflow,
    wide: blogWide.workflow,
    readTime: '9 min read',
    date: 'Apr 15, 2026',
    author: { name: 'Marcus Reid', avatar: avatar(1, 80) },
    keyword: 'workflow',
  },
]

export const getPost = (slug) => posts.find((p) => p.slug === slug)

export const relatedPosts = (slug) =>
  posts.filter((p) => p.slug !== slug).slice(0, 3)

export const postBody = [
  para(
    'When we started Vertex, the promise of AI at work felt enormous and the reality felt scattered. Teams were stitching together half a dozen tools, copying context between tabs, and losing the thread of what they were actually trying to do. We believed there was a calmer, more coherent way to work.'
  ),
  para(
    'The first principle was simple: the AI should understand your context without you having to recreate it every time. That meant building a workspace where documents, plans, conversations, and data live close together, and where the assistant can see across all of them. No more pasting the same brief into five different prompts.'
  ),
  para(
    'The second principle was that speed is a feature. Every interaction in Vertex is designed to feel instant. Collaboration is conflict-free and real-time. Analytics return in seconds. The interface gets out of your way so the work can take center stage.'
  ),
  para(
    'None of this matters if people do not trust it. From day one we built with enterprise-grade security, granular permissions, and a clear data posture. Your work is yours, and the controls to prove it are built in, not bolted on.'
  ),
  para(
    'This is just the beginning. We are shipping quickly, listening closely, and building the workspace we always wanted for ourselves. We would love for you to build it with us.'
  ),
]
