import type { CSSProperties } from "react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Reveal, RevealItem } from "@/components/Reveal";
import { projects } from "@/lib/projects";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  return (
    <>
      <main>
        <header className="mx-auto max-w-[1280px] px-5 pt-[18vh] pb-[14vh] md:px-10">
          <p className="label enter mb-7 text-[13px] text-accent" style={step(0)}>
            Nairobi, Kenya
          </p>
          <h1
            className="hero-name enter font-display text-[clamp(56px,9.5vw,136px)] leading-none font-normal text-balance text-ink uppercase"
            style={step(1)}
          >
            Abraham Kyendwa
          </h1>
          <p
            className="enter mt-10 max-w-[820px] text-[clamp(22px,3vw,36px)] leading-[1.25] text-pretty"
            style={step(2)}
          >
            I build circuits, embedded systems &amp; algorithms.
          </p>
          <p
            className="enter mt-5 max-w-[560px] text-[17px] leading-[1.6] text-pretty text-muted"
            style={step(3)}
          >
            Electrical &amp; Electronic Engineering @ University of Nairobi. Based in Nairobi.
          </p>
        </header>

        <Reveal
          id="work"
          stagger={0.05}
          aria-labelledby="work-heading"
          className="mx-auto max-w-[1280px] px-5 pb-[12vh] md:px-10"
        >
          <h2 id="work-heading" className="label mb-2 text-[13px] font-normal text-muted">
            Selected work
          </h2>
          <ul className="flex flex-col">
            {projects.map((p) => (
              <RevealItem key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="work-row grid grid-cols-[1fr_auto] items-center gap-6 border-b border-line py-9 text-ink"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                      <span className="font-mono text-[13px] text-faint">{p.num}</span>
                      <h3 className="text-[clamp(28px,4.5vw,54px)] leading-[1.05] font-semibold tracking-[-0.02em]">
                        {p.title}
                      </h3>
                      <span className="text-[15px] text-muted">
                        {p.context}, {p.year}
                      </span>
                    </div>
                    <p className="max-w-[640px] text-base text-pretty text-muted">{p.outcome}</p>
                  </div>
                  <span className="row-arrow text-[28px] leading-none" aria-hidden="true">
                    →
                  </span>
                </Link>
              </RevealItem>
            ))}
          </ul>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
