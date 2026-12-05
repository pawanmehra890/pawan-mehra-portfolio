export const profile = {
  name: 'PAWAN MEHRA',
  firstName: 'Pawan',
  lastName: 'Mehra',
  headline: 'FULL STACK ENGINEER | REACT.JS | NEXT.JS | NODE.JS | TYPESCRIPT',
  roleTag: 'Full Stack Engineer',
  location: 'Noida, India',
  email: 'mehrapawan070@gmail.com',
  phone: '+91 73032 62582',
  linkedin: 'https://linkedin.com/in/pawanmehra',
  github: 'https://github.com/pawanmehra890',
  hackerrank: 'https://hackerrank.com/profile/mehrapawan070',
  summary:
    'Full Stack Engineer with 4+ years of frontend experience (React.js, Next.js, TypeScript) and 1.5 years of backend engineering experience (Node.js, Express.js, MongoDB, PostgreSQL). Currently building enterprise order management solutions on IBM Sterling OMS for international clients. Proven expertise in RESTful API design & integration, reusable component libraries, state management (Redux Toolkit, Zustand, React Query), and performance optimization. Pursuing BCA (Expected 2026).',
  heroRoles: [
    'Full Stack Engineer',
    'React.js & Next.js Architect',
    'Node.js, Express & MongoDB',
    'Gen AI, RAG & LangChain',
    'IBM Sterling OMS Specialist'
  ],
  quickMetrics: [
    { label: 'Total Experience', value: '4+ Years', detail: 'Full Stack Web Apps' },
    { label: 'Backend Exp', value: '1.5 Years', detail: 'Node / Express / MongoDB' },
    { label: 'Frontend Stack', value: 'React / Next', detail: 'TypeScript + RTK / Zustand' },
    { label: 'Current Focus', value: 'Sterling OMS', detail: 'Buildnetic (Singapore)' }
  ]
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    accent: 'from-cyan-400 to-sky-500',
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3']
  },
  {
    id: 'frameworks',
    title: 'Frameworks & State',
    accent: 'from-indigo-400 to-violet-500',
    items: ['React.js', 'Next.js', 'Redux Toolkit', 'Zustand', 'React Query']
  },
  {
    id: 'architecture',
    title: 'Architecture',
    accent: 'from-emerald-400 to-teal-500',
    items: ['System Design', 'RBAC', 'Component-Driven Architecture']
  },
  {
    id: 'performance',
    title: 'Performance & Accessibility',
    accent: 'from-amber-400 to-orange-500',
    items: [
      'Code Splitting',
      'Lazy Loading',
      'Memoization',
      'Web Accessibility (a11y)',
      'Responsive Design',
      'Cross-Browser Compatibility'
    ]
  },
  {
    id: 'integration',
    title: 'Integration',
    accent: 'from-pink-400 to-rose-500',
    items: ['REST APIs', 'API Integration', 'IBM Sterling OMS Integration']
  },
  {
    id: 'tools',
    title: 'Tools & Workflow',
    accent: 'from-blue-400 to-cyan-500',
    items: ['Git', 'Docker', 'Vercel', 'Agile/Scrum', 'Code Review']
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    accent: 'from-emerald-400 via-cyan-400 to-indigo-500',
    featured: true,
    items: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'FastAPI', 'RESTful APIs']
  },
  {
    id: 'ai',
    title: 'Gen AI & LLM Engineering',
    accent: 'from-violet-400 via-fuchsia-400 to-cyan-400',
    featured: true,
    items: ['Gen AI', 'RAG', 'LLMs', 'Vector DB', 'LangChain', 'FastAPI', 'Google Gemini API']
  }
];

