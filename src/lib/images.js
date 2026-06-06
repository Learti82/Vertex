// Curated, real Unsplash photo IDs. The legacy `source.unsplash.com` redirect
// endpoint is deprecated and unreliable, so we build direct `images.unsplash.com`
// URLs from known-good photo IDs. This guarantees real images load everywhere.

const base = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

// Portraits used for avatars / team / testimonials
const portraits = [
  '1494790108377-be9c29b29330', // woman
  '1500648767791-00dcc994a43e', // man
  '1438761681033-6461ffad8d80', // woman
  '1507003211169-0a1dd7228f2d', // man
  '1517841905240-472988babdf9', // woman
  '1506794778202-cad84cf45f1d', // man
  '1534528741775-53994a69daeb', // woman
  '1472099645785-5658abf4ff4e', // man
  '1531123897727-8f129e1688ce', // man
  '1544005313-94ddf0286df2', // woman
  '1488161628813-04466f872be2', // man
  '1487412720507-e7ab37603c6f', // woman
]

export const avatar = (i = 0, size = 64) =>
  base(portraits[i % portraits.length], size, size)

export const team = {
  woman1: base(portraits[0], 600, 600),
  man1: base(portraits[1], 600, 600),
  woman2: base(portraits[6], 600, 600),
  man2: base(portraits[3], 600, 600),
}

// Scenic / contextual imagery
export const img = {
  heroBg: base('1451187580459-43490279c0fa', 1600, 900), // space/abstract
  office: base('1497366216548-37526070297c', 900, 600), // modern office
  officeTeam: base('1522071820081-009f0129c71c', 900, 600), // team
  writing: base('1455390582262-044cdead277a', 700, 500), // writing/desk
  calendar: base('1506784983877-45594efa4cbe', 700, 500), // calendar/planning
  collab: base('1600880292203-757bb62b4baf', 700, 500), // collaboration
  analytics: base('1551288049-bebda4e38f71', 700, 500), // analytics dashboard
}

// Blog cover images by category keyword
export const blogCover = {
  product: base('1531403009284-440f080d1e12', 600, 400),
  engineering: base('1517180102446-f3ece451e9d8', 600, 400),
  design: base('1561070791-2526d30994b5', 600, 400),
  company: base('1521737604893-d14cc237f11d', 600, 400),
  ai: base('1620712943543-bcc4688e7485', 600, 400),
  workflow: base('1486312338219-ce68d2c6f44d', 600, 400),
}

export const blogWide = {
  product: base('1531403009284-440f080d1e12', 1200, 600),
  engineering: base('1517180102446-f3ece451e9d8', 1200, 600),
  design: base('1561070791-2526d30994b5', 1200, 600),
  company: base('1521737604893-d14cc237f11d', 1200, 600),
  ai: base('1620712943543-bcc4688e7485', 1200, 600),
  workflow: base('1486312338219-ce68d2c6f44d', 1200, 600),
}

export const inlineImg = base('1517245386807-bb43f82c33c4', 1000, 560)

export default base
