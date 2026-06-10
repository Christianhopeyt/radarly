import { z } from "zod";
import { AVAILABILITY, CATEGORIES, EDUCATION_LEVELS, SAVE_STATUSES } from "@/lib/constants";

const stringList = z.array(z.string().trim().min(1)).min(1);
export const profileSchema = z.object({
  fullName: z.string().trim().min(2), email: z.string().email(), country: z.string().trim().min(2),
  city: z.string().trim().min(2), educationLevel: z.enum(EDUCATION_LEVELS as [string, ...string[]]),
  fieldOfStudy: z.string().trim().min(2), skills: stringList, interests: stringList,
  preferredCategories: z.array(z.enum(CATEGORIES as [string, ...string[]])).min(1), preferredRegions: stringList,
  careerGoals: z.string().trim().min(10), availabilityType: z.enum(AVAILABILITY as [string, ...string[]]),
  preferredLanguage: z.enum(["English", "French"]),
});

export const opportunitySchema = z.object({
  title: z.string().trim().min(3), organization: z.string().trim().min(2),
  category: z.enum(CATEGORIES as [string, ...string[]]), country: z.string().trim().min(2),
  region: z.string().trim().min(2), opportunityType: z.enum(AVAILABILITY as [string, ...string[]]),
  deadline: z.coerce.date(), description: z.string().trim().min(20), eligibility: z.string().trim().min(10),
  benefits: z.string().trim().min(5), applicationUrl: z.string().url(), sourceName: z.string().trim().min(2),
  sourceUrl: z.string().url(), language: z.enum(["English", "French"]), tags: stringList,
});

export const savedUpdateSchema = z.object({
  notes: z.string().max(2000), status: z.enum(SAVE_STATUSES as [string, ...string[]]),
});

export const opportunityImportSchema = z.array(opportunitySchema).min(1).max(100);
