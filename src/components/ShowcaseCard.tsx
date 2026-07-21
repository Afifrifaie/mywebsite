"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { Project } from "@/data/projects";
import { STACK_COLORS, STACK_FALLBACK } from "@/data/stackColors";

type Props = { project: Project };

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

  return (
    <article
      onMouseMove={handleMouseMove}
      className="glow-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-2">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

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

        <div className="flex flex-wrap items-center gap-2 pt-2">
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