export const experiences = [
  {
    id: 'buildnetic',
    role: 'Full Stack Software Engineer',
    company: 'Buildnetic',
    location: 'Remote, Singapore',
    period: 'Jan 2026 – Present',
    current: true,
    tech: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Redux Toolkit', 'Zustand', 'React Query', 'IBM Sterling OMS'],
    bullets: [
      'Developing enterprise-grade Order Management System (OMS) solutions on IBM Sterling OMS for international clients.',
      'Building scalable, reusable frontend modules with React.js, Next.js, TypeScript, Redux Toolkit, Zustand, and React Query.',
      'Integrating OMS APIs for order creation, inventory visibility, fulfillment, shipment tracking, returns, and customer workflows.',
      'Designing reusable component libraries and shared UI patterns to improve consistency and reduce development effort.',
      'Optimizing application performance through code splitting, lazy loading, memoization, and efficient state management.',
      'Collaborating with backend engineers, QA, and product teams in an Agile environment to deliver production-ready features.',
      'Conducting code reviews and enforcing engineering best practices for maintainability, scalability, and accessibility.'
    ]
  },
  {
    id: 'logarithm',
    role: 'Full Stack & Backend Engineer (1.5 Yrs Backend)',
    company: 'Logarithm',
    location: 'Gurugram',
    period: '2024 – 2025',
    current: false,
    tech: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Zustand', 'REST APIs'],
    bullets: [
      'Delivered 1.5 years of backend engineering alongside full-stack development using Node.js, Express.js, MongoDB, React.js, and Next.js.',
      'Designed and built RESTful APIs, MongoDB schemas/aggregations, middleware validation, and role-based access control (RBAC) services.',
      'Developed eZattain, a shelter-management platform for community organizations, with modules for bed allocation, client management, resource tracking, and administrative workflows.',
      'Built the DMRC HRMS employee portal for Delhi Metro Rail Corporation: attendance tracking, leave management, employee profiles, dashboards, and workflow-based approvals.',
      'Built the Mystery Rooms booking platform in React.js and TypeScript, owning end-to-end API integration for reservations, slot availability, and payment-related user journeys.',
      'Integrated AI-powered features such as heartbeat detection and facial expression analysis.',
      'Improved performance through reusable component architecture, API optimization, lazy loading, and efficient state management with Redux Toolkit and Zustand.'
    ]
  },
  {
    id: 'upsell',
    role: 'Full Stack / Frontend Developer',
    company: 'Upsell Ecommerce',
    location: 'Noida',
    period: '2022 – 2024',
    current: false,
    tech: ['React.js', 'JavaScript (ES6+)', 'REST APIs', 'Responsive UI', 'a11y'],
    bullets: [
      'Developed and optimized e-commerce storefront features: product listing, cart, checkout, and order-tracking flows.',
      'Implemented responsive, mobile-first UI components to improve conversion and user experience.',
      'Integrated REST APIs for product catalog, pricing, and inventory data in real time.',
      'Built cross-browser, accessible interfaces in React.js and modern JavaScript (ES6+), translating UI/UX designs into pixel-accurate components.',
      'Contributed to code reviews and iterative performance improvements.'
    ]
  }
];

