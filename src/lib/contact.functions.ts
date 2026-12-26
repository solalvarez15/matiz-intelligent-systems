import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { validateContact, type ContactValues } from "@/lib/contact-validation";

const contactInputSchema = z.object({
  name: z.string(),
  email: z.string(),
  process: z.string(),
  trap: z.string().optional(),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => {
    const input = contactInputSchema.parse(data);
    const values: ContactValues = {
      name: input.name.trim(),
      email: input.email.trim(),
      process: input.process.trim(),
    };

    if (Object.keys(validateContact(values)).length > 0) {
      throw new Error("Revisá los campos del formulario.");
    }

    return { ...values, trap: input.trap?.trim() ?? "" };
  })
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      email: data.email,
      process: data.process,
    });

    if (error) return { ok: false as const };

    // Los bots quedan registrados, pero no generan un correo.
    if (data.trap) return { ok: true as const };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "Nueva consulta desde el portfolio de MATIZ",
        text: `Nombre y apellido: ${data.name}\nEmail: ${data.email}\n\nProceso que quiere automatizar:\n${data.process}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `contact-${id}`,
      },
    );

    return { ok: true as const };
  });
