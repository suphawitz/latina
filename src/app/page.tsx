import { HomeSections } from "@/components/sections/HomeSections";

// T18 swaps these fixtures for the real data modules
const FIXTURE_PROJECTS = [
  { slug: "soft-machines", title: "Soft Machines", category: "Identity", year: "2026", cover: "/images/work-soft-machines-cover.jpg" },
  { slug: "no-7-objects", title: "Nº 7 Objects", category: "E-Commerce", year: "2026", cover: "/images/work-no-7-objects-cover.jpg" },
  { slug: "pink-geometry", title: "Pink Geometry", category: "Campaign", year: "2025", cover: "/images/work-pink-geometry-cover.jpg" },
  { slug: "shellhouse", title: "Shellhouse", category: "Website", year: "2025", cover: "/images/work-shellhouse-cover.jpg" },
  { slug: "lumen", title: "Lumen", category: "Motion", year: "2024", cover: "/images/work-lumen-cover.jpg" },
  { slug: "copper-lab", title: "Copper Lab", category: "Product", year: "2024", cover: "/images/work-copper-lab-cover.jpg" },
];

const FIXTURE_ARTICLES = [
  { slug: "slow-websites-are-a-design-decision", category: "Essay", date: "Sep 18, 2026", title: "Slow websites are a design decision", cover: "/images/journal-slow-websites.jpg" },
  { slug: "inside-the-studio-a-week-of-side-quests", category: "Studio", date: "Aug 2, 2026", title: "Inside the studio: a week of side quests", cover: "/images/journal-side-quests.jpg" },
  { slug: "motion-is-a-brand-asset", category: "Motion", date: "Jun 11, 2026", title: "Motion is a brand asset", cover: "/images/journal-motion-asset.jpg" },
];

const FIXTURE_SERVICES = [
  { title: "Brand Identity", text: "Names, marks and living systems that hold up from favicon to billboard.", tags: ["Strategy", "Naming", "Visual System"], image: "/images/work-soft-machines-cover.jpg" },
  { title: "Websites", text: "Fast, editorial, unmistakably yours. Designed and built in-house.", tags: ["UX", "Framer", "Development"], image: "/images/work-shellhouse-cover.jpg" },
  { title: "Motion", text: "Logos that breathe, interfaces that react, launches that move people.", tags: ["2D", "3D", "Interaction"], image: "/images/work-lumen-cover.jpg" },
  { title: "Campaigns", text: "Ideas with legs: concept, content and rollout across every channel.", tags: ["Concept", "Content", "Social"], image: "/images/work-pink-geometry-cover.jpg" },
  { title: "Products", text: "Digital products and tools, from first sketch to shipped release.", tags: ["Product", "Prototyping", "Design Systems"], image: "/images/work-copper-lab-cover.jpg" },
  { title: "Strategy", text: "Positioning and story work that tells you what to make — and what not to.", tags: ["Research", "Positioning", "Workshops"], image: "/images/work-no-7-objects-cover.jpg" },
];

const FIXTURE_TRAIL = Array.from(
  { length: 6 },
  (_, i) => `/images/trail-0${i + 1}.jpg`,
);

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HomeSections
        projects={FIXTURE_PROJECTS}
        articles={FIXTURE_ARTICLES}
        services={FIXTURE_SERVICES}
        trailImages={FIXTURE_TRAIL}
      />
    </main>
  );
}
