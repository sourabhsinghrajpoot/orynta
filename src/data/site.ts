import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Code2,
  DatabaseZap,
  Globe2,
  HeartPulse,
  Home,
  LineChart,
  LucideIcon,
  MessageCircle,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
};

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  stack: string[];
  icon: LucideIcon;
};

export const navItems = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { value: "42%", label: "avg. lead lift" },
  { value: "21d", label: "MVP launch window" },
  { value: "99.9%", label: "deploy uptime target" },
];

export const trustedBrands = [
  "NovaTable",
  "EstateIQ",
  "MediFlow",
  "PulseGym",
  "CartPilot",
  "SaaSGrid",
];

export const services: Service[] = [
  {
    icon: BrainCircuit,
    title: "AI Website Systems",
    description:
      "Conversion-focused websites with AI chat, smart lead capture, personalization, and analytics wired from day one.",
    points: ["AI assistants", "SEO architecture", "Vercel deployment"],
  },
  {
    icon: Code2,
    title: "SaaS Product Builds",
    description:
      "Polished dashboards, subscription flows, data views, and secure app foundations for product teams moving fast.",
    points: ["App Router", "Auth-ready UX", "Scalable UI systems"],
  },
  {
    icon: Workflow,
    title: "Automation Engines",
    description:
      "Automated workflows that connect sales, support, email, CRMs, documents, and internal operations.",
    points: ["CRM pipelines", "AI triage", "Reporting loops"],
  },
  {
    icon: DatabaseZap,
    title: "Growth Infrastructure",
    description:
      "Performance, tracking, content systems, and data plumbing built to turn campaign traffic into revenue.",
    points: ["Analytics", "A/B-ready pages", "Lead scoring"],
  },
];

export const projects: Project[] = [
  {
    title: "Aurora Table",
    category: "Restaurant",
    description:
      "A cinematic restaurant site with AI reservation prompts, menu storytelling, and private dining funnels.",
    image: "/projects/restaurant.svg",
    stack: ["Next.js", "AI Chat", "Stripe"],
    icon: Sparkles,
  },
  {
    title: "EstateSignal",
    category: "Real Estate",
    description:
      "Listing experience with neighborhood intelligence, valuation capture, and automated buyer follow-up.",
    image: "/projects/real-estate.svg",
    stack: ["RAG Search", "Maps", "CRM"],
    icon: Home,
  },
  {
    title: "MediPilot",
    category: "Healthcare",
    description:
      "Accessible clinic portal with service routing, patient education, and appointment request automation.",
    image: "/projects/healthcare.svg",
    stack: ["HIPAA UX", "Forms", "Analytics"],
    icon: HeartPulse,
  },
  {
    title: "SaaSGrid OS",
    category: "SaaS Dashboard",
    description:
      "Premium analytics dashboard with onboarding flows, usage insights, and revenue intelligence modules.",
    image: "/projects/saas.svg",
    stack: ["Charts", "Auth", "Billing"],
    icon: LineChart,
  },
  {
    title: "PulseForge",
    category: "Gym",
    description:
      "Membership site with trainer booking, transformation stories, and automated trial-pass conversion.",
    image: "/projects/gym.svg",
    stack: ["Bookings", "CMS", "Email"],
    icon: Zap,
  },
  {
    title: "CartPilot AI",
    category: "E-commerce",
    description:
      "AI-assisted storefront with product discovery, abandoned cart workflows, and landing page experiments.",
    image: "/projects/ecommerce.svg",
    stack: ["Commerce", "AI Search", "Automation"],
    icon: ShoppingBag,
  },
];

export const processSteps = [
  {
    title: "Signal Mapping",
    description:
      "We clarify your offer, customer journey, data sources, and the moments where AI can remove friction.",
  },
  {
    title: "Experience Design",
    description:
      "Wireframes, visual language, motion direction, and content are shaped into a premium conversion path.",
  },
  {
    title: "Build Sprint",
    description:
      "We develop reusable components, 3D/animation layers, integrations, automations, and performance budgets.",
  },
  {
    title: "Launch & Optimize",
    description:
      "Your site ships to Vercel with SEO, analytics, accessibility checks, and a roadmap for iteration.",
  },
];

export const whyChoose = [
  {
    icon: Rocket,
    title: "Premium speed",
    description:
      "Senior execution, clean systems, and launch plans designed for founders who cannot wait months.",
  },
  {
    icon: Bot,
    title: "AI-native thinking",
    description:
      "We do not bolt AI on later. We design the user journey, data flow, and automations around it.",
  },
  {
    icon: ShieldCheck,
    title: "Production discipline",
    description:
      "Type-safe builds, accessible interfaces, performance targets, and deployment-ready handoff.",
  },
  {
    icon: Globe2,
    title: "Conversion craft",
    description:
      "Every visual detail earns its place by improving trust, clarity, action, or memorability.",
  },
];

export const testimonials = [
  {
    quote:
      "Orynta turned our vague AI idea into a polished sales engine. The new site feels expensive and books calls every week.",
    author: "Maya Shah",
    role: "Founder, NovaTable",
  },
  {
    quote:
      "The dashboard shipped faster than our internal estimate and the UX finally makes our data feel useful to customers.",
    author: "Daniel Cruz",
    role: "CEO, SaaSGrid",
  },
  {
    quote:
      "They understood automation and brand at the same time. That combination is rare, and it changed our operations.",
    author: "Ari Morgan",
    role: "Operations Lead, EstateSignal",
  },
];

export const pricing = [
  {
    name: "Launch",
    price: "$2.5k+",
    description: "For sharp brands that need a premium AI-ready web presence.",
    features: ["5-7 core pages", "AI lead form", "SEO setup", "Vercel deployment"],
  },
  {
    name: "Scale",
    price: "$6k+",
    description: "For companies building conversion systems and automation flows.",
    features: ["Custom design system", "AI chat workflow", "CRM automation", "Analytics dashboard"],
    featured: true,
  },
  {
    name: "Product",
    price: "$12k+",
    description: "For SaaS MVPs, portals, and serious product experiences.",
    features: ["App architecture", "Dashboard UI", "Billing-ready flows", "Launch roadmap"],
  },
];

export const faqs = [
  {
    question: "How fast can Orynta launch a website?",
    answer:
      "Most focused marketing sites launch in two to four weeks. SaaS products and automation-heavy builds depend on scope, integrations, and content readiness.",
  },
  {
    question: "Can you connect AI to my business tools?",
    answer:
      "Yes. We can connect AI flows with CRMs, calendars, forms, email systems, spreadsheets, support tools, and custom APIs.",
  },
  {
    question: "Is the site ready for Vercel?",
    answer:
      "Yes. The build uses Next.js App Router, TypeScript, optimized assets, metadata, and production-friendly component boundaries.",
  },
  {
    question: "Do I own the source code?",
    answer:
      "Yes. Every project is delivered with source code, deployment notes, and a clear structure your team can extend.",
  },
];

export const socialLinks = [
  { label: "WhatsApp", href: "https://wa.me/917982837095", icon: MessageCircle },
  { label: "Email", href: "mailto:contact.orynta@gmail.com", icon: ArrowUpRight },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/orynta", icon: Globe2 },
];

export const included = Check;
