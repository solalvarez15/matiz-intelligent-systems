import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";
import { submitContact } from "@/lib/contact.functions";
import {
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact-validation";
import { cn } from "@/lib/utils";

const empty: ContactValues = { name: "", email: "", process: "" };
type Status = "idle" | "sending" | "sent" | "error";

// Clave de https://web3forms.com (llega por correo a matiz.consultas@gmail.com)
const WEB3FORMS_KEY = "9c1ef352-0183-4698-9290-fa348e48c28f";

// Aviso por correo. Si falla, la consulta igual queda guardada en la base de datos.
async function notifyByEmail({ name, email, process }: ContactValues) {
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: "Nueva consulta desde la web MATIZ",
        name,
        email,
        message: process,
      }),
    });
    const data = await res.json();
    if (!data.success) console.error("No se pudo enviar el aviso:", data.message);
  } catch (error) {
    console.error("No se pudo enviar el aviso:", error);
  }
}

export function Contact() {
  const id = useId();
  const [values, setValues] = useState<ContactValues>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactValues, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [trap, setTrap] = useState("");
  const submit = useServerFn(submitContact);
  const contactMutation = useMutation({
    mutationFn: submit,
    onSuccess: (result, variables) => {
      if (!result.ok) {
        setStatus("error");
        return;
      }
      const data = variables?.data as (ContactValues & { trap: string }) | undefined;
      if (data && !data.trap) void notifyByEmail(data);
      setStatus("sent");
      setValues(empty);
      setTouched({});
      setTrap("");
    },
    onError: () => setStatus("error"),
  });

  const errors: ContactErrors = validateContact(values);
  const show = (field: keyof ContactValues) => (touched[field] ? errors[field] : undefined);

  const field = (name: keyof ContactValues) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    disabled: status === "sending",
    "aria-invalid": Boolean(show(name)),
    "aria-describedby": show(name) ? `${id}-${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) =>
      setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [name]: true })),
    className: cn(
      "border-input bg-background/60",
      show(name) && "border-destructive focus-visible:ring-destructive",
      touched[name] && !errors[name] && "border-success/50",
    ),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, process: true });
    if (Object.keys(errors).length > 0) return;
    setStatus("sending");
    contactMutation.mutate({ data: { ...values, trap } });
  }

  return (
    <section id="contacto" className="relative overflow-hidden px-4 py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 h-80 w-[640px] max-w-full -translate-x-1/2 rounded-full bg-blue/15 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-gradient inline-block text-xs font-bold tracking-[0.2em] uppercase">
            Contacto
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
            ¿Qué proceso te está robando horas?
          </h2>
          <p className="mt-5 max-w-md text-pretty text-muted-foreground">
            Contame qué querés automatizar y te respondo con una primera idea de cómo resolverlo.
            Sin compromiso.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex w-fit items-center gap-2.5 text-sm font-medium transition-colors hover:text-violet"
            >
              <span className="glass grid size-9 place-items-center rounded-xl">
                <Mail className="size-4" />
              </span>
              {site.email}
            </a>
            <div className="flex flex-wrap gap-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="glass rounded-xl px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 sm:p-8">
          {status === "sent" ? (
            <div role="status" className="flex h-full min-h-80 flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-12 text-success" strokeWidth={1.5} />
              <h3 className="mt-4 text-xl font-bold">¡Mensaje enviado!</h3>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                Gracias por escribir. Te voy a responder a la brevedad.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-xl border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/50"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              {status === "error" ? (
                <p role="alert" className="rounded-xl border border-destructive/40 px-4 py-3 text-sm text-destructive">
                  No pudimos guardar tu mensaje. Probá de nuevo o escribinos por email.
                </p>
              ) : null}
              <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
                <Label htmlFor={`${id}-website`}>Sitio web</Label>
                <Input
                  id={`${id}-website`}
                  name="website"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`${id}-name`}>Nombre</Label>
                <Input {...field("name")} autoComplete="name" placeholder="Tu nombre" />
                <FieldError id={`${id}-name-error`} message={show("name")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`${id}-email`}>Email</Label>
                <Input
                  {...field("email")}
                  type="email"
                  autoComplete="email"
                  placeholder="vos@empresa.com"
                />
                <FieldError id={`${id}-email-error`} message={show("email")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor={`${id}-process`}>¿Qué proceso querés automatizar?</Label>
                <Textarea
                  {...field("process")}
                  rows={5}
                  placeholder="Ej: cargamos los pedidos a mano en una planilla y perdemos dos horas por día…"
                />
                <FieldError id={`${id}-process-error`} message={show("process")} />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-gradient-accent inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Enviando…
                  </>
                ) : (
                  <>
                    <Send className="size-4" />
                    Enviar mensaje
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} className="text-xs text-destructive">
      {message}
    </p>
  );
}
