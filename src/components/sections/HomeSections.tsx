"use client";

import { Manifesto } from "@/components/sections/Manifesto";
import { SectionHead } from "@/components/sections/SectionHead";
import { CallToAction } from "@/components/sections/CallToAction";
import { WorkImageRow, type WorkRowProject } from "@/components/work/WorkImageRow";
import { KineticWheel, type WheelItem } from "@/components/wheel/KineticWheel";
import { VelocityMarquee } from "@/components/marquee/VelocityMarquee";
import { StatsGrid, type Stat } from "@/components/stats/StatsGrid";
import { ImageTrail } from "@/components/trail/ImageTrail";
import { JournalCard, type JournalArticleMeta } from "@/components/journal/JournalCard";

export const CLIENTS = [
  "Nothing Studio",
  "Arc Mobility",
  "Kinfolk",
  "Oatside",
  "Hypha Labs",
  "Museo Nuevo",
];

export const STATS: Stat[] = [
  { value: "12", label: "Years online" },
  { value: "140+", label: "Projects shipped" },
  { value: "31", label: "Awards & mentions" },
  { value: "9", label: "People, one studio dog" },
];

/** All landing sections between the hero and the footer, in source order. */
export function HomeSections({
  projects,
  articles,
  services,
  trailImages,
}: {
  projects: WorkRowProject[];
  articles: JournalArticleMeta[];
  services: WheelItem[];
  trailImages: string[];
}) {
  return (
    <>
      <Manifesto />

      <section data-section="selected-work" className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px] desktop:pt-10">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(01) Selected Work" right="All work (06) ↗" />
          <WorkImageRow projects={projects} />
        </div>
      </section>

      <section data-section="capabilities" className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(02) Capabilities" right="Services ↗" />
          <h2 className="m-0 max-w-[900px] text-[clamp(32px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.04em] [text-wrap:balance]">
            Six things we&rsquo;re annoyingly good at
          </h2>
          <KineticWheel items={services} />
        </div>
      </section>

      <section data-section="clients-marquee" className="overflow-hidden py-14">
        <VelocityMarquee items={CLIENTS} size={72} />
      </section>

      <section data-section="numbers" className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(03) In numbers" />
          <StatsGrid stats={STATS} />
        </div>
      </section>

      <section data-section="playground" className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <ImageTrail
            images={trailImages}
            title="Move your cursor. Fridays are for side quests."
          />
        </div>
      </section>

      <section data-section="journal" className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(05) Journal" right="All articles ↗" />
          <h2 className="m-0 max-w-[900px] text-[clamp(32px,4.4vw,56px)] font-medium leading-[1.05] tracking-[-0.04em]">
            Notes from the studio
          </h2>
          <div className="grid grid-cols-1 gap-10 desktop:grid-cols-3 desktop:gap-6">
            {articles.slice(0, 3).map((a) => (
              <JournalCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
