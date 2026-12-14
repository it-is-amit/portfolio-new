export const profile = {
  name: "Amit Verma",
  title: "Senior Frontend Developer",
  phone: "+91 78916 72932",
  avatar: "https://media.licdn.com/dms/image/v2/D5603AQHkQ_1csElxbg/profile-displayphoto-scale_100_100/B56aFFzbtlHQAY-/0/1792172476100?e=1797465600&v=beta&t=C5d5htGyfkwEwt5YV-64c52O5EnrobHTMaHkQsccf50",
  location: "Kota, India",
  email: "amverma1204t@gmail.com",
  experienceYears: 5,
  userScale: "5K–50K+",
  techSummary: "React / Next.js / TypeScript",
  seo: {
    title: "Amit Verma | Senior Frontend Developer",
    description:
      "Senior frontend developer with 5 years of experience building dashboards, platforms, and websites for products used by 5K to 50K+ people.",
    imageAlt: "Amit Verma, Senior Frontend Developer (React, Next.js, TypeScript)",
  },
  links: {
    instagram: "https://www.instagram.com/it_is_amit",
    linkedin: "https://www.linkedin.com/in/amit-verma-2a46971b4/",
    github: "https://github.com/it-is-amit",
    phone: "tel:+917891672932",
    resume: "https://ik.imagekit.io/g947cuvcp/Amit_Verma_Frontend_Developer.pdf",
  },
  hero: {
    headline: ["Design-minded", "Frontend Developer"],
    roleLabel: "Senior Frontend Developer",
    portfolioLabel: "PORTFOLIO 2026",
    /** Value line under the headline: built only from facts above (stack, 5K to 50K+ users). */
    tagline: "I design and build fast React and Next.js products used by 5K to 50K+ people.",
    /** Same availability the Contact section states ("Open to Senior Frontend roles"). */
    availability: "Open to new roles",
  },
  /** Shown as live local time next to the contact details. */
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  copyright: "© 2026 Amit Verma",
} as const;

export const copy = {
  skipToContent: "Skip to main content",
  journeyIntro: "I started in UI/UX design, which shapes how I build interfaces today.",
  journey: "Journey",
  backToTop: "Back to top",
  preloaderLabel: "Senior Frontend Developer · UI/UX Designer",
  /** Capabilities heading, in two parts: the second renders in the accent colour. */
  servicesTitleLead: "Designing Experiences.",
  servicesTitleAccent: "Engineering Products.",
  /** One line: kept short enough to never wrap (see .cap-head__subtitle). */
  servicesSubtitle: "From UX design to production-ready React and Next.js.",
  journeyCaption: "From designer to frontend developer",
  journeyTitle: "Journey",
  journeyEducation: "Education",
  recognition: "Recognition",
  stackEyebrow: "02 / Tools & Tech",
  stackTitle: "Tools & Tech",
  downloadResume: "Download Resume",
  copyEmail: "Copy email",
  copied: "Copied",
} as const;

export const navigation = [
  { id: "hero", label: "Home", index: "00" },
  { id: "what-i-do", label: "What I Do", index: "01" },
  { id: "skills", label: "Tools & Tech", index: "02" },
  { id: "journey", label: "Journey", index: "03" },
  { id: "work", label: "Case Studies", index: "04" },
  // Selected Work is switched off for now (see components/HomeExperience.tsx).
  // { id: "gallery", label: "Gallery", index: "05" },
  { id: "contact", label: "Contact", index: "05" },
] as const;

/**
 * Case study cards on the home page (CaseStudiesSection), in carousel order.
 * Chabi, Company websites and OCEMS are real; the rest are placeholders (`href: null`) until their case studies are written.
 * `role` and `work` (what I did) show on the card and beside the carousel.
 * `art` picks the card's illustration: "chabi" and "websites" use real screens; "ocems" (confidential) and the placeholders are drawn in CSS.
 */
