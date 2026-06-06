export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Free forever',
    monthly: 0,
    yearly: 0,
    note: 'For individuals getting started',
    cta: 'Get started',
    featured: false,
    features: [
      { label: 'Up to 3 projects', included: true },
      { label: 'AI writing assistant', included: true },
      { label: '1 GB storage', included: true },
      { label: 'Community support', included: true },
      { label: 'Smart calendar', included: false },
      { label: 'Advanced analytics', included: false },
      { label: 'Priority support', included: false },
      { label: 'SSO & SAML', included: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For growing teams',
    monthly: 19,
    yearly: 15,
    note: 'per user / month',
    cta: 'Start free trial',
    featured: true,
    features: [
      { label: 'Unlimited projects', included: true },
      { label: 'AI writing assistant', included: true },
      { label: '100 GB storage', included: true },
      { label: 'Priority support', included: true },
      { label: 'Smart calendar', included: true },
      { label: 'Advanced analytics', included: true },
      { label: '40+ integrations', included: true },
      { label: 'SSO & SAML', included: false },
    ],
  },
  {
    id: 'team',
    name: 'Team',
    tagline: 'For scaling orgs',
    monthly: 49,
    yearly: 39,
    note: 'per user / month',
    cta: 'Start free trial',
    featured: false,
    features: [
      { label: 'Everything in Pro', included: true },
      { label: 'Unlimited storage', included: true },
      { label: 'Dedicated success manager', included: true },
      { label: 'Advanced security', included: true },
      { label: 'Audit logs', included: true },
      { label: 'Custom workflows', included: true },
      { label: 'SSO & SAML', included: true },
      { label: '99.9% uptime SLA', included: true },
    ],
  },
]

export const faqs = [
  {
    q: 'Can I switch plans at any time?',
    a: 'Absolutely. You can upgrade, downgrade, or cancel from your billing settings at any moment. Changes are prorated automatically.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes — every paid plan starts with a 14-day free trial. No credit card required to begin, and you can cancel before it ends with no charge.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, and Team plans can be invoiced annually via bank transfer. All payments are processed securely through Stripe.',
  },
  {
    q: 'How does per-seat pricing work?',
    a: 'You only pay for active members in your workspace. Add or remove seats anytime, and your next invoice reflects the change automatically.',
  },
  {
    q: 'Do you offer discounts for nonprofits or students?',
    a: 'We do. Verified nonprofits, educators, and students receive significant discounts. Reach out to our team and we will get you set up.',
  },
  {
    q: 'Is my data secure?',
    a: 'Security is foundational. Vertex is SOC 2 Type II compliant, encrypts data in transit and at rest, and offers SSO, audit logs, and granular permissions.',
  },
]

export const comparison = {
  groups: [
    {
      name: 'Core',
      rows: [
        { label: 'Projects', starter: '3', pro: 'Unlimited', team: 'Unlimited' },
        { label: 'Storage', starter: '1 GB', pro: '100 GB', team: 'Unlimited' },
        { label: 'AI writing assistant', starter: true, pro: true, team: true },
        { label: 'Smart calendar', starter: false, pro: true, team: true },
      ],
    },
    {
      name: 'Collaboration',
      rows: [
        { label: 'Real-time editing', starter: true, pro: true, team: true },
        { label: 'Guest access', starter: '—', pro: '10', team: 'Unlimited' },
        { label: '40+ integrations', starter: false, pro: true, team: true },
        { label: 'Custom workflows', starter: false, pro: false, team: true },
      ],
    },
    {
      name: 'Security & support',
      rows: [
        { label: 'Priority support', starter: false, pro: true, team: true },
        { label: 'SSO & SAML', starter: false, pro: false, team: true },
        { label: 'Audit logs', starter: false, pro: false, team: true },
        { label: '99.9% uptime SLA', starter: false, pro: false, team: true },
      ],
    },
  ],
}
