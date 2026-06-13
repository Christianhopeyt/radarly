import type { OpportunityInput, ProfileInput, ScoreData } from "@/lib/types";
import { normalize, words } from "@/lib/utils";

const overlaps = (left: string[], right: string[]) => {
  const rightSet = new Set(right.map(normalize));
  return left.map(normalize).filter((item) => rightSet.has(item));
};

export function getDeadlineStatus(deadline: Date | string | null, now = new Date()) {
  if (!deadline) return { label: "Deadline unknown", level: "unknown", days: null };
  const days = Math.ceil((new Date(deadline).getTime() - now.getTime()) / 86_400_000);
  if (days < 0) return { label: "Deadline passed", level: "closed", days };
  if (days <= 7) return { label: "Deadline soon", level: "urgent", days };
  if (days <= 30) return { label: "Apply soon", level: "soon", days };
  return { label: "Open", level: "open", days };
}

export function getMatchBadge(score: number) {
  if (score >= 80) return "Strong match";
  if (score >= 60) return "Good match";
  if (score >= 40) return "Moderate match";
  return "Low match";
}

export function calculateMatchScore(profile: ProfileInput, opportunity: OpportunityInput, now = new Date()): ScoreData {
  let score = 0;
  const matchedFactors: string[] = [];
  const weakFactors: string[] = [];
  const warnings: string[] = [];
  const corpus = `${opportunity.title} ${opportunity.description} ${opportunity.eligibility} ${opportunity.tags.join(" ")}`.toLowerCase();

  if (profile.preferredCategories.map(normalize).includes(normalize(opportunity.category))) { score += 15; matchedFactors.push("Preferred category"); }
  else weakFactors.push("Category is outside your stated preferences");

  const skillHits = profile.skills.filter((skill) => corpus.includes(skill.toLowerCase()));
  const skillPoints = Math.min(25, skillHits.length * 7);
  score += skillPoints;
  if (skillHits.length) matchedFactors.push(`Relevant skills: ${skillHits.join(", ")}`);
  else weakFactors.push("No direct skill and tag overlap found");

  if (corpus.includes(profile.fieldOfStudy.toLowerCase()) || overlaps(profile.interests, opportunity.tags).length) { score += 15; matchedFactors.push("Field or interests align"); }
  else weakFactors.push("Field of study is not directly mentioned");

  const regions = profile.preferredRegions.map(normalize);
  if (regions.some((r) => [normalize(opportunity.country), normalize(opportunity.region), "global", "remote"].includes(r)) || ["global", "remote"].includes(normalize(opportunity.region))) { score += 10; matchedFactors.push("Location preference aligns"); }
  else weakFactors.push("Location may be outside your preferences");

  if (normalize(profile.availabilityType) === normalize(opportunity.opportunityType) || opportunity.opportunityType === "International") { score += 10; matchedFactors.push("Availability type aligns"); }
  else weakFactors.push("Opportunity type differs from your availability");

  const education = profile.educationLevel.toLowerCase();
  if (opportunity.eligibility.toLowerCase().includes(education) || opportunity.eligibility.toLowerCase().includes("any") || opportunity.eligibility.toLowerCase().includes("student") || opportunity.eligibility.toLowerCase().includes("professional")) { score += 10; matchedFactors.push("Education level appears compatible"); }
  else weakFactors.push("Confirm education-level eligibility");

  const goalWords = words(profile.careerGoals);
  const goalHits = [...goalWords].filter((word) => corpus.includes(word));
  if (goalHits.length) { score += Math.min(10, goalHits.length * 3); matchedFactors.push("Career goals share relevant keywords"); }
  else weakFactors.push("Career-goal alignment is unclear");

  const deadline = getDeadlineStatus(opportunity.deadline, now);
  if (deadline.level !== "closed" && deadline.level !== "unknown") score += 5;
  if (deadline.level !== "open") warnings.push(deadline.label);
  return { score: Math.min(100, score), matchedFactors, weakFactors, warnings };
}
