// ByteUprise — shared site data (DRAFT rebuild, 17 Nov 2026).
// Only verified facts live here: no prices anywhere, no GBJBuzz,
// no placement / scale / testimonial claims, no invented team or clients.
// Contact details are the ones already published on byteuprise.org.

export const CONTACT = {
  emailGeneral: "contact@byteuprise.org",
  emailHr: "hr@byteuprise.org",
  phones: ["7387943653", "7263020556"],
  // Pune address exactly as published on the live site (HQ2 line, GBJBuzz HQ1 removed).
  addressPune:
    "403, Malhar Heights, Gama Building, Shivnagar, Chirke Colony, Lohegaon, Pune",
  city: "Pune, Maharashtra, India",
  instagram: "https://www.instagram.com/byteuprise/",
} as const;

export const NAV_LINKS = [
  { name: "Home", url: "/" },
  { name: "AI Solutions", url: "/ai-solutions" },
  { name: "Web & Software Development", url: "/web-software-development" },
  { name: "Services", url: "/services" },
  { name: "Internships", url: "/internships" },
  { name: "About", url: "/about" },
  { name: "Contact", url: "/contact" },
] as const;

// DRAFT: batch date is the 11-day-lead default only — NOT founder-confirmed.
// Do not publish a last date until the founder confirms the batch date.
export const INTERNSHIP_BATCH = {
  title: "Free AI Full Stack Internship",
  // Proposed batch start (pattern default, not founder-confirmed).
  batchStartLabel: "Monday, 30 November 2026",
  // Proposed last date (pattern default, not founder-confirmed).
  lastDateLabel: "Sunday, 29 November 2026, 11:59 PM IST",
  mode: "100% online",
} as const;

export const INTERNSHIP_DURATIONS = [
  {
    id: "1-month",
    label: "1 Month",
    whoSuits: "Students starting out, or building a first project.",
    prerequisites:
      "No prior knowledge required — curiosity and commitment to finish the work.",
    scope:
      "Foundations, Git, responsive frontend and introductory API use.",
    outcome: "Portfolio-ready website",
  },
  {
    id: "45-days",
    label: "45 Days",
    whoSuits: "Students with basic HTML, CSS and JavaScript.",
    prerequisites:
      "Comfort with basic HTML, CSS and JavaScript helps, but is not a barrier to applying.",
    scope:
      "Frontend, backend basics, database introduction and AI API integration.",
    outcome: "Small working full-stack application",
  },
  {
    id: "3-months",
    label: "3 Months",
    whoSuits: "Students ready for full-stack depth and a deployed project.",
    prerequisites:
      "Comfort with the 45 Days topics is expected — each duration builds on the one before it.",
    scope:
      "Full-stack workflows, authentication, AI features, testing and deployment.",
    outcome: "Deployed capstone application",
  },
  {
    id: "6-months",
    label: "6 Months",
    whoSuits: "Students wanting an extended, documented project.",
    prerequisites:
      "Comfort with the 3 Months topics is expected — each duration builds on the one before it.",
    scope:
      "Larger project scope, collaboration, documentation and iterative development.",
    outcome: "Substantial application with documented contributions",
  },
] as const;

