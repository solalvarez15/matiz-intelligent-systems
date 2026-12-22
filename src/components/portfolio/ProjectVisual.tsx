import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Contenedor de aspecto fijo: imagen del proyecto o ícono de "slot en desarrollo". */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  const Icon = project.icon;

  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-xl border border-border bg-background",
        !project.image && "border-dashed border-foreground/15",
        className,
      )}
    >
      {project.image ? (
        <img
          src={project.image.src}
          alt={project.image.alt}
          loading="lazy"
          className={cn(
            "size-full transition-transform duration-500 group-hover:scale-[1.03]",
            project.image.fit === "contain" ? "object-contain p-3" : "object-cover object-top",
          )}
        />
      ) : (
        <div className="grid size-full place-items-center">
          <div className="grid size-16 place-items-center rounded-2xl border border-dashed border-foreground/25 text-muted-foreground">
            {Icon ? <Icon className="size-7" strokeWidth={1.5} /> : null}
          </div>
        </div>
      )}
    </div>
  );
}
