"use client";

/**
 * Section head — mono label row with bottom border (280px left col /
 * flexible right col on desktop, stacked on phone).
 */
export function SectionHead({
  label,
  right,
  children,
}: {
  label: string;
  right?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      data-testid="section-head"
      className="flex flex-col gap-4 border-b border-border pb-5 tablet:gap-4 desktop:flex-row desktop:items-end desktop:justify-between"
    >
      <p className="mono-label text-muted">{label}</p>
      {right && <p className="mono-label text-muted">{right}</p>}
      {children}
    </div>
  );
}
