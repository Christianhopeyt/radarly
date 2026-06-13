export type ProfileInput = {
  fullName: string; email: string; country: string; city: string; educationLevel: string;
  fieldOfStudy: string; skills: string[]; interests: string[]; preferredCategories: string[];
  preferredRegions: string[]; careerGoals: string; availabilityType: string; preferredLanguage: string;
};

export type OpportunityInput = {
  id?: string; title: string; organization: string; category: string; country: string; region: string;
  opportunityType: string; deadline: Date | string | null; description: string; eligibility: string; benefits: string;
  applicationUrl: string; sourceName: string; sourceUrl: string; language: string; tags: string[];
};

export type ScoreData = {
  score: number; matchedFactors: string[]; weakFactors: string[]; warnings: string[];
};

export type MatchExplanation = {
  summary: string; whyItMatches: string[]; possibleGaps: string[]; nextSteps: string[]; applicationChecklist: string[];
};
