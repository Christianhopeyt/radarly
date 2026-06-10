import { describe, expect, it } from "vitest";
import { opportunityImportSchema } from "@/lib/validation/schemas";

describe("opportunity import validation", () => {
  it("rejects incomplete entries", () => expect(() => opportunityImportSchema.parse([{ title: "Too little" }])).toThrow());
});
