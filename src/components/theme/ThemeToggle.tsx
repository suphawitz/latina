"use client";

import { useTheme, type Theme } from "@/lib/theme";

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];

const EASE = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
const MORPH =
  "cx 0.45s cubic-bezier(0.22, 1, 0.36, 1), cy 0.45s cubic-bezier(0.22, 1, 0.36, 1), r 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease";

function Icon({ dark }: { dark: boolean }) {
  const maskId = "theme-toggle-mask";
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{
        overflow: "visible",
        transform: dark ? "rotate(-90deg)" : "rotate(0deg)",
        transition: EASE,
      }}
    >
      <mask id={maskId}>
        <rect x="-4" y="-4" width="32" height="32" fill="white" />
        <circle
          fill="black"
          style={{
            cx: dark ? "17px" : "30px",
            cy: dark ? "7px" : "-6px",
            r: "6px",
            transition: MORPH,
          }}
        />
      </mask>
      <circle
        cx="12"
        cy="12"
        fill="currentColor"
        mask={`url(#${maskId})`}
        style={{ r: dark ? "8px" : "4.5px", transition: MORPH }}
      />
      {RAYS.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 12 12)`}>
          <line
            x1="12"
            y1="1.8"
            x2="12"
            y2="4.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            style={{ opacity: dark ? 0 : 1, transition: MORPH }}
          />
        </g>
      ))}
    </svg>
  );
}

export function ThemeToggle({
  size = 36,
  theme: controlled,
}: {
  size?: number;
  theme?: Theme;
}) {
  const { theme, toggle } = useTheme();
  const dark = (controlled ?? theme) === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      style={{ width: size, height: size }}
      className="grid cursor-pointer place-items-center rounded-full border border-(--border) text-text"
    >
      <Icon dark={dark} />
    </button>
  );
}
