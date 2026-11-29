import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  heading: string;
  children: ReactNode;
  /** Project pages use accent headings; Info uses faint headings over a hairline. */
  tone: "accent" | "faint";
  className?: string;
};

/** Two-column section: mono heading on the left, content on the right. Stacks on mobile. */
export function Section({ heading, children, tone, className = "" }: SectionProps) {
  const id = `section-${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
  const ruled = tone === "faint";
  return (
    <Reveal
      aria-labelledby={id}
      className={`grid grid-cols-1 gap-4 md:grid-cols-[minmax(160px,220px)_1fr] md:gap-10 ${
        ruled ? "border-t border-line pt-10" : ""
      } ${className}`}
    >
      <h2
        id={id}
        className={`label text-[13px] font-medium md:mt-1.5 ${tone === "accent" ? "text-accent" : "text-faint"}`}
      >
        {heading}
      </h2>
      <div className="min-w-0">{children}</div>
    </Reveal>
  );
}

/** Dashed box marking content the owner still needs to supply. */
export function Placeholder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-[4px] border border-dashed border-line-strong p-6 text-center font-mono text-sm text-muted ${className}`}
    >
      {children}
    </div>
  );
}