export const AI_PACKAGES = [
  {
    slug: "ai-website-assistant",
    name: "AI Website Assistant",
    bestFor:
      "Small businesses, coaching institutes, clinics and local service businesses.",
    problem:
      "Customers message outside business hours or ask the same questions again and again, and enquiries get missed while the team is busy.",
    handover:
      "Delivery ends with the working assistant live on your website, the FAQ content it uses, and a short handover note on how to update answers and check conversation reports.",
    includes: [
      "AI chatbot for the website",
      "FAQs answered automatically",
      "Lead collection",
      "WhatsApp / email handover",
      "Basic conversation reports",
    ],
    clientProvides: [
      "Business details",
      "FAQs",
      "Services and contact details",
    ],
    success:
      "Number of enquiries handled, response quality and leads collected.",
    notIncluded:
      "Custom model training and integrations beyond WhatsApp / email handover — confirmed after discussion.",
  },
  {
    slug: "ai-business-automation",
    name: "AI Business Automation",
    bestFor:
      "Growing startups and small businesses with repetitive work.",
    problem:
      "The same manual work repeats every day — copying data between tools, processing documents, sending follow-ups — and it eats time and introduces errors.",
    handover:
      "Delivery ends with the automations running on your existing tools, the process documented, and a handover of how to run and adjust them.",
    includes: [
      "Workflow automation",
      "Document processing",
      "Email or WhatsApp automation",
      "AI-assisted reporting",
      "Simple dashboards",
    ],
    clientProvides: [
      "Existing process details",
      "Sample documents",
      "Access to current tools",
    ],
    success: "Time saved, reduced manual work and fewer errors.",
    notIncluded:
      "Replacement of existing core systems — automation is built around the tools already in use.",
  },
  {
    slug: "custom-ai-solution",
    name: "Custom AI Solution",
    bestFor: "Businesses with a specific product or data requirement.",
    problem:
      "Off-the-shelf tools do not fit a specific product or data problem, and the business needs AI built around its own data and workflow.",
    handover:
      "Delivery ends with the working application deployed, the data preparation and model choices documented, and a handover of how to use and maintain it.",
    includes: [
      "Custom AI application",
      "API integration",
      "Data preparation",
      "Model selection",
      "Testing and deployment support",
    ],
    clientProvides: [
      "Business problem",
      "Available data",
      "Technical access",
    ],
    success:
      "Agreed project goals, accuracy or efficiency improvement, and successful deployment.",
    notIncluded:
      "Ongoing model retraining contracts — support scope is agreed per project.",
  },
] as const;

export const DEV_PACKAGES = [
  {
    slug: "business-website",
    name: "Business Website",
    bestFor:
      "Local businesses, startups, clinics, institutes and service providers.",
    problem:
      "Customers search online first, and a business without a clear, fast website loses enquiries to competitors that have one.",
    handover:
      "Delivery ends with the live website, access to update content, and a handover of what was built and how to use it.",
    includes: [
      "Responsive website with a defined number of pages",
      "Contact form",
      "WhatsApp integration",
      "Basic SEO setup",
      "Google Maps",
      "Mobile optimisation",
    ],
    clientProvides: [
      "Business details",
      "Services",
      "Photos, content and logo",
    ],
    focus: "Professional online presence and enquiry generation.",
  },
  {
    slug: "ecommerce-website",
    name: "E-commerce Website",
    bestFor: "Retailers and small online sellers.",
    problem:
      "Selling through messages and phone calls does not scale — orders get mixed up, payments are chased manually, and customers cannot browse and buy on their own.",
    handover:
      "Delivery ends with the working store live, order and payment setup documented, and a handover of how to manage products and orders.",
    includes: [
      "Product catalogue",
      "Cart and checkout",
      "Payment gateway integration",
      "Order management",
      "Shipping setup",
      "Basic SEO",
    ],
    clientProvides: [
      "Product details and prices",
      "Photos",
      "Business policies",
    ],
    focus: "Working online store and smooth ordering.",
  },
  {
    slug: "custom-web-software",
    name: "Custom Web / Software Solution",
    bestFor: "Startups and businesses needing a specific system.",
    problem:
      "A spreadsheet or a generic tool no longer fits the way the business actually works, and workarounds cost time every day.",
    handover:
      "Delivery ends with the working system deployed, user accounts and admin access set up, and a handover of how to use and maintain it.",
    includes: [
      "Custom web application",
      "User accounts",
      "Dashboard",
      "Database",
      "API integration",
      "Admin panel",
      "Testing and deployment",
    ],
    clientProvides: [
      "Detailed requirements",
      "Workflows",
      "Access to existing systems",
    ],
    focus: "A working system built around the client's process.",
  },
] as const;

