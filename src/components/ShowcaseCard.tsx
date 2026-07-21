"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Project } from "@/data/projects";
import { STACK_COLORS, STACK_FALLBACK } from "@/data/stackColors";

type Props = { project: Project };

function CompareTile({
  image,
  label,
  tone,
  className = "",
}: {
  image: { src: string; width: number; height: number; caption?: string };
  label: string;
  tone: "before" | "after";
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden bg-surface-2 ${className}`}
    >
      <Image
        src={image.src}
        alt={image.caption ?? label}
        fill
        sizes="(max-width: 1024px) 50vw, 280px"
        className="object-cover object-left-top"
      />
      <span
        className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
          tone === "before"
            ? "bg-[#f0ded9] text-[#96432f]"
            : "bg-accent-50 text-accent"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

const STATUS_LABEL: Record<NonNullable<Project["status"]>, string> = {
  live: "Live",
  "in-progress": "In progress",
};

export default function ShowcaseCard({ project }: Props) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const outcome = project.outcome?.[0];
  const hasLive = Boolean(project.liveUrl);

  // Whole-card link: a case study takes precedence and opens internally;
  // otherwise fall back to the live site. Interactive bits (the screens rail,
  // the "Visit live site" button) sit above this overlay so they keep working.
  const caseHref = project.slug ? `/work/${project.slug}` : null;
  const cardHref = caseHref ?? project.liveUrl ?? null;

  return (
    <article
      onMouseMove={handleMouseMove}
      className="glow-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
    >
      {cardHref &&
        (caseHref ? (
          <Link
            href={cardHref}
            aria-label={`Read the ${project.title} case study`}
            className="absolute inset-0 z-10"
          />
        ) : (
          <a
            href={cardHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
            className="absolute inset-0 z-10"
          />
        ))}

      {project.compare ? (
        <div className="grid grid-cols-2 border-b border-border">
          <CompareTile
            image={project.compare.before}
            label="Before"
            tone="before"
            className="border-r border-border"
          />
          <CompareTile image={project.compare.after} label="After" tone="after" />
        </div>
      ) : project.screens && project.screens.length > 0 ? (
        <div className="no-scrollbar relative z-20 flex gap-3 overflow-x-auto border-b border-border bg-surface-2 p-4">
          {project.screens.map((shot) => (
            <div
              key={shot.src}
              className="relative h-52 w-[100px] shrink-0 overflow-hidden rounded-xl border border-border bg-surface"
            >
              <Image
                src={shot.src}
                alt={shot.caption ?? project.title}
                fill
                sizes="100px"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-2">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-display text-xl font-medium leading-snug tracking-tight">
            {project.title}
          </h4>
          {project.status && (
            <span
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                project.status === "live"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              {STATUS_LABEL[project.status]}
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted">{project.description}</p>

        {outcome && (
          <p className="flex items-start gap-2 rounded-xl bg-accent-50 px-3.5 py-3 text-sm leading-snug text-accent">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
            {outcome}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              title={tech}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-foreground"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: STACK_COLORS[tech] || STACK_FALLBACK }}
              />
              {tech}
            </span>
          ))}
        </div>

        <div className="relative z-20 flex flex-wrap items-center gap-2 pt-2">
          {project.slug && (
            <Link
              href={`/work/${project.slug}`}
              className="group/btn inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              Read case study
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
          )}
          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Visit live site
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
