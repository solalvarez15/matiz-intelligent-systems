import { ArrowUpRight, Lock } from "lucide-react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

import { ProjectVisual } from "./ProjectVisual";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const active = project.status === "published";

  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl p-4 sm:p-5",
        active
          ? "glass transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-glow"
          : "border border-dashed border-foreground/20 bg-card/40",
      )}
    >
      <ProjectVisual project={project} className={active ? "" : "opacity-70"} />

      <div className={cn("mt-5 flex flex-1 flex-col", !active && "opacity-80")}>
        <div className="flex items-start justify-between gap-3">
          <p className="min-w-0 truncate text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {project.client}
          </p>
          <StatusBadge tone={project.badgeTone}>{project.badge}</StatusBadge>
        </div>

        {project.category && (
          <p className="mt-3 w-fit text-xs font-semibold text-gradient">{project.category}</p>
        )}
        <h3
          className={cn(
            "text-lg leading-snug font-bold sm:text-xl",
            project.category ? "mt-1" : "mt-3",
          )}
        >
          {project.title}
        </h3>

        {active && project.problem && project.solution ? (
          <dl className="mt-4 space-y-3 text-sm leading-relaxed">
            <div>
              <dt className="font-semibold text-foreground">Problema</dt>
              <dd className="mt-0.5 text-muted-foreground">{project.problem}</dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">Solución</dt>
              <dd className="mt-0.5 line-clamp-4 text-muted-foreground">{project.solution}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        )}

        {project.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-secondary px-2 py-1 text-xs text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-6">
          {active && project.caseStudy ? (
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-4 py-2.5 text-sm font-semibold transition-colors hover:border-primary/60 hover:bg-accent"
            >
              Ver caso completo
              <ArrowUpRight className="size-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-dashed border-foreground/20 px-4 py-2.5 text-sm font-medium text-muted-foreground"
            >
              <Lock className="size-3.5" />
              En documentación
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
