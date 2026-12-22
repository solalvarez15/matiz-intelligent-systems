import { Network, Target, TrendingUp } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/data/projects";

import { ProjectVisual } from "./ProjectVisual";
import { StatusBadge } from "./StatusBadge";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const study = project?.caseStudy;

  return (
    <Dialog open={Boolean(project && study)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-2xl gap-0 overflow-y-auto rounded-2xl border-border bg-card p-5 sm:rounded-2xl sm:p-7">
        {project && study && (
          <>
            <div className="pr-8">
              <StatusBadge tone={project.badgeTone}>{project.badge}</StatusBadge>
              <DialogTitle className="mt-3 text-xl leading-snug font-bold sm:text-2xl">
                {project.title}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted-foreground">
                {project.category ? `${project.client} · ${project.category}` : project.client}
              </DialogDescription>
            </div>

            <ProjectVisual project={project} className="mt-5" />

            {project.gallery && project.gallery.length > 0 && (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {project.gallery.map((shot) => (
                  <li
                    key={shot.src}
                    className="aspect-3/2 overflow-hidden rounded-xl border border-border bg-background"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="size-full object-cover object-top"
                    />
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 space-y-6 text-sm leading-relaxed">
              <section>
                <h4 className="flex items-center gap-2 text-base font-semibold">
                  <Target className="size-4 text-violet" />
                  El Desafío
                </h4>
                <p className="mt-2 text-muted-foreground">{study.challenge}</p>
              </section>

              <section>
                <h4 className="flex items-center gap-2 text-base font-semibold">
                  <Network className="size-4 text-blue" />
                  Arquitectura de la Solución
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {study.architecture.map((step, i) => (
                    <li key={step} className="flex gap-3 text-muted-foreground">
                      <span className="grid size-6 shrink-0 place-items-center rounded-md border border-border bg-secondary text-xs font-semibold text-foreground">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-border bg-secondary px-2 py-1 text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="flex items-center gap-2 text-base font-semibold">
                  <TrendingUp className="size-4 text-cyan" />
                  Impacto / Resultado
                </h4>
                <ul className="mt-3 space-y-2">
                  {study.impact.map((item) => (
                    <li key={item} className="flex gap-3 text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
