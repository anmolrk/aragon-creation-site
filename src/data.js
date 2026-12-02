// ─────────────────────────────────────────────────────────────
//  All prices, text and contact details live in this one file.
//  Change a number or a line here and the whole website updates.
// ─────────────────────────────────────────────────────────────

export const CONTACT = {
  name: 'Anmol Raj',
  role: 'Founder',
  company: 'Aragon Creation',
  tagline: 'Website Solutions for Your Business',
  email: 'arajk2101@gmail.com',
  phone: '+91 79798 63343',
  whatsapp: '917979863343', // country code + number, no "+" or spaces
  portfolio: 'https://anmol-raj-kr.web.app/',
  brochure: './Aragon-Creation-Pricing-Guide.pdf', // file lives in /public
};

export const waLink = (message = '') =>
  `https://wa.me/${CONTACT.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

// ── Website packages ─────────────────────────────────────────
export const COMMON_INCLUDES = [
  'Mobile-Responsive Design',
  'Custom Homepage',
  'Free SSL (https)',
  'WhatsApp Button',
  'Contact Forms & Lead Capture',
  'On-Page SEO Setup',
  'Speed Optimization',
  'Google Analytics',
];

// s: 'y' = included, 'n' = not included, 'a' = add-on available
export const PACKAGES = [
  {
    id: 'portfolio',
    name: 'Portfolio',
    best: 'Best for professionals, creators & service businesses who need a polished online presence.',
    price: 14999,
    features: [
      { t: 'Up to 5 Pages', s: 'y' },
      { t: 'Live Chat Integration', s: 'n' },
      { t: 'E-commerce, Payment & Shipping', s: 'n' },
      { t: 'Product Review System', s: 'n' },
      { t: 'Automated Email/SMS', s: 'n' },
      { t: 'Brand Identity Package*', s: 'a' },
      { t: 'CRM Integration for Leads', s: 'n' },
      { t: 'AI Content Optimization', s: 'n' },
      { t: 'Advanced WhatsApp API & AI SEO', s: 'n' },
      { t: 'Custom API Integration', s: 'n' },
    ],
    meta: [
      ['Delivery', '7–10 working days'],
      ['Free Support', '30 days'],
      ['Design Revisions', '2 rounds'],
      ['Training', '1 session'],
    ],
  },
  {
    id: 'pro',
    name: 'Pro (E-Commerce)',
    popular: true,
    best: 'Best for growing businesses who want to sell online with automation, reviews & lead generation.',
    price: 24999,
    features: [
      { t: 'Up to 100 Products', s: 'y' },
      { t: 'Live Chat Integration', s: 'y' },
      { t: 'E-commerce, Payment & Shipping', s: 'y' },
      { t: 'Product Review System', s: 'y' },
      { t: 'Automated Email/SMS (Orders)', s: 'y' },
      { t: 'Brand Identity Package*', s: 'a' },
      { t: 'CRM Integration for Leads', s: 'n' },
      { t: 'AI Content Optimization', s: 'n' },
      { t: 'Advanced WhatsApp API & AI SEO', s: 'n' },
      { t: 'Custom API Integration', s: 'n' },
    ],
    meta: [
      ['Delivery', '3–4 weeks'],
      ['Free Support', '30 days'],
      ['Design Revisions', '2 rounds'],
      ['Training', '1 session'],
    ],
  },
  {
    id: 'elite',
    name: 'Elite (All Inclusive)',
    best: 'Best for brands who need an advanced custom design, AI-driven marketing, automation & CRM.',
    price: 39999,
    brandIncluded: true,
    features: [
      { t: 'Unlimited Products', s: 'y' },
      { t: 'AI-Powered Live Chat', s: 'y' },
      { t: 'E-commerce, Payment & Shipping', s: 'y' },
      { t: 'AI-Enhanced Product Reviews', s: 'y' },
      { t: 'Automated Email/SMS', s: 'y' },
      { t: 'Brand Identity Package (Free)', s: 'y' },
      { t: 'CRM Integration for Leads', s: 'y' },
      { t: 'AI Content Optimization', s: 'y' },
      { t: 'Advanced WhatsApp API & AI SEO', s: 'y' },
      { t: 'Custom API Integration', s: 'y' },
    ],
    meta: [
      ['Delivery', '4–6 weeks'],
      ['Free Support', '60 days'],
      ['Design Revisions', '3 rounds'],
      ['Training', '2 sessions'],
    ],
  },
];

export const SETUP = {
  total: 11191,
  items: [
    ['Premium Hosting – 4 Years (includes a free domain for the 1st year)', 6192],
    ['Essential Plugins (Security, E-commerce, Forms, Performance)', 3000],
    ['Payment Gateway Setup (if needed – Razorpay, Stripe, PayPal, etc.)', 1999],
  ],
  note: '*Approximate, paid separately from the package price. Hosting, domain and plugin charges follow the provider’s pricing at the time of purchase and may change.',
};

export const ADDON = {
  name: 'Brand Identity Package',
  detail: 'Logo, Color Palette, Business Card',
  price: 6499,
};

export const WHICH = [
  ['Portfolio', 'Best for professionals, creators & service businesses who need a fast, polished online presence.'],
  ['Pro (E-Commerce)', 'Best for growing businesses who want to sell online with payments, shipping, reviews, WhatsApp & lead generation.'],
  ['Elite', 'Best for brands who need AI-driven marketing, automation, performance optimization, analytics & CRM.'],
];

export const TIMELINE = [
  { n: 'Plan', d: 'Days 1–3', p: 'We understand your business, goals and customers, finalise the sitemap and collect your content.' },
  { n: 'Design', d: 'Week 1', p: 'Custom homepage and key page designs, shared with you for feedback and revisions.' },
  { n: 'Build', d: 'Weeks 2–3', p: 'Development, products, payments, shipping, WhatsApp and other integrations.' },
  { n: 'Test', d: 'Week 4', p: 'Checks on mobile and browsers, speed, forms, checkout and every link.' },
  { n: 'Launch', d: 'Week 4', p: 'Go live, connect domain and analytics, and a handover training session.' },
];

export const PAYMENTS = [
  ['On confirmation (project kick-off)', '50%', 7500, 12500, 20000],
  ['Before launch', '50%', 7499, 12499, 19999],
  ['Total', '100%', 14999, 24999, 39999],
];

// ── Monthly services ─────────────────────────────────────────
export const MGMT = {
  price: 5000,
  yearly: 'Yearly: ₹50,000 (2 months free)',
  kv: [
    ['Billing', 'Monthly, in advance'],
    ['Starts', 'After free support'],
    ['Cancel', 'Prior written notice'],
    ['New products', 'Included'],
  ],
  includes: [
    'Plugin, Theme & Security Updates',
    'Product & Price Updates',
    'Bug Fixes & Website Health Checks',
    'Regular Backups & Uptime Monitoring',
    'Speed & Performance Monitoring',
    'Minor Design & Content Changes',
    'Festive & Seasonal Banner Updates',
    'Trend-Based Sales & Offer Setup',
    'Priority Turnaround on Requests',
    'Monthly Website Health Report',
  ],
  note: 'New features and new pages are outside this plan and are quoted separately when you need them.',
};

export const SEO = {
  price: 5000,
  lead: 'Most customers search on Google before they call, visit or buy. Our SEO plan keeps it simple: every month we complete a fixed amount of work on your website and Google profile, track where you rank, and show you exactly what was done. No jargon and no vague promises.',
  monthly: [
    ['Pages / products optimized', 'titles, descriptions, headings, image alt text, internal links', 'Up to 10'],
    ['SEO blog articles written for your keywords', '800–1,000 words', '2'],
    ['Google Business Profile posts & updates', '', '4'],
    ['Local listings / business directory submissions', '', '5'],
    ['Technical health check & fixes', 'speed, errors, broken links', 'Monthly'],
    ['Keywords tracked', '', 'Up to 15'],
    ['Performance report + 30-minute review call', '', '1'],
  ],
  kv: [
    ['Minimum Duration', '3 months'],
    ['Best Results', '6+ months'],
    ['First-Month Setup', 'Included free'],
    ['Report', 'Every month'],
    ['Payment', 'Advance, monthly'],
  ],
  firstMonth: [
    'Full website SEO audit',
    'Keyword plan for your products & services',
    'Review of your top 3 competitors',
    'Google Search Console & Analytics setup',
    'Sitemap, robots.txt & schema setup',
    'Google Business Profile optimization',
  ],
  phases: [
    { m: 'Months 1–2', t: 'Fix the Basics', l: ['Fix issues found in the audit', 'Improve page speed & mobile experience', 'Optimize your most important pages', 'Get your Google Business Profile working for you'] },
    { m: 'Months 3–4', t: 'Build Visibility', l: ['Optimize product, category & service pages', 'Publish helpful blog articles', 'Add local listings to build trust', 'First movement in rankings & traffic'] },
    { m: 'Months 5–6', t: 'Strengthen & Scale', l: ['Refresh pages that are close to page 1', 'Target new keywords that bring sales', 'Review what converts into enquiries', 'Plan the next 6 months together'] },
  ],
  report: ['Keyword positions', 'Visitors from Google', 'Calls, enquiries & sales from search', 'Work completed this month', 'Plan for next month'],
  honest: 'SEO takes time – most websites start to see movement in 3–4 months. Rankings depend on your competition and on Google’s algorithm, so nobody can honestly promise a specific position. What we do promise is the work, the numbers and full transparency every month.',
};

export const SOCIAL = {
  price: 12000,
  lead: 'Every post is designed in-house by a UI/UX and graphic designer – no generic templates. We plan, design, write, publish and manage your Instagram and Facebook so your brand stays active and consistent while you focus on running your business.',
  monthly: [
    ['Custom-designed feed posts', 'single image or carousel', '12'],
    ['Reels', 'edited from your photos/videos, with music & text', '6'],
    ['Story creatives', '', '12'],
    ['Content calendar, shared in advance for approval', '', '1'],
    ['Captions & hashtag set for every post', '', 'Included'],
    ['Replies to comments & DMs', 'Mon–Sat', 'Included'],
    ['Performance report', 'reach, followers, engagement, top posts', '1'],
  ],
  kv: [
    ['Minimum Duration', '3 months'],
    ['Platforms', 'Instagram & Facebook'],
    ['Posting', '3 feed posts / week'],
    ['Profile Makeover', 'Included (month 1)'],
    ['Design', '100% custom'],
    ['Payment', 'Advance, monthly'],
  ],
  mix: [
    ['40%', 'Products & Offers', 'Product highlights, new launches, offers and festive sales.'],
    ['25%', 'Brand & Trust', 'Behind the scenes, your process and team, customer reviews.'],
    ['20%', 'Tips & Value', 'How-tos, FAQs and buying guides people save and share.'],
    ['15%', 'Trends & Moments', 'Festivals, trending reel formats and timely posts.'],
  ],
  flow: [
    ['Plan', 'Content calendar and ideas shared before the month starts.'],
    ['Create', 'Designs, reels and captions prepared in-house.'],
    ['Approve', 'You review and approve – within 48 hours keeps us on schedule.'],
    ['Publish & Report', 'Posts go live on schedule, we handle replies and send your report.'],
  ],
  notIncluded: ['Ad budget for Meta ads (ad management quoted on request)', 'Professional photo or video shoots', 'Extra creatives beyond the monthly quantity (quoted per piece)', 'Raw or editable source design files (on request)'],
  needFromYou: ['Product photos and videos – good phone videos work well', 'Details of offers, launches and events in advance', 'Access to your Instagram & Facebook pages', 'Approvals within 48 hours'],
};

export const BUNDLE = {
  price: 20000,
  separate: 22000,
  perks: ['One team for your website, SEO & social media', 'SEO keywords and social content planned together', 'One combined monthly performance report', 'Single point of contact & monthly strategy call'],
  items: [
    ['Website Management', 'Updates, security, backups, product & price changes', 5000],
    ['SEO', '10 pages optimized, 2 blogs, local SEO, monthly report', 5000],
    ['Social Media Marketing', '12 posts, 6 reels, 12 stories, replies to comments & DMs', 12000],
  ],
  note: 'Minimum duration 3 months · Billed monthly in advance',
};

export const MONTHLY_OPTIONS = [
  { id: 'mgmt', name: 'Website Management', price: 5000 },
  { id: 'seo', name: 'SEO', price: 5000 },
  { id: 'social', name: 'Social Media Marketing', price: 12000 },
];

// ── How it works / Why us ────────────────────────────────────
export const HOW = [
  'Choose Your Website Package (Portfolio, Pro or Elite – based on your business needs)',
  'Confirm Hosting & Setup (≈ ₹11,191* one-time – 4 years hosting, essential plugins & payment gateway)',
  'Add Brand Identity if needed (₹6,499 – free with Elite)',
  'Pay the 50% Advance & Share Your Content (text, images, logo, product details)',
  'Design, Development & Review (with 2 rounds of design revisions, 3 for Elite)',
  'Go Live! (Balance payment, launch, handover training & free support period)',
  'Grow Every Month (Website Management, SEO, Social Media – or all three with the Growth Bundle)',
];

export const WHY = [
  ['Designed, Not Templated', 'In-house UI/UX and graphic design, so your website, logo and social posts look unique to your brand.'],
  ['Built by a Software Developer', 'WordPress or fully custom-coded websites that are clean, fast, secure and easy to scale.'],
  ['Transparent & Flexible Pricing', 'No hidden fees. Start small and upgrade anytime as your business grows.'],
  ['SEO & AI-Ready', 'Websites built to rank, with AI-assisted content and optimization.'],
  ['Mobile-First & Fast', 'Optimized for the phones your customers actually use.'],
  ['You Own Everything', 'Your domain, website and content belong to you.'],
  ['One Point of Contact', 'Talk directly to the person building your website, with a monthly report for every service.'],
];

// ── Glossary & Terms ─────────────────────────────────────────
export const GLOSSARY = {
  Website: [
    ['Portfolio Website', 'A website for individuals or businesses to showcase their work, skills or services, without e-commerce functionality.'],
    ['E-commerce Website', 'A website that lets businesses sell products or services online with a shopping cart and checkout system.'],
    ['Mobile Responsive', 'The website adapts to every screen size for a seamless experience on desktops, tablets and smartphones.'],
    ['Custom Homepage Layout', 'A uniquely designed homepage that matches your branding and business needs instead of a generic template.'],
    ['WhatsApp Integration', 'A chat button for direct customer interaction via WhatsApp, improving support and engagement.'],
    ['Live Chat Integration', 'Real-time chat with customers using platforms like Tawk.to or Crisp.'],
    ['Product Review System', 'Lets customers leave reviews and ratings on products to build trust and social proof.'],
    ['On-Page SEO Setup', 'Initial SEO groundwork at launch: page titles, meta descriptions, headings, sitemap and Search Console setup.'],
    ['AI Content Optimization', 'AI-assisted generation of blog posts, product descriptions and SEO-enhanced text.'],
    ['Performance Optimization', 'Fast page loads through caching, image compression and CDN integration.'],
    ['Automated Email/SMS Setup', 'Automated messages for order confirmations, shipping updates and other notifications.'],
    ['Brand Identity Package', 'Logo design, business card layout and brand color selection for a consistent brand image.'],
    ['Custom Forms & Lead Capture', 'Customized contact or enquiry forms to collect customer details and potential leads.'],
    ['Payment Gateway Setup', 'One-time integration of payment systems like Razorpay, PayPal and Stripe for secure transactions.'],
    ['CRM Integration', 'Connecting the website with CRM tools like HubSpot or Zoho for lead and customer management.'],
    ['Conversion Tracking & Analytics', 'Tools like Google Analytics and Meta Pixel to monitor website performance and user behavior.'],
    ['Custom API Integration', 'Connecting the website with third-party applications (e.g. shipping providers, ERP systems).'],
    ['Hosting & Domain', 'Hosting stores the website files; the domain is the website’s address (e.g. www.yourbusiness.com).'],
    ['Essential Plugin Integration', 'Installing the plugins needed for security, SEO, speed and e-commerce functionality.'],
    ['Design Revision', 'A round of consolidated feedback and changes on the approved design before development continues.'],
  ],
  'Monthly Services': [
    ['Website Management', 'Monthly care for a live website: updates, security, backups, bug fixes, product/price changes and seasonal updates.'],
    ['Page Optimization (SEO)', 'Improving a page’s title, description, headings, image alt text and internal links so Google understands it better.'],
    ['Keyword Tracking', 'Checking every month where your website appears on Google for the search terms that matter to your business.'],
    ['Technical Health Check', 'A monthly check for slow pages, errors and broken links, with fixes applied.'],
    ['Google Business Profile', 'Your free business listing on Google Search and Maps, with posts, photos, hours and reviews.'],
    ['Local Listings', 'Adding your business details to trusted online directories so Google sees consistent information.'],
    ['Schema Markup', 'Structured data that helps Google show rich results such as ratings, prices and FAQs.'],
    ['Carousel Post', 'A swipeable post with several images or slides in one feed post.'],
    ['Reels & Story Creatives', 'Short vertical videos and 24-hour story posts for Instagram and Facebook.'],
    ['Content Calendar', 'A monthly plan of what will be posted, on which platform and on which date.'],
    ['Trend-Based Optimizations', 'Limited-time sales, festive discounts and campaign banners based on season and trends.'],
    ['Growth Bundle', 'Website Management, SEO and Social Media Marketing combined in one discounted monthly plan.'],
  ],
};

export const TERMS = [
  ['Website Payments', '50% is paid on confirmation to start the project and 50% before the website goes live. One-time setup costs (hosting, domain, plugins, payment gateway) are paid at the time of purchase.'],
  ['Monthly Services', 'Website Management, SEO, Social Media and the Growth Bundle are paid in advance at the start of each monthly cycle.'],
  ['Minimum Commitment', 'SEO, Social Media and the Growth Bundle run for at least 3 months. Website Management can be stopped at any time with written notice before the next cycle.'],
  ['Timeline', 'The project clock starts once the advance and all content (text, images, logo, product details) are received. Late content or approvals move the launch date by the same amount of time.'],
  ['Revisions & Scope', 'Each package includes the revision rounds listed with the package. Extra revision rounds, new pages or new features are estimated separately before any work begins.'],
  ['Free Support', 'Covers bug fixes and small corrections for 30 days after launch (60 days for Elite). New features or content are outside free support; ongoing care is available through the Website Management plan.'],
  ['Ownership', 'Once full payment is made, the domain, website and all content created for it belong to the client.'],
  ['Domain & Hosting', 'Charged at the provider’s prices. Renewals after the free domain year and after the hosting term are the client’s responsibility.'],
  ['Approvals & Access', 'The client shares the required logins and approves content on time – within 48 hours for social media posts and 3 working days for SEO content.'],
  ['SEO Results', 'Rankings depend on competition and on search engine algorithms, so no specific position can be guaranteed. The agreed monthly work and reporting are always delivered.'],
  ['Social Media Extras', 'Meta ad budget, professional shoots and creatives beyond the monthly quantity are charged separately. Editable source files are shared on request.'],
  ['Third-Party Costs', 'Premium plugins, paid tools, special API integrations or other subscriptions are charged at actual cost.'],
  ['Content', 'The client supplies text, images and brand material unless content creation is part of the chosen service.'],
  ['Refunds', 'No refunds once work has started; a partial refund may be considered if a project is cancelled before design approval. Monthly fees cover the month already paid for and are not refundable.'],
];
