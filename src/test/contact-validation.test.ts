import { describe, expect, it } from "vitest";

import { validateContact } from "@/lib/contact-validation";

describe("validateContact", () => {
  it("accepts a complete, valid message", () => {
    expect(
      validateContact({
        name: "Ana",
        email: "ana@empresa.com",
        process: "Quiero automatizar la carga de pedidos.",
      }),
    ).toEqual({});
  });

  it("requires name, a valid email and a description of the process", () => {
    const errors = validateContact({ name: " ", email: "ana@", process: "corto" });
    expect(Object.keys(errors).sort()).toEqual(["email", "name", "process"]);
  });
});