export const caseStudies = [
  {
    id: "chabi",
    title: "Chabi",
    category: "Fintech mobile app",
    role: "UI/UX Designer",
    work: ["Research", "Wireframes", "UI design", "Prototype"],
    href: "/work/chabi",
    art: "chabi",
  },
  {
    id: "company-websites",
    title: "Company websites",
    category: "Website revamp",
    role: "Designer + Developer",
    work: ["Figma design", "Next.js build", "Performance", "SEO"],
    href: "/work/websites",
    art: "websites",
  },
  {
    id: "ocems",
    title: "OCEMS",
    category: "Monitoring web app",
    role: "Frontend Developer",
    work: ["React + Redux", "Role-based auth", "Real-time data", "Performance"],
    href: "/work/ocems",
    art: "ocems",
  },
  { id: "admin-dashboard", title: "Admin dashboard", category: "Web app", role: null, work: [], href: null, art: "dashboard" },
  { id: "case-study-5", title: "Case study 05", category: "Design system", role: null, work: [], href: null, art: "system" },
] as const;

export type CaseStudyCard = (typeof caseStudies)[number];

/** The four stages of the Capabilities scroll journey (sample concept product: the "Pulse" analytics dashboard). */
export const capabilityStages = [
  {
    id: "wireframe",
    tool: "Figma · Pulse / Wireframe",
  },
  {
    id: "visual-design",
    tool: "Figma · Pulse / UI",
  },
  {
    id: "frontend-build",
    tool: "localhost:3000/dashboard",
  },
  {
    id: "launch",
    tool: "pulse.app/overview",
  },
] as const;

export type CapabilityStage = 1 | 2 | 3 | 4;

export const journey = [
  {
    id: "kriscent-frontend",
    year: "2024",
    period: "Jul 2024 - Present",
    role: "Frontend Developer",
    company: "Kriscent Techno Hub, Kota",
    description:
      "Fleet, social, commerce, AI-astrology and company-site work; led frontend on key projects in a 6–8-person team.",
  },
  {
    id: "vysion-frontend",
    year: "2022",
    period: "May 2022 - May 2024",
    role: "Frontend Developer",
    company: "Vysion Technology",
    description:
      "OCEMS, Vidhya Bharti School’s site and admin, AttachClub admin, plus company and client websites.",
  },
  {
    id: "vysion-designer",
    year: "2021",
    period: "Jun 2021 - Apr 2022",
    role: "UI/UX Designer",
    company: "Vysion Technology",
    description:
      "UI/UX for Gurucamp (EdTech), Dhruvaan’s IoT app, and the Decon IoT platform.",
  },
  {
    id: "safal-intern",
    year: "2021",
    period: "Jan 2021 - May 2021",
    role: "UI/UX Design Intern",
    company: "Safal Infotech Pvt. Ltd.",
    description:
      "Wireframes, user flows, and prototypes for Market Time’s stock-market app.",
  },
] as const;

export const education = {
  qualification: "B.Tech in Computer Science and Engineering",
  institution: "IIIT Surat",
  institutionName: "Indian Institute of Information Technology",
  campus: "Surat",
  dates: "2017 - 2021",
} as const;

export const awards = [
  { title: "Employee of the Month", organization: "Kriscent Techno Hub" },
  { title: "Most Evergreen Person of the Year", organization: "Kriscent Techno Hub" },
] as const;

export const stackGroups = [
  {
    id: "core",
    title: "Core",
    items: ["React.js", "Next.js (SSR, SSG, CSR)", "TypeScript", "JavaScript (ES6+)"] as const,
  },
  {
    id: "state-data",
    title: "State and Data",
    items: ["Redux Toolkit", "TanStack Query", "React Hook Form", "REST APIs", "Axios"] as const,
  },
  {
    id: "styling-ui",
    title: "Styling and UI",
    items: ["HTML5", "CSS3", "Tailwind CSS", "Material UI", "Shadcn UI", "Bootstrap", "Framer Motion"] as const,
  },
  {
    id: "practices",
    title: "Practices",
    items: ["SEO", "Performance Optimization", "Responsive Design", "Reusable Component Architecture"] as const,
  },
  {
    id: "backend-tools",
    title: "Backend and Tools",
    items: ["Firebase", "MongoDB", "PostgreSQL", "Git", "GitHub", "Postman", "Vercel", "Netlify", "Figma", "Adobe XD"] as const,
  },
] as const;

/** Selected work screenshots (ImageKit). The gallery repeats these until more are added. */
export const galleryImages = [
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%20(10).webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%20(9).webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%20(14).webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%20(13).webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%20(8).webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%20(12).webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%20(11).webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%202026-10-29%20230828.webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%202026-10-29%20231452.webp", alt: "Project screenshot" },
  { src: "https://ik.imagekit.io/g947cuvcp/portfolio/Screenshot%202026-10-29%20231053.webp", alt: "Project screenshot" },
] as const;
