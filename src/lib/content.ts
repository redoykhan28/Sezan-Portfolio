import { site } from "@/lib/site";

export const heroServices = [
  "WordPress Builds",
  "React & Next.js",
  "Plugin Development",
  "Performance & SEO",
];

export const heroCard = {
  avatar: "/images/sezan-portrait.webp",
  hello: "Hey, I'm Sezan",
  role: "Web Developer",
};

export const clients = [
  { name: "Allbirds", logo: "/ref/logo-3.png" },
  { name: "Audi", logo: "/ref/logo-4.png" },
  { name: "Pexels", logo: "/ref/logo-5.png" },
  { name: "Airbnb", logo: "/ref/logo-1.png" },
  { name: "Adidas", logo: "/ref/logo-2.png" },
] as const;

export const heroStats = [
  { num: "3+", label: "Years building for the web" },
  { num: "75+", label: "Public repositories on GitHub" },
  { num: "01", label: "Plugin live on WordPress.org" },
  { num: "Lead", label: "Web team at Razib Marketing" },
];

export const featuredWork = [
  {
    slug: "rm-smart-redirects",
    index: "01",
    title: "RM Smart Redirects",
    year: "2026",
    meta: "WordPress plugin · SEO",
    image: "/ref/work-1.png",
    video: "/ref/work-1.mp4",
    captionLeft: "Razib Marketing",
    captionCenter: "Plugin · WordPress.org",
  },
  {
    slug: "metric-monitor",
    index: "02",
    title: "MetricMonitor",
    year: "2026",
    meta: "SaaS · Analytics tooling",
    image: "/ref/work-2.png",
    video: "/ref/work-2.mp4",
    captionLeft: "Cloudflare Workers · Turso",
    captionCenter: "Full-stack build",
  },
  {
    slug: "seopulse",
    index: "03",
    title: "SEOPulse",
    year: "2026",
    meta: "SaaS · SEO monitoring",
    image: "/ref/work-3.png",
    video: "/ref/work-3.mp4",
    captionLeft: "Next.js · Vercel",
    captionCenter: "Agency SEO monitor",
  },
];

export const workMarquee = {
  word: "SEOPulse",
  left: "Agency SEO monitoring",
  center: "Full-stack build",
  right: "2026",
};

export const showcaseSites = [
  {
    name: "Fidalgo",
    domain: "fidalgo-iota.vercel.app",
    image: "/sites/fidalgo.webp",
    width: 612,
    height: 2982,
    caption: "Luxury patisserie storefront",
  },
  {
    name: "Tastyc",
    domain: "tastyc-five.vercel.app",
    image: "/sites/tastyc.webp",
    width: 612,
    height: 2825,
    caption: "Fine dining restaurant experience",
  },
  {
    name: "SEOPulse AI",
    domain: "seopulse.vercel.app",
    image: "/sites/seopulse.webp",
    width: 612,
    height: 4080,
    caption: "AI-powered SEO content optimizer",
  },
];

export const serviceMedia: { type: "single" | "triple"; images: string[] }[] = [
  { type: "single", images: ["/services/wordpress.jpg"] },
  {
    type: "triple",
    images: [
      "/services/frontend-1.jpg",
      "/services/frontend-2.jpg",
      "/services/frontend-3.jpg",
    ],
  },
  { type: "single", images: ["/services/backend.jpg"] },
  { type: "single", images: ["/services/seo.jpg"] },
];

export const aboutCredits = [
  { role: "Strategy", name: "Sezan Ahmed" },
  { role: "WordPress", name: "Sezan Ahmed" },
  { role: "Frontend", name: "Sezan Ahmed" },
  { role: "Backend", name: "Sezan Ahmed" },
  { role: "SEO", name: "Sezan Ahmed" },
  { role: "Deploy", name: "Sezan Ahmed" },
  { role: "Coffee", name: "Still Sezan" },
];

export const rates = [
  {
    num: "01",
    title: "One-off Build",
    desc: "A single site, feature or plugin — scoped, built and shipped.",
    meta: "Fixed scope — 14 days support",
    priceLabel: "From",
    price: "Scoped",
  },
  {
    num: "02",
    title: "Monthly Care Plan",
    desc: "Your site stays fast, secure and up to date — without you chasing it.",
    meta: "Retainer — updates, backups, uptime",
    priceLabel: "From — monthly",
    price: "Retainer",
  },
  {
    num: "03",
    title: "Embedded / Team Lead",
    desc: "A senior pair of hands inside your team — leading delivery or owning the front end.",
    meta: "Contract — full or part-time",
    priceLabel: "Engagement",
    price: "Let's talk",
  },
];

export const reviews = [
  {
    quote:
      "Congratulations! Sezan Ahmed on your promotion — truly well deserved.",
    highlight: "Congratulations! Sezan Ahmed on your promotion",
    source: "Razib Marketing",
    role: "Promotion announcement — LinkedIn",
    image: "/ref/review-1.png",
    file: "razib.promotion.txt",
    timecode: "00:00:00",
  },
  {
    quote:
      "Consistently delivering outstanding results and setting a strong example.",
    highlight: "Consistently delivering outstanding results",
    source: "Razib Marketing",
    role: "Team recognition — Web team",
    image: "/ref/review-2.png",
    file: "razib.recognition.txt",
    timecode: "00:00:00",
  },
  {
    quote:
      "RM Smart Redirects is live on WordPress.org — built from scratch.",
    highlight: "RM Smart Redirects is live on WordPress.org",
    source: "WordPress.org",
    role: "Plugin release — Feb 14, 2026",
    image: "/ref/review-3.png",
    file: "rm-smart-redirects.zip",
    timecode: "00:02:14",
  },
];

export const bookingStats = [
  { num: "24H", label: "Reply time" },
  { num: "02", label: "Revision rounds" },
  { num: "98%", label: "On-time delivery" },
  { num: "3+", label: "Years shipping" },
];

export const projectOptions = [
  "WordPress build",
  "Plugin / custom feature",
  "React / Next.js app",
  "Care plan / maintenance",
  "Team lead / contract",
  "Something else",
];

export const navItems = [
  { num: "01", label: "Work", href: "/#work" },
  { num: "02", label: "Reels", href: "/#reels" },
  { num: "03", label: "Services", href: "/#services" },
  { num: "04", label: "About", href: "/#about" },
];

export const siteSocials = site.socials;
