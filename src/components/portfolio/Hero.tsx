import { ArrowDown, CalendarCheck } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden px-4 pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div
        aria-hidden
        className="absolute top-10 left-1/2 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute top-40 left-[60%] size-72 rounded-full bg-cyan/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
          Disponible para proyectos y consultorías de automatización
        </span>

        <h1 className="mt-8 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Convierto tareas operativas repetitivas en{" "}
          <span className="text-gradient">sistemas que trabajan solos</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
          Diseño de sistemas, flujos inteligentes con IA y soluciones a medida para equipos y PyMEs
          que quieren dejar de perder horas en procesos manuales.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#proyectos"
            className="bg-gradient-accent shadow-glow inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            Ver Proyectos
            <ArrowDown className="size-4" />
          </a>
          <a
            href="#contacto"
            className="glass inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/50 sm:w-auto"
          >
            <CalendarCheck className="size-4" />
            Agendar consulta
          </a>
        </div>
      </div>
    </section>
  );
}
