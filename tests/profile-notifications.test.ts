import { describe, expect, it } from "vitest";
import { profileSchema } from "@/lib/validation/schemas";
import { savedOpportunityKey, shouldCreateStrongMatchAlert } from "@/lib/notifications/rules";
describe("profile and alert rules", () => {
  it("validates profile creation", () => expect(profileSchema.safeParse({fullName:"A"}).success).toBe(false));
  it("creates alerts only for strong matches", () => { expect(shouldCreateStrongMatchAlert(80)).toBe(true); expect(shouldCreateStrongMatchAlert(79)).toBe(false); });
  it("uses a stable duplicate-save identity", () => expect(savedOpportunityKey("user","opportunity")).toBe("user:opportunity"));
});
