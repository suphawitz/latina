import { describe, it, expect, vi } from "vitest";
import { SpringValue } from "@/lib/spring";

const DT = 1 / 60;

function run(sv: SpringValue, ticks: number, dt = DT, jitter = false) {
  for (let i = 0; i < ticks; i++) {
    sv.tick(jitter && i % 2 ? DT * 2 : DT / 2);
  }
}

describe("SpringValue", () => {
  it("converges to target with (140,30,0.4) in 600 ticks", () => {
    const sv = new SpringValue(0, { stiffness: 140, damping: 30, mass: 0.4 });
    sv.set(1);
    run(sv, 600);
    expect(Math.abs(sv.get() - 1)).toBeLessThan(0.001);
  });

  it("becomes settled and stops ticking", () => {
    const sv = new SpringValue(0, { stiffness: 140, damping: 30, mass: 0.4 });
    sv.set(1);
    run(sv, 600);
    expect(sv.settled).toBe(true);
    const cb = vi.fn();
    sv.onUpdate(cb);
    run(sv, 10);
    expect(cb).not.toHaveBeenCalled();
  });

  it("(120,22,0.6) is overdamped — never overshoots", () => {
    const sv = new SpringValue(0, { stiffness: 120, damping: 22, mass: 0.6 });
    sv.set(1);
    let overshoots = 0;
    let wasAbove = false;
    for (let i = 0; i < 600; i++) {
      sv.tick(DT);
      const above = sv.get() > 1.0001;
      if (above && !wasAbove) overshoots++;
      wasAbove = above;
    }
    expect(overshoots).toBe(0);
  });

  it("(260,22,1) underdamped — overshoots at most 3 times", () => {
    const sv = new SpringValue(0, { stiffness: 260, damping: 22, mass: 1 });
    sv.set(1);
    let crossings = 0;
    let prevDelta = sv.get() - 1;
    for (let i = 0; i < 600; i++) {
      sv.tick(DT);
      const delta = sv.get() - 1;
      if (Math.sign(delta) !== Math.sign(prevDelta)) crossings++;
      prevDelta = delta;
    }
    expect(crossings).toBeLessThanOrEqual(3);
    expect(Math.abs(sv.get() - 1)).toBeLessThan(0.001);
  });

  it("survives dt jitter (1/120 vs 1/30 alternating) without diverging", () => {
    const sv = new SpringValue(0, { stiffness: 140, damping: 30, mass: 0.4 });
    sv.set(1);
    run(sv, 600, DT, true);
    expect(Number.isFinite(sv.get())).toBe(true);
    expect(Math.abs(sv.get() - 1)).toBeLessThan(0.01);
  });

  it("onUpdate fires per change and unsubscribes", () => {
    const sv = new SpringValue(0, { stiffness: 140, damping: 30, mass: 0.4 });
    const values: number[] = [];
    const unsub = sv.onUpdate((v) => values.push(v));
    sv.set(1);
    run(sv, 5);
    expect(values.length).toBe(5);
    expect(values[0]).not.toBe(0);
    unsub();
    const after = values.length;
    run(sv, 5);
    expect(values.length).toBe(after);
  });

  it("set to current value settles immediately", () => {
    const sv = new SpringValue(5, { stiffness: 140, damping: 30, mass: 0.4 });
    sv.set(5);
    expect(sv.settled).toBe(true);
    expect(sv.get()).toBe(5);
  });

  it("set while settling retargets smoothly", () => {
    const sv = new SpringValue(0, { stiffness: 140, damping: 30, mass: 0.4 });
    sv.set(1);
    run(sv, 60);
    sv.set(2);
    run(sv, 600);
    expect(Math.abs(sv.get() - 2)).toBeLessThan(0.001);
  });

  it("destroy detaches ticker (no further movement)", () => {
    const sv = new SpringValue(0, { stiffness: 140, damping: 30, mass: 0.4 });
    sv.set(1);
    const before = sv.get();
    sv.destroy();
    run(sv, 10);
    expect(sv.get()).toBe(before);
  });
});

import { computeVelocity } from "@/lib/scrollVelocity";

describe("computeVelocity", () => {
  it("returns px/s velocity with dt floor", () => {
    expect(computeVelocity(0, 100, 1 / 60)).toBeCloseTo(6000);
    expect(computeVelocity(100, 0, 1 / 60)).toBeCloseTo(-6000);
    expect(computeVelocity(0, 100, 0)).toBe(100 / 1e-4);
  });
});
