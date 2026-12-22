import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Blocks,
  Braces,
  CodeXml,
  Database,
  FileCode2,
  Paintbrush,
  Sheet,
  Sparkles,
  Wind,
  Workflow,
} from "lucide-react";

import { SectionHeading } from "./SectionHeading";

const groups: { title: string; items: { name: string; icon: LucideIcon }[] }[] = [
  {
    title: "Automatización & IA",
    items: [
      { name: "n8n", icon: Workflow },
      { name: "Make", icon: Blocks },
      { name: "Google Apps Script", icon: FileCode2 },
      { name: "Gemini API", icon: Sparkles },
    ],
  },
  {
    title: "Desarrollo Web",
    items: [
      { name: "React", icon: Atom },
      { name: "TypeScript", icon: Braces },
      { name: "HTML5", icon: CodeXml },
      { name: "CSS3", icon: Paintbrush },
      { name: "Tailwind", icon: Wind },
    ],
  },
  {
    title: "Datos",
    items: [
      { name: "SQL / MySQL", icon: Database },
      { name: "Google Sheets", icon: Sheet },
    ],
  },
];

export function Stack() {
  return (
    <section id="stack" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Stack"
          title="Las herramientas detrás de cada flujo"
          description="Elijo la tecnología según el problema, no al revés."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title} className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                {group.title}
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {group.items.map(({ name, icon: Icon }) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-3 py-3 text-sm font-medium transition-colors hover:border-primary/40"
                  >
                    <Icon className="size-4 shrink-0 text-violet" />
                    <span className="min-w-0">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
