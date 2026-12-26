import { Menu, X } from "lucide-react";
import { useState } from "react";

import matizSymbol from "@/assets/matiz-symbol.png.asset.json";
import { site } from "@/data/site";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#stack", label: "Stack" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <nav className="glass mx-auto max-w-5xl rounded-2xl px-4 py-2.5 sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-2.5 font-bold tracking-[0.18em]">
            <img
              src={matizSymbol.url}
              alt=""
              width={611}
              height={390}
              fetchPriority="high"
              className="h-7 w-11 shrink-0 object-contain"
            />
            {site.brand}
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contacto"
              className="bg-gradient-accent rounded-xl px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Hablemos
            </a>
            <button
              type="button"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-xl border border-border text-muted-foreground md:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-2 flex flex-col border-t border-border pt-2 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
