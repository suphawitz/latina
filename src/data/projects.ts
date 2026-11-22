export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  blurb: string;
  client: string;
  role: string[];
  services: string[];
  cover: string;
  gallery: string[];
  results: { value: string; label: string }[];
};

/** Six case studies (content from the template, rebranded). */
export const projects: Project[] = [
  {
    slug: "soft-machines",
    title: "Soft Machines",
    category: "Identity",
    year: "2026",
    blurb:
      "A tender identity for a robotics lab that builds hands, not weapons.",
    client: "Soft Machines Robotics",
    role: ["Brand Strategy", "Identity", "Motion"],
    services: ["Strategy", "Naming", "Visual Identity", "Motion Language"],
    cover: "/images/work-soft-machines-cover.jpg",
    gallery: [
      "/images/work-soft-machines-01.jpg",
      "/images/work-soft-machines-02.jpg",
    ],
    results: [
      { value: "+212%", label: "Inbound press requests" },
      { value: "9 wks", label: "From brief to launch" },
    ],
  },
  {
    slug: "no-7-objects",
    title: "Nº 7 Objects",
    category: "E-Commerce",
    year: "2026",
    blurb:
      "A quiet online store for loud little objects — built to make browsing feel like a gallery visit.",
    client: "Nº 7 Objects",
    role: ["Art Direction", "E-Commerce Design"],
    services: ["Store Design", "Art Direction", "Development"],
    cover: "/images/work-no-7-objects-cover.jpg",
    gallery: [
      "/images/work-no-7-objects-01.jpg",
      "/images/work-no-7-objects-02.jpg",
    ],
    results: [
      { value: "×3.4", label: "Conversion after launch" },
      { value: "6 wks", label: "Concept to checkout" },
    ],
  },
  {
    slug: "pink-geometry",
    title: "Pink Geometry",
    category: "Campaign",
    year: "2025",
    blurb:
      "A launch campaign that turned a perfume bottle into a piece of architecture.",
    client: "Maison Rose",
    role: ["Campaign Concept", "Content Direction"],
    services: ["Concept", "Content", "Social"],
    cover: "/images/work-pink-geometry-cover.jpg",
    gallery: [
      "/images/work-pink-geometry-01.jpg",
      "/images/work-pink-geometry-02.jpg",
    ],
    results: [
      { value: "18M", label: "Campaign impressions" },
      { value: "4 wks", label: "Sold out run" },
    ],
  },
  {
    slug: "shellhouse",
    title: "Shellhouse",
    category: "Website",
    year: "2025",
    blurb:
      "An editorial website for a gallery that collects the ocean’s leftovers.",
    client: "Shellhouse Gallery",
    role: ["Editorial Design", "Development"],
    services: ["UX", "Design", "Development"],
    cover: "/images/work-shellhouse-cover.jpg",
    gallery: [
      "/images/work-shellhouse-01.jpg",
      "/images/work-shellhouse-02.jpg",
    ],
    results: [
      { value: "2.1×", label: "Avg. visit duration" },
      { value: "8 wks", label: "From archive to web" },
    ],
  },
  {
    slug: "lumen",
    title: "Lumen",
    category: "Motion",
    year: "2024",
    blurb:
      "A motion system where every logo, transition and loading state behaves like light.",
    client: "Lumen Lighting Co.",
    role: ["Motion Direction"],
    services: ["Motion Identity", "Product Animation", "Launch Film"],
    cover: "/images/work-lumen-cover.jpg",
    gallery: ["/images/work-lumen-01.jpg", "/images/work-lumen-02.jpg"],
    results: [
      { value: "1.2M", label: "Film views" },
      { value: "Gold", label: "ADC Motion Award" },
    ],
  },
  {
    slug: "copper-lab",
    title: "Copper Lab",
    category: "Product",
    year: "2024",
    blurb:
      "A configurator and design system for handmade copper cookware.",
    client: "Copper Lab Workshop",
    role: ["Product Design", "Design System"],
    services: ["Product", "Prototyping", "Design Systems"],
    cover: "/images/work-copper-lab-cover.jpg",
    gallery: [
      "/images/work-copper-lab-01.jpg",
      "/images/work-copper-lab-02.jpg",
    ],
    results: [
      { value: "+68%", label: "Configurator completion" },
      { value: "12 wks", label: "From sketch to ship" },
    ],
  },
];

/** Shared case-story copy (template body, identical across projects). */
export const caseStory = [
  {
    heading: "The challenge",
    paragraphs: [
      "came to us with a simple question: how do you stand out without shouting? The category was crowded with look-alikes, and the team wanted something that felt unmistakably theirs — at every size, on every screen.",
    ],
  },
  {
    heading: "Our approach",
    paragraphs: [
      "We started with a week of research and a wall of references, then reduced everything to one idea we could build a whole system around. From there we designed, prototyped and tested in short loops, sharing work-in-progress every few days instead of saving it for a big reveal.",
    ],
  },
  {
    heading: "What we made",
    paragraphs: [
      "Every piece was designed as part of one living system, documented so the in-house team can keep it alive long after launch.",
    ],
  },
  {
    heading: "The result",
    paragraphs: [
      "A launch that felt calm and confident — and numbers that followed. The system now scales across product, social and print without losing its voice.",
    ],
  },
];

export function nextProject(slug: string): Project {
  const idx = projects.findIndex((p) => p.slug === slug);
  return projects[(idx + 1) % projects.length];
}
