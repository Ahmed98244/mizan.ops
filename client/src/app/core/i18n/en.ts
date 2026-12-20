import type { Translation } from './ar';

/** English copy. Typed against the Arabic file, so a missing key fails the build. */
export const en: Translation = {
  meta: {
    title: 'mizan.ops | Decision intelligence for manufacturers',
    description:
      'mizan.ops is a decision-intelligence platform for manufacturers: production scheduling, inventory planning, distribution, and demand forecasting powered by operations research and AI.',
  },

  nav: {
    links: ['Product', 'How it works', 'Industries', 'Results', 'About'],
    cta: 'Book a demo',
    home: 'Home',
    menu: 'Menu',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    lightTitle: 'Light mode',
    darkTitle: 'Dark mode',
    langButton: 'عربي',
    langLabel: 'التبديل إلى العربية',
    langTarget: 'ar',
  },

  hero: {
    badge: 'New',
    pill: 'AI-powered optimization engine',
    titleLine1: 'Every decision in your factory,',
    titleAccent: 'precisely weighed.',
    lead: 'Mizan turns your production, inventory, and demand data into optimal operating plans in minutes — scheduling, inventory, distribution, and what-if scenarios in one platform.',
    ctaPrimary: 'Book a demo',
    ctaSecondary: 'See how it works',
    videoLabel: 'Mizan intro video',
    videoClose: 'Close video',
    highlights: ['Starts from an Excel file', 'A trial on your own data', 'Your data stays confidential'],
    mock: {
      title: 'Production plan — Week 48',
      live: 'Just optimized',
      kpis: ['Line utilization', 'On-time orders', 'Cost savings'],
      days: ['Sat', 'Sun', 'Mon', 'Tue'],
      rows: ['Line 1', 'Line 2', 'Line 3', 'Packing', 'Warehouse'],
      float1: 'idle inventory',
      float1Sub: 'vs. manual planning',
      float2: '4 minutes',
      float2Sub: 'instead of 2 days',
    },
  },

  strip: {
    text: 'Built for factories in Saudi Arabia and the Gulf — aligned with Vision 2030 industrial goals',
  },

  problem: {
    eyebrow: 'The problem',
    titleLine1: 'Still running your factory',
    titleLine2: 'on Excel and gut feel?',
    text: 'Every department plans on its own. The result: excess stock, idle lines, and late orders.',
    beforeTitle: 'Before Mizan',
    afterTitle: 'With Mizan',
    before: [
      'Manual planning that takes days and changes by the hour',
      'Excess stock sitting next to shortages of critical materials',
      'Sales, production, and procurement pulling in different directions',
      "No one knows a decision's impact until it's made",
    ],
    after: [
      'An optimal plan, computed mathematically in minutes',
      'The right balance of cost, service, and capacity',
      'One source of truth for every department',
      'Test any scenario and see its impact instantly',
    ],
  },

  modules: {
    eyebrow: 'The platform',
    titleStart: 'Four modules.',
    titleAccent: 'One engine.',
    text: "Start with the module that matters most to your factory, and add the rest when you're ready.",
    items: [
      { title: 'Production scheduling', text: 'Sequence work orders across lines and machines while minimizing changeovers and delays.' },
      { title: 'Inventory planning', text: 'Optimal lot sizes and reorder points that free up working capital without stockouts.' },
      { title: 'Distribution & supply', text: 'The lowest-cost way to move products between plants, warehouses, and customers.' },
      { title: 'Forecasting & scenarios', text: 'Forecast demand with AI and compare what-if plans before you commit.' },
    ],
  },

  how: {
    eyebrow: 'How it works',
    title: 'From data to decision in 3 steps',
    steps: [
      { title: 'We start with your data', text: 'From Excel files you export from your current system — without disrupting your operations.' },
      { title: 'The engine optimizes', text: 'Operations research and AI models balance thousands of constraints to find the optimal plan.' },
      { title: 'You approve', text: 'Review the plan on a clear dashboard, adjust it, and approve it in one click.' },
    ],
  },

  stats: {
    eyebrow: 'Impact',
    title: 'Numbers your board will understand',
    labels: ['Lower inventory costs', 'Higher line utilization', 'Faster plan preparation', 'On-time delivery'],
  },

  sectors: {
    eyebrow: 'Industries',
    title: 'However complex your plant, Mizan keeps it balanced',
    items: [
      { title: 'Food & beverage', text: 'Shelf life, seasonality, and frequent line changeovers' },
      { title: 'Chemicals & petrochemicals', text: 'Batches, blends, and safety constraints' },
      { title: 'Plastics & packaging', text: 'Molds, colors, and run sequencing' },
      { title: 'Pharmaceuticals', text: 'Batch traceability and regulatory compliance' },
      { title: 'Metals & building materials', text: 'Energy-intensive operations with high running costs' },
      { title: 'Distribution & retail', text: 'Warehouse networks and delivery fleets' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    title: 'Works with the systems you already have',
    text: 'No need to replace anything — Mizan reads from your sources and sends the plan back to them.',
  },

  // Lord Kelvin, lecture "Electrical Units of Measurement" (1883).
  testimonial: {
    quote: '“When you can measure what you are speaking about, and express it in numbers, you know something about it.”',
    avatar: 'K',
    name: 'Lord Kelvin',
    title: 'Physicist and engineer',
  },

  demo: {
    eyebrow: 'Get started',
    titleLine1: 'See the optimal plan',
    titleLine2: 'for your factory in 30 days',
    text: "A pilot on your real data, with no commitment. If we don't show clear savings, you don't pay.",
    fields: {
      fullName: 'Full name',
      jobTitle: 'Job title',
      email: 'Work email',
      company: 'Company name',
      sector: 'Industry',
    },
    emailPlaceholder: 'name@company.com',
    errors: {
      fullName: 'Enter your full name',
      email: 'Enter a valid email address',
      company: 'Enter your company name',
    },
    sectors: ['Food & beverage', 'Chemicals & petrochemicals', 'Plastics & packaging', 'Pharmaceuticals', 'Metals & building materials', 'Other'],
    submit: 'Book a demo',
    sending: 'Sending…',
    errorRateLimit: 'Too many attempts. Try again in a minute.',
    errorGeneric: "Couldn't send your request. Check your connection and try again.",
    successTitle: 'Request received',
    successText: 'Our team will contact you within one business day to schedule your demo.',
    again: 'Send another request',
    whatsapp: 'Or message us on WhatsApp',
    whatsappText: 'Hello%2C%20I%20would%20like%20to%20learn%20more%20about%20mizan.ops%20and%20book%20a%20demo.',
  },

  footer: {
    about: 'The decision-intelligence platform for manufacturers in Saudi Arabia and the Gulf. We balance cost, capacity, and service — in the language of mathematics.',
    columns: [
      { title: 'Product', links: ['Production scheduling', 'Inventory planning', 'Distribution', 'Forecasting'] },
      { title: 'Company', links: ['About us', 'Success stories', 'Careers', 'Contact us'] },
    ],
    contactTitle: 'Contact',
    location: 'Riyadh, Saudi Arabia',
    bookDemo: 'Book a demo',
    rights: 'All rights reserved.',
    legal: 'Privacy · Terms',
  },
};
