"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { calculateMatchScore } from "@/lib/matching/scoring";
import { clearProfileId, getProfileId, hasAdminAccess, setAdminAccess, setProfileId } from "@/lib/session";
import { opportunityImportSchema, opportunitySchema, profileSchema, savedUpdateSchema } from "@/lib/validation/schemas";
import { toList } from "@/lib/utils";

const profileFromForm = (form: FormData) => ({
  fullName: String(form.get("fullName")), email: String(form.get("email")), country: String(form.get("country")),
  city: String(form.get("city")), educationLevel: String(form.get("educationLevel")), fieldOfStudy: String(form.get("fieldOfStudy")),
  skills: toList(form.get("skills")), interests: toList(form.get("interests")), preferredCategories: form.getAll("preferredCategories").map(String),
  preferredRegions: toList(form.get("preferredRegions")), careerGoals: String(form.get("careerGoals")), availabilityType: String(form.get("availabilityType")),
  preferredLanguage: String(form.get("preferredLanguage")),
});

export async function saveProfile(form: FormData) {
  const data = profileSchema.parse(profileFromForm(form));
  const id = await getProfileId();
  const profile = id
    ? await prisma.userProfile.update({ where: { id }, data })
    : await prisma.userProfile.upsert({ where: { email: data.email }, update: data, create: data });
  await setProfileId(profile.id);
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function deleteProfile() {
  const id = await getProfileId();
  if (id) await prisma.userProfile.delete({ where: { id } }).catch(() => null);
  await clearProfileId();
  redirect("/");
}

export async function saveOpportunity(id: string) {
  const profileId = await getProfileId();
  if (!profileId) redirect("/onboarding");
  const [profile, opportunity] = await Promise.all([prisma.userProfile.findUniqueOrThrow({ where: { id: profileId } }), prisma.opportunity.findUniqueOrThrow({ where: { id } })]);
  const score = calculateMatchScore(profile, opportunity).score;
  await prisma.savedOpportunity.upsert({ where: { userProfileId_opportunityId: { userProfileId: profileId, opportunityId: id } }, update: { matchScore: score }, create: { userProfileId: profileId, opportunityId: id, matchScore: score } });
  revalidatePath("/saved"); revalidatePath("/dashboard");
}

export async function updateSaved(id: string, form: FormData) {
  const profileId = await getProfileId(); if (!profileId) redirect("/onboarding");
  const data = savedUpdateSchema.parse({ notes: String(form.get("notes") ?? ""), status: String(form.get("status")) });
  await prisma.savedOpportunity.updateMany({ where: { id, userProfileId: profileId }, data });
  revalidatePath("/saved");
}

export async function removeSaved(id: string) {
  const profileId = await getProfileId(); if (!profileId) return;
  await prisma.savedOpportunity.deleteMany({ where: { id, userProfileId: profileId } });
  revalidatePath("/saved"); revalidatePath("/dashboard");
}

export async function unlockAdmin(form: FormData) {
  if (!process.env.ADMIN_SECRET || form.get("secret") !== process.env.ADMIN_SECRET) redirect("/admin/opportunities?error=invalid");
  await setAdminAccess(); redirect("/admin/opportunities");
}

export async function createOpportunity(form: FormData) {
  if (!await hasAdminAccess()) redirect("/admin/opportunities");
  const data = opportunitySchema.parse({
    title: form.get("title"), organization: form.get("organization"), category: form.get("category"), country: form.get("country"),
    region: form.get("region"), opportunityType: form.get("opportunityType"), deadline: form.get("deadline"), description: form.get("description"),
    eligibility: form.get("eligibility"), benefits: form.get("benefits"), applicationUrl: form.get("applicationUrl"), sourceName: form.get("sourceName"),
    sourceUrl: form.get("sourceUrl"), language: form.get("language"), tags: toList(form.get("tags")),
  });
  await prisma.opportunity.upsert({ where: { title_organization: { title: data.title, organization: data.organization } }, update: data, create: data });
  revalidatePath("/opportunities"); redirect("/admin/opportunities?success=created");
}

export async function importOpportunities(form: FormData) {
  if (!await hasAdminAccess()) redirect("/admin/opportunities");
  const entries = opportunityImportSchema.parse(JSON.parse(String(form.get("json"))));
  for (const data of entries) await prisma.opportunity.upsert({ where: { title_organization: { title: data.title, organization: data.organization } }, update: {}, create: data });
  revalidatePath("/opportunities"); redirect(`/admin/opportunities?success=imported-${entries.length}`);
}