export const ALL_SERVICES = [
  {
    name: "Web Development",
    group: "Build",
    description:
      "Responsive, fast websites and web applications built with modern frameworks.",
    url: "/web-software-development",
  },
  {
    name: "UI/UX Design",
    group: "Build",
    description:
      "Clear, usable interfaces designed around the people who will use them.",
    url: "/contact",
  },
  {
    name: "Mobile App Development",
    group: "Build",
    description:
      "Mobile apps for Android and iOS, from idea to store listing.",
    url: "/contact",
  },
  {
    name: "E-commerce Development",
    group: "Build",
    description:
      "Online stores with catalogue, cart, checkout and payment integration.",
    url: "/web-software-development",
  },
  {
    name: "Custom Software Development",
    group: "Build",
    description:
      "Software built around a specific business process, not a generic template.",
    url: "/web-software-development",
  },
  {
    name: "Digital Marketing and SEO",
    group: "Grow",
    description:
      "Search visibility and campaigns that bring enquiries, not just traffic.",
    url: "/contact",
  },
  {
    name: "DevOps and Cloud",
    group: "Run",
    description:
      "Deployment, hosting and cloud setup that keeps a product running reliably.",
    url: "/contact",
  },
  {
    name: "API Development",
    group: "Run",
    description:
      "APIs and integrations that connect systems and products together.",
    url: "/contact",
  },
  {
    name: "Cybersecurity",
    group: "Run",
    description:
      "Practical security reviews and hardening for websites and applications.",
    url: "/contact",
  },
  {
    name: "Data Analytics",
    group: "Grow",
    description:
      "Dashboards and reporting that turn business data into decisions.",
    url: "/contact",
  },
  {
    name: "Machine Learning and AI",
    group: "Emerging",
    description:
      "AI features and automation, from chatbots to custom applications.",
    url: "/ai-solutions",
  },
  {
    name: "Blockchain Development",
    group: "Emerging",
    description:
      "Blockchain-based features and applications where they genuinely fit.",
    url: "/contact",
  },
  {
    name: "IT Support and Maintenance",
    group: "Run",
    description:
      "Ongoing support, updates and fixes after a product goes live.",
    url: "/contact",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "1",
    title: "Discuss requirements",
    description:
      "Tell us what you need — a website, an AI feature, or a full system — and what success looks like.",
  },
  {
    step: "2",
    title: "Plan and design",
    description:
      "We agree the scope, pages or features, technology and timeline before any building starts.",
  },
  {
    step: "3",
    title: "Build and test",
    description:
      "We build in the open, test on real devices, and fix issues before launch.",
  },
  {
    step: "4",
    title: "Launch and support",
    description:
      "We launch, check everything live, and stay available for support after go-live.",
  },
] as const;

export const INTERNSHIP_FAQS = [
  {
    question: "What is ByteUprise?",
    answer:
      "ByteUprise is a startup from Pune, India, working in web development, UI/UX design, software development and AI solutions. We also run internships and hands-on training to help students build practical, real-world skills.",
  },
  {
    question: "What is the duration of the internship?",
    answer:
      "The Free AI Full Stack Internship runs in four durations: 1 Month, 45 Days, 3 Months and 6 Months. Shorter durations cover foundations and a portfolio-ready website; longer durations add backend, AI features, testing, deployment and a capstone application.",
  },
  {
    question: "What is the criteria for selection?",
    answer:
      "A strong desire to learn and grow. We look for students and freshers who are curious, open to challenges, and committed to completing the work. Basic familiarity with HTML, CSS and JavaScript helps, but is not a barrier to applying.",
  },
  {
    question: "When does the internship start?",
    answer:
      "The next batch is proposed to start on Monday, 30 November 2026, with applications closing on Sunday, 29 November 2026 at 11:59 PM IST. These dates are proposed and will be confirmed before the announcement goes live.",
  },
  {
    question: "Is the internship offline or online?",
    answer:
      "All our internships are completely online, so you can participate from anywhere.",
  },
  {
    question: "Is there any fee for the internship?",
    answer:
      "No. The AI Full Stack Internship is completely free — no fee at any step, and no payment step in the application.",
  },
  {
    question: "Do interns get a certificate?",
    answer:
      "Yes, on successful completion and evaluation. Certificates are logged by certificate ID (CIN) in the ByteUprise Master Register. An offer letter is shared before the batch starts, and an experience letter after completion and evaluation.",
  },
  {
    question: "Is there a stipend or a job guarantee?",
    answer:
      "No. The internship does not promise a stipend, a job, or a placement. What it offers is structured tasks, feedback and evaluation, real project work, and a certificate on successful completion.",
  },
] as const;
