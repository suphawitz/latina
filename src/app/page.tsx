import type { Metadata } from "next";
import { HeroScroll } from "@/components/hero/HeroScroll";
import { HomeSections } from "@/components/sections/HomeSections";
import { projects } from "@/data/projects";
import { articles } from "@/data/articles";
import { services } from "@/data/site";

const TRAIL_IMAGES = [
  "/images/trail-01.jpg",
  "/images/trail-02.jpg",
  "/images/trail-03.jpg",
  "/images/trail-04.jpg",
  "/images/trail-05.jpg",
  "/images/trail-06.jpg",
];

export const metadata: Metadata = { title: "LATINA DEV — Creative Agency" };

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroScroll />
      <HomeSections
        projects={projects}
        articles={articles}
        services={services}
        trailImages={TRAIL_IMAGES}
      />
    </main>
  );
}
