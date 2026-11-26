"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

// Idempotent, SSR-safe registration.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  gsap.defaults({ ease: "power2.out" });
  // Source-decoded bezier curves, named once (CustomEase is free since 3.13)
  CustomEase.create("menu", "0.76, 0, 0.24, 1");       // burger [.76,0,.24,1]
  CustomEase.create("outCubic", "0.22, 1, 0.36, 1");   // reveals [.22,1,.36,1]
  CustomEase.create("dotLoop", "0.44, 0, 0.56, 1");    // status dot [.44,0,.56,1]
}

export { gsap, ScrollTrigger };
