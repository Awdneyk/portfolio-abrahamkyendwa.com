"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links } from "@/lib/site";
import { Logo } from "./Logo";

const ease = [0.23, 1, 0.32, 1] as const;

const panel: Variants = {
  closed: { opacity: 0, y: -8, transition: { duration: 0.15, ease } },
  open: { opacity: 1, y: 0, transition: { duration: 0.2, ease, staggerChildren: 0.03 } },
};

const panelItem: Variants = {
  closed: { opacity: 0, y: -4 },
  open: { opacity: 1, y: 0, transition: { duration: 0.2, ease } },
};

export function Nav() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const workActive = pathname.startsWith("/projects");
  const infoActive = pathname === "/info";

  // Close on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes; body scroll is locked while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  const navLink = (active: boolean) =>
    `link tap ${active ? "text-ink" : "text-muted"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-nav-line bg-bg/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="flex items-center justify-between px-5 py-4 md:px-10 md:py-5"
      >
        <Link href="/" aria-label="Abraham Kyendwa — home" className="logo tap text-ink">
          <Logo />
        </Link>

        <div className="hidden gap-8 text-sm md:flex">
          <Link href="/#work" className={navLink(workActive)}>
            Work
          </Link>
          <Link
            href="/info"
            className={navLink(infoActive)}
            aria-current={infoActive ? "page" : undefined}
          >
            Info
          </Link>
        </div>

        <div className="hidden items-center gap-5 text-sm md:flex">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link tap text-muted">
            LinkedIn
          </a>
          <a href={links.resume} download className="btn">
            Resume <span className="arrow arrow-down" aria-hidden="true">↓</span>
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="link press -mr-3 min-h-11 min-w-11 px-3 text-sm text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Tapping the page below the open menu closes it. */}
      {open && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-full h-dvh md:hidden"
          onClick={close}
        />
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="absolute inset-x-0 top-full border-b border-line bg-bg md:hidden"
            variants={panel}
            initial={reduce ? false : "closed"}
            animate="open"
            exit={reduce ? undefined : "closed"}
          >
            <ul className="flex flex-col px-5 py-3 text-lg">
              {[
                { href: "/#work", label: "Work", internal: true, active: workActive },
                { href: "/info", label: "Info", internal: true, active: infoActive },
              ].map((l) => (
                <motion.li key={l.href} variants={reduce ? undefined : panelItem}>
                  <Link
                    href={l.href}
                    onClick={close}
                    className={`link flex min-h-12 items-center ${l.active ? "text-ink" : "text-muted"}`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li variants={reduce ? undefined : panelItem}>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="link flex min-h-12 items-center text-muted"
                >
                  LinkedIn
                </a>
              </motion.li>
              <motion.li variants={reduce ? undefined : panelItem} className="py-3">
                <a href={links.resume} download onClick={close} className="btn">
                  Resume <span className="arrow arrow-down" aria-hidden="true">↓</span>
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
