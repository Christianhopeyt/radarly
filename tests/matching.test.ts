import { describe, expect, it } from "vitest";
import { calculateMatchScore, getDeadlineStatus, getMatchBadge } from "@/lib/matching/scoring";
import type { OpportunityInput, ProfileInput } from "@/lib/types";

const profile: ProfileInput = { fullName:"Ada Test",email:"ada@example.com",country:"Cameroon",city:"Douala",educationLevel:"Undergraduate",fieldOfStudy:"software engineering",skills:["React","Python","AI"],interests:["artificial intelligence"],preferredCategories:["Internships"],preferredRegions:["Africa","Remote"],careerGoals:"Build useful artificial intelligence products",availabilityType:"Remote",preferredLanguage:"English" };
const opportunity: OpportunityInput = { title:"Remote AI Internship",organization:"Demo Lab",category:"Internships",country:"Remote",region:"Remote",opportunityType:"Remote",deadline:"2027-01-01",description:"Build artificial intelligence products with React and Python.",eligibility:"Open to undergraduate students.",benefits:"Mentorship",applicationUrl:"https://example.com",sourceName:"Demo Data",sourceUrl:"https://example.com",language:"English",tags:["React","Python","artificial intelligence"] };

describe("matching", () => {
  it("awards a strong score for aligned profiles", () => expect(calculateMatchScore(profile, opportunity, new Date("2026-01-01")).score).toBeGreaterThanOrEqual(80));
  it("labels match bands", () => { expect(getMatchBadge(80)).toBe("Strong match"); expect(getMatchBadge(39)).toBe("Low match"); });
  it("detects deadline states", () => { expect(getDeadlineStatus("2026-01-01", new Date("2026-01-02")).label).toBe("Deadline passed"); expect(getDeadlineStatus("2026-01-07", new Date("2026-01-02")).label).toBe("Deadline soon"); });
});
