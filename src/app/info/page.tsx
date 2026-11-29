import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { SlimFooter } from "@/components/Footer";
import { Placeholder, Section } from "@/components/Section";
import { bio, currently, education, experience, links, memberships, photo, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "Info",
  description:
    "About Abraham Kyendwa — Electrical & Electronic Engineering student at the University of Nairobi and Electrical Systems Lead at University of Nairobi Motorsports.",
  alternates: { canonical: "/info" },
};

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Entry({ title, sub, period, note }: { title: string; sub: string; period: string; note?: string }) {
  return (
    <div className="flex flex-col gap-1.5 border-b border-[rgba(236,234,228,0.1)] py-[18px] last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-lg font-medium">{title}</h3>
        <span className="font-mono text-[13px] whitespace-nowrap text-faint">{period}</span>
      </div>
      <span className="text-[15px] text-muted">{sub}</span>
      {note && <p className="mt-1 text-[15px] leading-[1.6] text-pretty text-muted">{note}</p>}
    </div>
  );
}

export default function InfoPage() {
  return (
    <>
      <main className="mx-auto max-w-[1100px] px-5 pt-[10vh] pb-[8vh] md:px-10">
        <header className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_minmax(220px,300px)] md:gap-16">
          <div>
            <h1
              className="enter text-[clamp(40px,6vw,80px)] leading-none font-semibold tracking-[-0.03em]"
              style={step(0)}
            >
              Info
            </h1>
            {bio.map((para, i) => (
              <p
                key={i}
                className={`enter max-w-[560px] text-[19px] leading-[1.65] text-pretty ${i === 0 ? "mt-9" : "mt-5"}`}
                style={step(i + 1)}
              >
                {para}
              </p>
            ))}
            <p className="enter mt-8 font-mono text-sm text-accent" style={step(3)}>
              {currently}
            </p>
          </div>
          <div className="enter order-first w-full max-w-[220px] md:order-none md:max-w-[300px] md:justify-self-end" style={step(2)}>
            {photo ? (
              <Image
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt="Abraham Kyendwa"
                priority
                sizes="300px"
                className="feather aspect-square w-full object-cover"
              />
            ) : (
              <Placeholder className="aspect-square w-full rounded-full">Photo of you</Placeholder>
            )}
          </div>
        </header>

        <Section heading="Skills" tone="faint" className="mt-[110px]">
          <div className="flex max-w-[640px] flex-col gap-5">
            {skills.map((s) => (
              <p key={s.group} className="text-lg leading-[1.6]">
                <span className="text-muted">{s.group} — </span>
                {s.items}
              </p>
            ))}
          </div>
        </Section>

        <Section heading="Experience" tone="faint" className="mt-20">
          <div className="flex max-w-[640px] flex-col">
            {experience.map((e) => (
              <Entry key={e.role} title={e.role} sub={e.org} period={e.period} note={e.note} />
            ))}
          </div>
        </Section>

        <Section heading="Education" tone="faint" className="mt-20">
          <div className="flex max-w-[640px] flex-col">
            {education.map((e) => (
              <Entry key={e.school} title={e.school} sub={e.detail} period={e.period} />
            ))}
          </div>
        </Section>

        <Section heading="Memberships & awards" tone="faint" className="mt-20">
          <div className="flex max-w-[640px] flex-col gap-3.5 text-base leading-[1.6]">
            {memberships.map((m) => (
              <p key={m.name}>
                <span className="text-muted">{m.name} — </span>
                {m.detail}
              </p>
            ))}
          </div>
        </Section>

        <Section heading="Contact" tone="faint" className="mt-20">
          <div className="flex max-w-[640px] flex-col gap-4">
            <a
              href={`mailto:${links.email}`}
              className="link self-start text-[clamp(20px,3vw,32px)] font-medium tracking-[-0.01em] [overflow-wrap:anywhere] text-ink"
            >
              {links.email}
            </a>
            <div className="mt-2 flex flex-wrap gap-6 text-[15px]">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link tap text-muted">
                LinkedIn <span className="arrow arrow-ne" aria-hidden="true">↗</span>
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="link tap text-muted">
                GitHub <span className="arrow arrow-ne" aria-hidden="true">↗</span>
              </a>
              <a href={links.resume} download className="link tap text-muted">
                Resume <span className="arrow arrow-down" aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </Section>
      </main>
      <SlimFooter variant="info" />
    </>
  );
}
