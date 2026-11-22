export type Article = {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  cover: string;
  sections: { heading: string; paragraphs: string[] }[];
  author: string;
};

/** Four journal articles (content from the template, rebranded). */
export const articles: Article[] = [
  {
    slug: "slow-websites-are-a-design-decision",
    category: "Essay",
    date: "Sep 18, 2026",
    readTime: "6 min",
    title: "Slow websites are a design decision",
    excerpt:
      "Speed isn’t a dev ticket. It’s the first impression you design — or forget to.",
    cover: "/images/journal-slow-websites.jpg",
    sections: [
      {
        heading: "Every millisecond is a mood",
        paragraphs: [
          "Nobody remembers a site because it loaded fast. Everybody remembers the one that didn’t. Performance is a feeling before it is a metric, and that makes it a design problem.",
        ],
      },
      {
        heading: "What we do differently",
        paragraphs: [
          "We set a weight budget before the first sketch, design with real content instead of placeholders, and treat every animation as something that has to earn its frames.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Fewer fonts, smaller images, motion with purpose. The rest is discipline.",
        ],
      },
    ],
    author: "Written by the LATINA DEV team",
  },
  {
    slug: "inside-the-studio-a-week-of-side-quests",
    category: "Studio",
    date: "Aug 2, 2026",
    readTime: "4 min",
    title: "Inside the studio: a week of side quests",
    excerpt:
      "Once a quarter we stop client work for a week and make something nobody asked for.",
    cover: "/images/journal-side-quests.jpg",
    sections: [
      {
        heading: "Why we disappear for a week",
        paragraphs: [
          "Client work pays the bills, but side quests pay the imagination. Once a quarter the studio goes dark and everyone builds the weirdest thing they can finish in five days.",
        ],
      },
      {
        heading: "What came out this quarter",
        paragraphs: [
          "A generative type toy, a ledger for board-game scores, and a screensaver that renders our studio dog in copper wire. None of it is useful. All of it ships.",
        ],
      },
      {
        heading: "The rule",
        paragraphs: [
          "Make something nobody asked for, finish it, and show it. The rest of the year is better for it.",
        ],
      },
    ],
    author: "Written by the LATINA DEV team",
  },
  {
    slug: "motion-is-a-brand-asset",
    category: "Motion",
    date: "Jun 11, 2026",
    readTime: "5 min",
    title: "Motion is a brand asset",
    excerpt: "Your logo has a voice. Motion decides how it speaks.",
    cover: "/images/journal-motion-asset.jpg",
    sections: [
      {
        heading: "Still brands sound robotic",
        paragraphs: [
          "A logo that only exists in print is a photo of a person who never talks. Motion gives the brand its voice — pace, timing, the difference between confident and chaotic.",
        ],
      },
      {
        heading: "We treat easing like typography",
        paragraphs: [
          "Curves carry character. The same move can feel like a handshake or a shove depending on the curve, so we document them like any other brand asset.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "If it moves, it’s the brand. Design the movement, write it down, keep it consistent.",
        ],
      },
    ],
    author: "Written by the LATINA DEV team",
  },
  {
    slug: "naming-things-is-hard",
    category: "Process",
    date: "Apr 27, 2026",
    readTime: "3 min",
    title: "Naming things is hard. Here’s how we do it.",
    excerpt:
      "A name is the smallest piece of design with the longest shelf life. We take it seriously.",
    cover: "/images/journal-naming.jpg",
    sections: [
      {
        heading: "Fifty bad names first",
        paragraphs: [
          "We generate fifty names before we judge any of them. The first ten are obvious, the next twenty are embarrassing, and the last twenty hide the keepers.",
        ],
      },
      {
        heading: "Say it out loud",
        paragraphs: [
          "If it’s hard to say on a bad phone line, it’s hard to remember in a good one. Every shortlist name gets said, spelled and searched before it survives.",
        ],
      },
      {
        heading: "The short version",
        paragraphs: [
          "Volume, voice, and one honest filter. Naming is a process, not a flash.",
        ],
      },
    ],
    author: "Written by the LATINA DEV team",
  },
];

export function nextArticle(slug: string): Article {
  const idx = articles.findIndex((a) => a.slug === slug);
  return articles[(idx + 1) % articles.length];
}
