import { ServiceCategory, FeatureItem, ProcessStep, PortfolioItem, TestimonialItem } from "./types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "marketing",
    name: "Digital Marketing",
    description: "Results-driven marketing campaigns engineered to scale your audience, visibility, and conversion rate.",
    services: [
      {
        id: "m1",
        title: "Social Media Marketing",
        description: "Engaging campaigns to grow your audience, increase engagement, and drive high-quality leads on all platforms.",
        iconName: "Share2"
      },
      {
        id: "m2",
        title: "Instagram & Facebook Management",
        description: "End-to-end community building, creative caption writing, interactive stories, and monthly analytical growth audits.",
        iconName: "MessageSquare"
      },
      {
        id: "m3",
        title: "Google Ads",
        description: "Highly targeted search, display, and shopping campaigns configured to maximize your Return on Ad Spend (ROAS).",
        iconName: "Search"
      },
      {
        id: "m4",
        title: "Meta Ads",
        description: "Hyper-targeted paid advertisements designed for high conversion, utilizing customized audience segments and retargeting.",
        iconName: "Target"
      },
      {
        id: "m5",
        title: "SEO (Search Engine Optimization)",
        description: "Comprehensive technical audits, on-page optimization, and authoritative backlink building to scale organic ranking.",
        iconName: "TrendingUp"
      },
      {
        id: "m6",
        title: "Content Marketing",
        description: "Valuable, optimized articles, blogs, and copy assets directed toward establishing your brand authority and educating visitors.",
        iconName: "FileText"
      },
      {
        id: "m7",
        title: "Lead Generation",
        description: "Optimized acquisition funnels, gated content strategies, and landing page optimization designed to capture qualified buyers.",
        iconName: "Users"
      }
    ]
  },
  {
    id: "creative",
    name: "Creative Services",
    description: "Stunning design, high-tempo videos, and premium branding that sets your brand apart in a crowded digital landscape.",
    services: [
      {
        id: "c1",
        title: "Logo Design",
        description: "Minimal, signature vector logos custom-curated to embody your core brand principles, mission, and distinct aesthetic.",
        iconName: "Cpu"
      },
      {
        id: "c2",
        title: "Branding",
        description: "Complete visual frameworks including curated typography scales, color palettes, tone-of-voice directives, and guidebooks.",
        iconName: "Sparkles"
      },
      {
        id: "c3",
        title: "Poster Design",
        description: "High-impact social graphics, event visuals, and digital billboard mockups crafted with attention-grabbing elements.",
        iconName: "Image"
      },
      {
        id: "c4",
        title: "Video Editing",
        description: "Professional, cinematic video assembly with crisp color grades, seamless audio mastering, and engaging pacing.",
        iconName: "Video"
      },
      {
        id: "c5",
        title: "Reels Creation",
        description: "High-retention vertical videos, custom captions, viral background music syncs, and native TikTok/Reels optimization.",
        iconName: "Tv"
      }
    ]
  },
  {
    id: "web",
    name: "Web Solutions",
    description: "Premium, responsive, custom-crafted website designs and robust e-commerce solutions that load instantly.",
    services: [
      {
        id: "w1",
        title: "Business Website Design",
        description: "Blazing-fast responsive websites custom-styled with Tailwind and React to showcase your services professionally.",
        iconName: "Laptop"
      },
      {
        id: "w2",
        title: "Landing Pages",
        description: "Conversion-optimized, laser-focused single-page experiences built to drive massive sign-ups or product purchases.",
        iconName: "Layers"
      },
      {
        id: "w3",
        title: "Website Maintenance",
        description: "Proactive security scans, daily backup integrations, speed optimizations, and priority feature implementation.",
        iconName: "ShieldCheck"
      },
      {
        id: "w4",
        title: "E-commerce Website",
        description: "Seamless product carts, checkout flows, secure payment gateways, and intuitive content management dashboards.",
        iconName: "ShoppingBag"
      }
    ]
  }
];

