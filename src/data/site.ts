import type { WheelItem } from "@/components/wheel/KineticWheel";

/** Six capabilities (wheel + /services detail rows). */
export const services: (WheelItem & { detail: string })[] = [
  {
    title: "Brand Identity",
    text: "Names, marks and living systems that hold up from favicon to billboard.",
    tags: ["Strategy", "Naming", "Visual System"],
    image: "/images/work-soft-machines-cover.jpg",
    detail:
      "Positioning, naming, logo and a complete visual system — delivered with guidelines your team will actually use.",
  },
  {
    title: "Websites",
    text: "Fast, editorial, unmistakably yours. Designed and built in-house.",
    tags: ["UX", "Development"],
    image: "/images/work-shellhouse-cover.jpg",
    detail:
      "Editorial marketing sites, product sites and everything between — designed and built by the same small team.",
  },
  {
    title: "Motion",
    text: "Logos that breathe, interfaces that react, launches that move people.",
    tags: ["2D", "3D", "Interaction"],
    image: "/images/work-lumen-cover.jpg",
    detail:
      "Motion identities, launch films, interface animation — with easing documented like any other brand asset.",
  },
  {
    title: "Campaigns",
    text: "Ideas with legs: concept, content and rollout across every channel.",
    tags: ["Concept", "Content", "Social"],
    image: "/images/work-pink-geometry-cover.jpg",
    detail:
      "Concept-first campaigns built to survive contact with the internet — content, rollout and measurement included.",
  },
  {
    title: "Products",
    text: "Digital products and tools, from first sketch to shipped release.",
    tags: ["Product", "Prototyping", "Design Systems"],
    image: "/images/work-copper-lab-cover.jpg",
    detail:
      "Configurators, tools and product UI — prototyped early, tested on real devices, shipped with a design system.",
  },
  {
    title: "Strategy",
    text: "Positioning and story work that tells you what to make — and what not to.",
    tags: ["Research", "Positioning", "Workshops"],
    image: "/images/work-no-7-objects-cover.jpg",
    detail:
      "Research, positioning and story work that sharpens every design decision downstream.",
  },
];

export const values = [
  {
    title: "Ideas over decoration",
    body: "If it doesn’t mean something, it doesn’t ship. We start with the idea and let the craft serve it.",
  },
  {
    title: "Small team, big care",
    body: "You talk to the people doing the work. No account managers, no hand-offs, no telephone game.",
  },
  {
    title: "Motion is meaning",
    body: "Things on screens move. We design how they move with the same care as how they look.",
  },
  {
    title: "Leave it better",
    body: "Every project ends with a system your team can run — documented, named and easy to change.",
  },
];

export const processSteps = [
  {
    step: "01",
    when: "Week 1",
    title: "Listen",
    body: "Workshops, interviews and a lot of questions. We leave with a sharp brief and a shared language.",
  },
  {
    step: "02",
    when: "Weeks 2–4",
    title: "Shape",
    body: "Concepts, directions and quick prototypes. You see work early and often — never just one big reveal.",
  },
  {
    step: "03",
    when: "Weeks 4–10",
    title: "Build",
    body: "Design and development in short loops, tested on real devices with real content.",
  },
  {
    step: "04",
    when: "Week 10+",
    title: "Launch & Care",
    body: "We ship, measure and stick around. Every project ends with documentation and a handover session.",
  },
];

export const engagement = [
  {
    duration: "(2–4 weeks)",
    title: "Sprint",
    body: "A focused burst: a logo refresh, a landing page or a launch film.",
    bullets: ["One clear deliverable", "Two review rounds", "Source files included"],
    price: "From €12k",
  },
  {
    duration: "(2–6 months)",
    title: "Project",
    body: "Our sweet spot. A full identity, website or product, built end to end.",
    bullets: ["Dedicated core team", "Weekly check-ins", "Launch support"],
    price: "From €45k",
  },
  {
    duration: "(Ongoing)",
    title: "Partnership",
    body: "A creative department on call — for brands that ship constantly.",
    bullets: ["Priority scheduling", "Shared Slack channel", "Quarterly strategy days"],
    price: "Monthly retainer",
  },
];

export const faqs = [
  {
    q: "Do you work with early-stage startups?",
    a: "Yes — a good chunk of our favourite work started as someone else’s two-person side project. We scope engagements so early teams can afford the best parts.",
  },
  {
    q: "Can we edit the website ourselves?",
    a: "Every build ships with documentation and a handover session. If you want to run it yourself, we make sure you can — no black boxes.",
  },
  {
    q: "Where are you based?",
    a: "Berlin — Torstraße 109. We work remote-friendly and Berlin-rooted with clients worldwide.",
  },
  {
    q: "How soon can you start?",
    a: "Usually within a few weeks. Booking for the next quarter opens on this page — check the status dot up top.",
  },
];

export const team = [
  { name: "Mika Lindqvist", role: "Creative Director", id: "LD-0001" },
  { name: "Ada Okafor", role: "Design Lead", id: "LD-0002" },
  { name: "Jonas Weber", role: "Technical Director", id: "LD-0003" },
  { name: "Lea Marchetti", role: "Motion Designer", id: "LD-0004" },
];

export const studioIntro = {
  heading: "Nine people, one studio dog, zero beige.",
  body: "LATINA DEV started as a two-person side project in a Kreuzberg backroom. Twelve years later we’re still small on purpose: every project gets the people who sold it. We work with founders, museums, labs and the occasional big brand that wants to act like a small one. Remote-friendly, Berlin-rooted, internet-native.",
};
