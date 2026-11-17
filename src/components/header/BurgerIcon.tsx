"use client";

const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

/** Two-line burger that morphs into an X (0.35s, ease [.76,0,.24,1]). */
export function BurgerIcon({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="relative z-20 grid h-10 w-10 cursor-pointer place-items-center border-none bg-transparent p-0"
    >
      <span className="relative block h-2.5 w-[26px]">
        <span
          className="absolute left-0 block h-[1.5px] w-full bg-text"
          style={{
            top: open ? 4.5 : 0,
            transform: `rotate(${open ? 45 : 0}deg)`,
            transition: `top 0.35s ${EASE}, transform 0.35s ${EASE}`,
          }}
        />
        <span
          className="absolute right-0 block h-[1.5px] bg-text"
          style={{
            top: open ? 4.5 : 8.5,
            width: open ? "100%" : "62%",
            transform: `rotate(${open ? -45 : 0}deg)`,
            transition: `top 0.35s ${EASE}, width 0.35s ${EASE}, transform 0.35s ${EASE}`,
          }}
        />
      </span>
    </button>
  );
}
