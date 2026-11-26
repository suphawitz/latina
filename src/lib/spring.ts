"use client";

import { gsap } from "@/lib/gsap";

export type SpringConfig = {
  stiffness: number;
  damping: number;
  /** Optional — framer semantics: defaults to 1. */
  mass?: number;
};

/**
 * Spring physics value — the framer-motion useSpring replacement.
 * Semi-implicit Euler integration on gsap.ticker; `tick(dt)` is public so
 * tests (and any custom driver) can drive it without a live ticker.
 */
export class SpringValue {
  private x: number;
  private v = 0;
  private target: number;
  private config: Required<SpringConfig>;
  private listeners = new Set<(v: number) => void>();
  private tickFn: (() => void) | null = null;
  private lastTime: number | null = null;
  private _destroyed = false;

  constructor(initial: number, config: SpringConfig) {
    this.x = initial;
    this.target = initial;
    this.config = { ...config, mass: config.mass ?? 1 };
    this.attach();
  }

  private attach() {
    if (this._destroyed) return;
    if (typeof window === "undefined") return;
    this.tickFn = () => {
      if (this.lastTime === null) {
        this.lastTime = performance.now();
        return;
      }
      const now = performance.now();
      const dt = Math.min((now - this.lastTime) / 1000, 0.032);
      this.lastTime = now;
      this.tick(dt);
    };
    gsap.ticker.add(this.tickFn);
  }

  /** One integration step (semi-implicit Euler), clamped dt. */
  tick(dt: number) {
    if (this._destroyed || dt <= 0) return;
    if (this.settled) return;
    const step = Math.min(dt, 0.032);
    const { stiffness, damping, mass } = this.config;
    // integrate in fixed sub-steps so big dt frames stay stable
    const sub = Math.max(1, Math.ceil(step / (1 / 120)));
    const h = step / sub;
    for (let i = 0; i < sub; i++) {
      const force = -stiffness * (this.x - this.target) - damping * this.v;
      this.v += (force / mass) * h;
      this.x += this.v * h;
    }
    if (Math.abs(this.x - this.target) < 0.01 && Math.abs(this.v) < 0.01) {
      this.x = this.target;
      this.v = 0;
    }
    for (const cb of this.listeners) cb(this.x);
  }

  set(target: number) {
    if (target === this.target) return;
    this.target = target;
    if (Math.abs(this.x - target) < 0.01 && Math.abs(this.v) < 0.01) {
      this.x = target;
      this.v = 0;
      for (const cb of this.listeners) cb(this.x);
    }
  }

  get() {
    return this.x;
  }

  get settled(): boolean {
    return (
      Math.abs(this.x - this.target) < 0.01 && Math.abs(this.v) < 0.01
    );
  }

  onUpdate(cb: (v: number) => void): () => void {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  destroy() {
    this._destroyed = true;
    this.listeners.clear();
    if (this.tickFn) {
      gsap.ticker.remove(this.tickFn);
      this.tickFn = null;
    }
  }
}
