"use client";

import { motion, useReducedMotion, type Transition, type Variants } from "motion/react";
import type { ReactNode } from "react";

const reveal: Transition = { duration: 0.55, ease: [0.23, 1, 0.32, 1] };
const instant: Transition = { duration: 0 };

type RevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  /** Seconds between `<RevealItem>` children. When set, the children rise and the container only fades. */
  stagger?: number;
  "aria-labelledby"?: string;
};

/**
 * Fades a section up once, when 15% of it scrolls into view.
 * With reduced motion it jumps straight to its final state on mount.
 */
export function Reveal({ children, as = "section", stagger, ...rest }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = as === "section" ? motion.section : motion.div;

  const variants: Variants = {
    hidden: stagger ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduce ? instant : { ...reveal, staggerChildren: stagger },
    },
  };

  return (
    <Tag
      {...rest}
      variants={variants}
      initial="hidden"
      {...(reduce
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.15 } })}
    >
      {children}
    </Tag>
  );
}

/** A list item inside a staggered `<Reveal>`; inherits its trigger. */
export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: reduce ? instant : reveal },
  };
  return (
    <motion.li className={className} variants={variants}>
      {children}
    </motion.li>
  );
}