export const projects = [
  {
    id: 'tradevia',
    title: 'TradeVia — India–UK B2B Trade Platform',
    subtitle: 'Cross-Border Supplier Discovery, Structured RFQs & Readiness Index',
    category: 'enterprise',
    hasLiveScreenshot: true,
    badge: 'Live Vercel • 5 Screens',
    liveUrl: 'https://tradeviafrontend.vercel.app/',
    screenshot: '/screenshots/tradevia-1.png',
    gallery: [
      { label: 'Hero & Network Corridor', src: '/screenshots/tradevia-1.png' },
      { label: 'Buyer & Supplier Journeys', src: '/screenshots/tradevia-2.png' },
      { label: '11-Stage Export Path', src: '/screenshots/tradevia-3.png' },
      { label: 'Knowledge Hub', src: '/screenshots/tradevia-4.png' },
      { label: 'How It Works Flow', src: '/screenshots/tradevia-5.png' }
    ],
    tech: ['Next.js', 'React.js', 'TypeScript', 'Responsive UI', 'Vercel'],
    summary:
      'B2B cross-border trade platform connecting KYB-verified Indian suppliers with UK buyers via structured RFQs, an Export Readiness Index (TRI), and an 11-stage export workflow.',
    highlights: [
      'Built the bilateral Live Network Corridor hero showcasing India–UK trade match scores, verified suppliers (240+), active buyers (45+), and 28 key sectors.',
      'Architected dual onboarding journeys (UK Buyers & Indian Suppliers), an 11-stage export execution roadmap (Foundation → Connection → Execution), and the Trade Intelligence Knowledge Hub.',
      'Delivered multi-route navigation (/how-it-works, /suppliers, /buyers, /journey, /guides) with crisp editorial typography and responsive layouts.'
    ],
    stats: [
      { label: 'Corridor', value: 'India ↔ UK' },
      { label: 'Workflow', value: '11 Stages' }
    ]
  },
  {
    id: 'bringoo',
    title: 'Bringoo — Direct Sponsorship Platform',
    subtitle: 'Creator-Brand Collaboration Marketplace',
    category: 'live',
    badge: 'Live Netlify Build',
    liveUrl: 'https://sparkling-hotteok-bc29dd.netlify.app/',
    screenshot: '/screenshots/netlify-1.png',
    tech: ['React.js', 'Modern CSS', 'Responsive UI', 'Netlify'],
    summary:
      'Seamless matching platform connecting vetted content creators directly with premium e-commerce brands with dual influencer/brand onboarding funnels.',
    highlights: [
      'Built high-converting dark SaaS hero with role-switcher (For Influencers / For Brands) and transparent partnership metrics.',
      'Designed responsive campaign KPI strip (100+ Active Creators, 10+ Verified Brands, $10K+ Paid Out, 6.82% Avg Engagement).',
      'Implemented crisp typography, gradient accents, and frictionless CTA journeys.'
    ],
    stats: [
      { label: 'Creators', value: '100+' },
      { label: 'Avg Engagement', value: '6.82%' }
    ]
  },
  {
    id: 'mystery-rooms',
    title: 'Mystery Rooms Booking Platform',
    subtitle: 'Live Escape-Room Reservation & Payment System',
    category: 'enterprise',
    hasLiveScreenshot: true,
    badge: 'Production Live',
    liveUrl: 'https://newbooking.mysteryrooms.in/',
    secondaryUrl: 'https://booknow.mysteryrooms.in/',
    screenshot: '/screenshots/mysteryrooms.png',
    gallery: [
      { label: 'newbooking.mysteryrooms.in', src: '/screenshots/mysteryrooms.png' },
      { label: 'booknow.mysteryrooms.in', src: '/screenshots/mysteryrooms-booknow.png' }
    ],
    tech: ['React.js', 'TypeScript', 'REST APIs', 'Responsive UI'],
    summary:
      'Booking web app for live escape-room experiences built at Logarithm with React.js and TypeScript; shipped as both the original platform and a rebuilt booking system.',
    highlights: [
      'Owned end-to-end REST API integration: slot availability, reservation creation, booking confirmation, and payment-related flows.',
      'Built a responsive, mobile-first booking UI across 12+ Indian cities with typed API layers and real-time slot updates to avoid double bookings.',
      'Designed the 4-step booking journey (select room, choose slot, enter details, confirm & pay) to keep mobile drop-off low.'
    ],
    stats: [
      { label: 'Locations', value: '12+ Cities' },
      { label: 'Booking Flow', value: 'Real-Time' }
    ]
  },
  {
    id: 'ai-virtual-wardrobe',
    title: 'AI Virtual Wardrobe',
    subtitle: 'Interactive AI Styling & Try-On Interface',
    category: 'live',
    badge: 'Live Netlify Build',
    liveUrl: 'https://gentle-lebkuchen-033e5c.netlify.app/',
    screenshot: '/screenshots/netlify-4.png',
    tech: ['React.js', 'Interactive UI', 'Dark Theme', 'Netlify'],
    summary:
      'Sleek dark-mode AI Virtual Wardrobe application featuring streamlined persona/gender onboarding and interactive outfit selection flows.',
    highlights: [
      'Designed minimalist, distraction-free dark interface tailored for AI virtual styling workflows.',
      'Built responsive interactive selection cards with accessible keyboard/focus states and smooth transitions.'
    ],
    stats: [
      { label: 'Experience', value: 'AI Styling' },
      { label: 'Deployment', value: 'Netlify' }
    ]
  },
  {
    id: 'kingfisher-portal',
    title: 'Kingfisher Campaign Registration',
    subtitle: 'High-Volume Event & Outlet Onboarding Portal',
    category: 'live',
    badge: 'Live Netlify Build',
    liveUrl: 'https://chimerical-longma-852870.netlify.app/',
    screenshot: '/screenshots/netlify-2.png',
    tech: ['React.js', 'Form Validation', 'Responsive UI', 'Netlify'],
    summary:
      'Mobile-first branded promotional registration experience featuring structured input validation, outlet code mapping, DOB age-gating, and user consent compliance.',
    highlights: [
      'Built pixel-accurate branded UI with custom iconography, DOB/outlet fields, and 21+ compliance verification.',
      'Optimized mobile touch ergonomics and instant field validation for rapid event check-ins.'
    ],
    stats: [
      { label: 'Compliance', value: '21+ Gated' },
      { label: 'Layout', value: 'Mobile-First' }
    ]
  },
  {
    id: 'multi-step-onboarding',
    title: '5-Step Interactive Onboarding Wizard',
    subtitle: 'Progressive Multi-Step User Registration Flow',
    category: 'live',
    badge: 'Live Netlify Build',
    liveUrl: 'https://gorgeous-souffle-c0dda3.netlify.app/',
    screenshot: '/screenshots/netlify-3.png',
    tech: ['React.js', 'Multi-Step State', 'Form UX', 'Netlify'],
    summary:
      'Clean 5-step guided registration wizard engineered to maximize completion rates with segmented progress tracking and intuitive step transitions.',
    highlights: [
      'Architected clean multi-step form state management with persistent step indicators (Step 1 of 5).',
      'Crafted warm editorial palette and high-contrast interactive controls for effortless user onboarding.'
    ],
    stats: [
      { label: 'Steps', value: '5-Stage Flow' },
      { label: 'UX Focus', value: 'Zero Friction' }
    ]
  },
  {
    id: 'bharat-skill-exchange',
    title: 'Bharat Skill Exchange',
    subtitle: "India's Trust-Secured Talent Exchange Platform",
    category: 'enterprise',
    badge: 'Bilingual Platform',
    liveUrl: 'https://bharatskillexchange.com',
    tech: ['Next.js', 'React.js', 'Responsive UI', 'English / Hindi'],
    blueprintType: 'bharat',
    summary:
      'Frontend for India’s trust-secured talent exchange platform connecting learners, verified training institutions, and sponsors with milestone-based funding.',
    highlights: [
      'Built role-based sign-up journeys for learners, trainers, and sponsors with a responsive, mobile-first UI.',
      'Developed key sections: the "How it Works" flow, popular courses carousel, AI resume builder with verified skill badges, and psychometric assessment pages.',
      'Added an English/Hindi language toggle to make the platform accessible to learners across India.'
    ],
    stats: [
      { label: 'Languages', value: 'EN / हिंदी' },
      { label: 'Roles', value: '3 Portals' }
    ]
  },
  {
    id: 'dmrc-hrms',
    title: 'DMRC HRMS Employee Portal',
    subtitle: 'Delhi Metro Rail Corporation Internal System',
    category: 'enterprise',
    badge: 'Enterprise RBAC',
    isInternal: true,
    tech: ['React.js', 'Redux Toolkit', 'REST APIs', 'RBAC'],
    blueprintType: 'dmrc',
    summary:
      'Enterprise HRMS employee portal built for Delhi Metro Rail Corporation at Logarithm featuring attendance, leave management, and multi-tier approval workflows.',
    highlights: [
      'Developed modules for attendance tracking, leave management, employee profiles, and dashboards with reusable tables, forms, and filters.',
      'Implemented workflow-based approvals (apply, review, approve or reject) with status tracking and role-based access control (RBAC).',
      'Managed shared application state with Redux Toolkit and integrated REST APIs behind every module.'
    ],
    stats: [
      { label: 'Security', value: 'Role-Based' },
      { label: 'Workflows', value: 'Multi-Tier' }
    ]
  },
  {
    id: 'ezattain',
    title: 'eZattain Community Platform',
    subtitle: 'Shelter & Resource Management System',
    category: 'enterprise',
    badge: 'Community SaaS',
    liveUrl: 'https://ezattain.com',
    tech: ['React.js', 'Redux Toolkit', 'REST APIs'],
    blueprintType: 'ezattain',
    summary:
      'Shelter-management platform for community organizations built at Logarithm, powering bed allocation, client management, and resource tracking.',
    highlights: [
      'Developed modules for bed allocation, client management, resource tracking, and administrative workflows.',
      'Managed complex form and list state with Redux Toolkit and integrated REST APIs across modules.'
    ],
    stats: [
      { label: 'Core', value: 'Bed Allocation' },
      { label: 'State', value: 'Redux Toolkit' }
    ]
  },
  {
    id: 'milan-ai',
    title: 'Milan – AI Video & Matchmaking',
    subtitle: 'Real-Time 1-on-1 Video Calling & Hinglish AI Companion',
    category: 'ai',
    badge: 'Personal AI Project',
    tech: ['Node.js', 'Google Gemini API', 'PostgreSQL', 'Vercel'],
    blueprintType: 'milan',
    summary:
      'Real-time video chat web app connecting users instantly for 1-on-1 conversations, backed by an AI companion ("Riya") powered by Gemini that chats naturally in Hinglish.',
    highlights: [
      'Built real-time 1-on-1 video chat matchmaking in a mobile-friendly web experience deployed on Vercel.',
      'Integrated Google Gemini API for AI companion "Riya" with natural Hinglish fallback conversations.',
      'Added privacy-first controls including a quick-hide mode and zero storage of chat sessions.'
    ],
    stats: [
      { label: 'AI Mode', value: 'Hinglish Chat' },
      { label: 'Privacy', value: 'Zero-Log' }
    ]
  },
  {
    id: 'ai-ecommerce-agent',
    title: 'AI E-Commerce Analytics Agent',
    subtitle: 'Natural Language SQL Insights & WhatsApp Automation',
    category: 'ai',
    badge: 'Personal AI Agent',
    tech: ['LLM Agent', 'PostgreSQL', 'WhatsApp Notifications'],
    blueprintType: 'analytics',
    summary:
      'AI agent allowing business teams to ask sales and order questions in plain English or Hinglish, safely generating SQL insights and automating WhatsApp delivery alerts.',
    highlights: [
      'Converts plain English or Hinglish business questions into safe, validated PostgreSQL queries with security guardrails.',
      'Eliminates analyst bottlenecks with instant structured reports for orders and revenue.',
      'Triggers real-world actions by sending automated WhatsApp notifications and delivery updates to customers.'
    ],
    stats: [
      { label: 'Query Guard', value: 'Safe SQL' },
      { label: 'Actions', value: 'WhatsApp API' }
    ]
  }
];

export const education = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Indira Gandhi National Open University (IGNOU)',
    timeline: 'Expected graduation: 2026',
    status: 'Pursuing'
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Rajkiya Sarvodaya Bal Vidyalaya, Delhi',
    timeline: 'Senior Secondary',
    status: 'Completed'
  }
];

export const certifications = [
  {
    title: 'Frontend Engineer Certification',
    issuer: 'HackerRank',
    url: 'https://hackerrank.com/profile/mehrapawan070',
    description: 'Verified problem solving and frontend engineering assessment credential.'
  }
];