export const FEATURES: FeatureItem[] = [
  {
    id: "f1",
    title: "Creative & Strategic Approach",
    description: "We merge artistic design with cold analytical data to design campaigns that look gorgeous AND produce real revenue.",
    details: "Your brand is unique. We don't believe in generic templates; we develop customized architectures."
  },
  {
    id: "f2",
    title: "Customized Marketing Plans",
    description: "We configure completely personalized marketing strategies that map explicitly to your current budget and growth targets.",
    details: "By understanding your customer lifetime value (LTV) and acquisition loops, we scale systematically."
  },
  {
    id: "f3",
    title: "Focus on Business Growth",
    description: "We ignore vanity metrics like likes and views, directing 100% of our energy toward pipeline creation and verified sales conversion.",
    details: "We align all marketing strategies with your sales target so your business enjoys genuine, sustainable scale."
  },
  {
    id: "f4",
    title: "Transparent Communication",
    description: "Enjoy direct access to live Slack channels, collaborative Jira/Asana boards, and real-time custom reporting dashboards.",
    details: "Daily check-ins, straightforward weekly analytics audits, and zero confusing agency jargon."
  },
  {
    id: "f5",
    title: "Latest Digital Trends & Tools",
    description: "We deploy bleeding-edge martech systems, programmatic tools, and semantic analytics setups to stay ahead of market competitors.",
    details: "Leveraging custom landing-page optimizations and state-of-the-art attribution helps you dominate searches."
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "Understand Your Business",
    description: "We conduct deep user persona research, competitive landscape auditing, and brand voice definition to map out your specific acquisition landscape.",
    tagline: "01. DISCOVERY"
  },
  {
    stepNumber: 2,
    title: "Create Strategy",
    description: "We craft a complete 3-month omni-channel roadmap, defining target audiences, design guidelines, exact budgets, and key performance indicators.",
    tagline: "02. BLUEPRINT"
  },
  {
    stepNumber: 3,
    title: "Execute Campaigns",
    description: "Our world-class copywriters, media buyers, and developers build assets, configure smart UTM trackers, and launch target ad structures.",
    tagline: "03. ACTION"
  },
  {
    stepNumber: 4,
    title: "Analyze Results & Improve",
    description: "We continually test conversion points, inspect click-behavior heatmaps, and re-budget into the absolute highest converting sources.",
    tagline: "04. SCALE"
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "p1",
    title: "SaaS Platform Ad Campaign",
    category: "marketing",
    categoryLabel: "Advertisement Campaign",
    imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop",
    description: "Achieved a 4.2x ROAS and a 160% increase in product sign-ups within 45 days of customized campaign setup."
  },
  {
    id: "p2",
    title: "Pulse-Tech Rebranding Suite",
    category: "branding",
    categoryLabel: "Identity & Branding",
    imageSrc: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop",
    description: "A complete graphic visual architecture and guidelines, resulting in massive social shareability among technical personnel."
  },
  {
    id: "p3",
    title: "Aura Skincare Shop",
    category: "web",
    categoryLabel: "E-Commerce Website",
    imageSrc: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800&auto=format&fit=crop",
    description: "Designed a premium, mobile-first shop utilizing headless tech. Average order value rose by 32% post-launch."
  },
  {
    id: "p4",
    title: "Fintech Marketing Pipeline",
    category: "marketing",
    categoryLabel: "SEO & Lead Gen",
    imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    description: "Engineered a lead acquisition structure and optimized blog pages, driving over 15,000 monthly organic page visits."
  },
  {
    id: "p5",
    title: "Apex Apparel Brand Assets",
    category: "branding",
    categoryLabel: "Creative Service Assets",
    imageSrc: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=800&auto=format&fit=crop",
    description: "Crafted stunning Reels designs and video styles that generated over 2.4 million cumulative visual hooks."
  },
  {
    id: "p6",
    title: "Novus Global Website",
    category: "web",
    categoryLabel: "Business Website",
    imageSrc: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=800&auto=format&fit=crop",
    description: "Constructed high-speed corporate landing portals. Lighthouse scores achieved 98/100 across mobile screens."
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Charlotte Vance",
    role: "Marketing Director",
    company: "ZetaStream Technologies",
    text: "Bilfinity helped us improve our online presence and reach more customers. Their focus on conversion rates rather than basic likes completely shifted how our business approaches sales pipelines.",
    rating: 5,
    avatarSeed: "avatar1"
  },
  {
    id: "t2",
    name: "Marcus Sterling",
    role: "Founder & CEO",
    company: "Elysian Luxe",
    text: "They are absolute visual experts. The branding and Reel content created by Bilfinity generated massive organic traction. Our web visitor conversion skyrocketed by 45%!",
    rating: 5,
    avatarSeed: "avatar2"
  },
  {
    id: "t3",
    name: "Amara Okoye",
    role: "Chief Operating Officer",
    company: "Apex Care Healthcare",
    text: "Finding a marketing agency that combines custom web development with precise search engine optimization is rare. The communications and live feedback were exceptionally transparent.",
    rating: 5,
    avatarSeed: "avatar3"
  }
];
