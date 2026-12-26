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

    return { ok: true as const };
  });
