import Link from "next/link";
import { links } from "@/lib/site";
import { Logo } from "./Logo";

const copyright = "© 2026 Abraham Kyendwa";

function ResumeLink() {
  return (
    <a href={links.resume} download className="link tap text-muted">
      Resume <span className="arrow arrow-down" aria-hidden="true">↓</span>
    </a>
  );
}

/** Full footer for the home page. */
export function Footer() {
  return (
    <footer className="border-t border-line px-5 pt-16 pb-10 md:px-10">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
        <div className="flex flex-col gap-3">
          <span className="text-ink">
            <Logo />
            <span className="sr-only">Abraham Kyendwa</span>
          </span>
          <p className="max-w-[320px] text-sm text-pretty text-muted">
            Built between lectures and lab sessions — thanks for stopping by.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-3 text-sm">
          <h2 className="label text-xs font-normal text-faint">Main</h2>
          <Link href="/#work" className="link tap text-muted">
            Work
          </Link>
          <Link href="/info" className="link tap text-muted">
            Info
          </Link>
        </nav>
        <div className="flex flex-col items-start gap-3 text-sm">
          <h2 className="label text-xs font-normal text-faint">Contact</h2>
          <a href={`mailto:${links.email}`} className="link tap text-muted">
            Email
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link tap text-muted">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="link tap text-muted">
            GitHub
          </a>
          <ResumeLink />
        </div>
      </div>
      <p className="mx-auto mt-14 max-w-[1280px] text-[13px] text-faint">{copyright}</p>
    </footer>
  );
}

/** Slim footer for project and info pages. */
export function SlimFooter({ variant }: { variant: "project" | "info" }) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-5 py-10 text-[13px] text-faint md:px-10">
      <span>{copyright}</span>
      {variant === "project" ? (
        <div className="flex gap-6">
          <a href={`mailto:${links.email}`} className="link tap text-muted">
            Email
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="link tap text-muted">
            GitHub
          </a>
          <ResumeLink />
        </div>
      ) : (
        <span>Built between lectures and lab sessions.</span>
      )}
    </footer>
  );
}
