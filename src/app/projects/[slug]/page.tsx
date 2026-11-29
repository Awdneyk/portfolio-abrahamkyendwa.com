import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { SlimFooter } from "@/components/Footer";
import { Placeholder, Section } from "@/components/Section";
import { getNeighbours, getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.outcome,
    openGraph: { title: `Abraham Kyendwa — ${project.title}`, description: project.outcome },
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

const step = (i: number) => ({ "--i": i }) as CSSProperties;
const body = "max-w-[680px] text-[19px] leading-[1.65] text-pretty";
const textPlaceholder = "max-w-[680px] justify-start text-left leading-[1.65]";

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link tap font-mono text-[13px] whitespace-nowrap text-muted">
      {children} <span className="arrow arrow-ne" aria-hidden="true">↗</span>
    </a>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="label text-xs text-faint">{label}</span>
      <span className="text-[15px]">{children}</span>
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const { prev, next } = getNeighbours(project.slug);

  return (
    <>
      <main className="mx-auto max-w-[1100px] px-5 pt-[10vh] pb-[8vh] md:px-10">
        <Link href="/#work" className="label link tap text-[13px] text-muted">
          <span className="arrow arrow-prev" aria-hidden="true">←</span> All work
        </Link>
        <h1
          className="enter mt-7 text-[clamp(44px,7vw,96px)] leading-none font-semibold tracking-[-0.03em] text-balance"
          style={step(0)}
        >
          {project.title}
        </h1>
        <p className="enter mt-5 text-lg text-muted" style={step(1)}>
          {project.context} — {project.year}
        </p>

        <div className="mt-14 flex flex-wrap gap-10 border-y border-line py-7">
          <Fact label="Role">{project.role}</Fact>
          <Fact label="Timeline">{project.timeline}</Fact>
          <div className="flex min-w-[260px] flex-1 flex-col gap-2">
            <span className="label text-xs text-faint">Tools &amp; tech</span>
            <ul className="flex flex-wrap gap-2" aria-label="Tools and technologies">
              {project.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-[2px] border border-line-strong px-3 py-[5px] text-[13px] text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-end gap-4 text-sm">
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn">
              GitHub Repo
            </a>
            {project.demo && project.demo !== "#" && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn">
                Demo
              </a>
            )}
          </div>
        </div>

        <Placeholder className="mt-14 aspect-video w-full">
          Hero image — finished device / app screenshot
        </Placeholder>

        <Section heading="The problem" tone="accent" className="mt-24">
          <p className={body}>{project.problem}</p>
        </Section>

        <Section heading="What I built" tone="accent" className="mt-24">
          <div className="flex max-w-[680px] flex-col gap-10">
            <p className={body}>{project.built}</p>
            {project.figures.map((f) => (
              <figure key={f.caption} className="flex flex-col gap-3">
                {f.kind === "image" ? (
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="block">
                    <Image
                      src={f.src}
                      width={f.width}
                      height={f.height}
                      alt={f.caption}
                      sizes="(min-width: 1100px) 680px, (min-width: 768px) 60vw, 100vw"
                      className="block h-auto w-full rounded-[4px] bg-[#F5F3EC]"
                    />
                  </a>
                ) : (
                  <Placeholder className="aspect-[16/10] w-full">{f.label}</Placeholder>
                )}
                <figcaption className="text-sm text-muted">{f.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>

        {project.circuits && (
          <Section heading="Circuits I've designed for competition" tone="accent" className="mt-24">
            <div className="flex max-w-[680px] flex-col gap-8">
              {project.circuits.map((c) => (
                <article key={c.name} className="flex flex-col gap-4 rounded-[4px] border border-line p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="text-[22px] font-semibold tracking-[-0.01em]">{c.name}</h3>
                    <ExternalLink href={c.link}>View on GitHub</ExternalLink>
                  </div>
                  <p className="text-base leading-[1.6] text-pretty text-muted">{c.desc}</p>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
                    {c.images.map((img) => (
                      <figure key={img.src} className="flex flex-col gap-2">
                        <a href={c.link} target="_blank" rel="noopener noreferrer" className="block">
                          <Image
                            src={img.src}
                            width={img.width}
                            height={img.height}
                            alt={`${c.name}: ${img.caption}`}
                            sizes="(min-width: 768px) 210px, 100vw"
                            className="block aspect-[4/3] w-full rounded-[3px] bg-[#1A1A17] object-cover"
                          />
                        </a>
                        <figcaption className="text-[13px] text-faint">{img.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Section>
        )}

        <Section heading="Results" tone="accent" className="mt-24">
          {project.results ? (
            <div className="flex max-w-[680px] flex-col items-start gap-4">
              <p className={body}>{project.results}</p>
              {project.resultsCodeLink && (
                <ExternalLink href={project.repo}>View the code on GitHub</ExternalLink>
              )}
            </div>
          ) : (
            <Placeholder className={textPlaceholder}>
              [ Placeholder — add measurable outcomes: performance numbers, latency, accuracy, users, cost. ]
            </Placeholder>
          )}
        </Section>

        <Section heading="What I'd do differently" tone="accent" className="mt-24">
          {project.differently ? (
            <p className={body}>{project.differently}</p>
          ) : (
            <Placeholder className={textPlaceholder}>
              [ Placeholder — honest reflection: trade-offs, what you&apos;d change with hindsight. ]
            </Placeholder>
          )}
        </Section>

        <nav
          aria-label="More projects"
          className="mt-[120px] flex justify-between gap-6 border-t border-line pt-8"
        >
          <Link href={`/projects/${prev.slug}`} className="link flex flex-col gap-1.5 text-ink">
            <span className="label text-xs text-faint">
              <span className="arrow arrow-prev" aria-hidden="true">←</span> Previous
            </span>
            <span className="text-xl font-semibold tracking-[-0.01em]">{prev.title}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} className="link flex flex-col gap-1.5 text-right text-ink">
            <span className="label text-xs text-faint">
              Next <span className="arrow arrow-next" aria-hidden="true">→</span>
            </span>
            <span className="text-xl font-semibold tracking-[-0.01em]">{next.title}</span>
          </Link>
        </nav>
      </main>
      <SlimFooter variant="project" />
    </>
  );
}
