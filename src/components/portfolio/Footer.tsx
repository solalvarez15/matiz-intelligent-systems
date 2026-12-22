import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>
          <span className="font-bold tracking-[0.18em] text-foreground">{site.brand}</span> ·
          Automatización con IA y desarrollo de sistemas
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {s.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
