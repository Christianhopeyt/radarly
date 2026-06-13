"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { calculateMatchScore } from "@/lib/matching/scoring";
import { clearProfileId, getProfileId, hasAdminAccess, setAdminAccess, setProfileId } from "@/lib/session";
import { ingestionSourceSchema, opportunitySchema, profileSchema, savedUpdateSchema } from "@/lib/validation/schemas";
import { toList } from "@/lib/utils";
import { runIngestion } from "@/lib/ingestion/opportunity-ingestion-service";
import { createDeadlineAlerts } from "@/lib/notifications/service";

const profileFromForm = (form: FormData) => ({
  fullName: String(form.get("fullName")), email: String(form.get("email")), country: String(form.get("country")),
  city: String(form.get("city")), educationLevel: String(form.get("educationLevel")), fieldOfStudy: String(form.get("fieldOfStudy")),
  skills: toList(form.get("skills")), interests: toList(form.get("interests")), preferredCategories: form.getAll("preferredCategories").map(String),
  preferredRegions: toList(form.get("preferredRegions")), careerGoals: String(form.get("careerGoals")), availabilityType: String(form.get("availabilityType")),
  preferredLanguage: String(form.get("preferredLanguage")),
});

export type ProfileActionState = { errors?: Record<string, string[]>; message?: string };
export async function saveProfile(_: ProfileActionState, form: FormData): Promise<ProfileActionState> {
  const parsed = profileSchema.safeParse(profileFromForm(form));
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors, message: "Review the highlighted profile fields." };
  const data = parsed.data;
  const id = await getProfileId();
  const profile = id
    ? await prisma.userProfile.update({ where: { id }, data })
    : await prisma.userProfile.upsert({ where: { email: data.email }, update: data, create: data });
  await setProfileId(profile.id);
  revalidatePath("/", "layout");
  redirect(`/dashboard?success=${id ? "profile-updated" : "profile-created"}`);
}

export async function deleteProfile() {
  const id = await getProfileId();
  if (id) await prisma.userProfile.delete({ where: { id } }).catch(() => null);
  await clearProfileId();
  redirect("/?success=profile-deleted");
}

export async function saveOpportunity(id: string) {
  const profileId = await getProfileId();
  if (!profileId) redirect("/onboarding");
  const [profile, opportunity] = await Promise.all([prisma.userProfile.findUniqueOrThrow({ where: { id: profileId } }), prisma.opportunity.findUniqueOrThrow({ where: { id } })]);
  const score = calculateMatchScore(profile, opportunity).score;
  await prisma.savedOpportunity.upsert({ where: { userProfileId_opportunityId: { userProfileId: profileId, opportunityId: id } }, update: { matchScore: score }, create: { userProfileId: profileId, opportunityId: id, matchScore: score } });
  await prisma.notification.upsert({ where: { dedupeKey: `Saved opportunity update:${profileId}:${id}` }, update: { readAt: null, createdAt: new Date() }, create: { userProfileId: profileId, opportunityId: id, type: "Saved opportunity update", title: `Saved: ${opportunity.title}`, message: "This opportunity is now in your shortlist.", matchScore: score, dedupeKey: `Saved opportunity update:${profileId}:${id}` } });
  revalidatePath("/saved"); revalidatePath("/dashboard");
}

export async function updateSaved(id: string, form: FormData) {
  const profileId = await getProfileId(); if (!profileId) redirect("/onboarding");
  const data = savedUpdateSchema.parse({ notes: String(form.get("notes") ?? ""), status: String(form.get("status")) });
  await prisma.savedOpportunity.updateMany({ where: { id, userProfileId: profileId }, data });
  const saved = await prisma.savedOpportunity.findFirst({ where: { id, userProfileId: profileId }, include: { opportunity: true } });
  if (saved) await prisma.notification.upsert({ where: { dedupeKey: `Saved status:${profileId}:${saved.opportunityId}:${data.status}` }, update: {}, create: { userProfileId: profileId, opportunityId: saved.opportunityId, type: "Saved opportunity update", title: `${saved.opportunity.title}: ${data.status}`, message: "Your saved opportunity status was updated.", matchScore: saved.matchScore, dedupeKey: `Saved status:${profileId}:${saved.opportunityId}:${data.status}` } });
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
  const startedAt = new Date(); const errors: string[] = []; let imported = 0; let duplicates = 0;
  let raw: unknown;
  try { raw = JSON.parse(String(form.get("json"))); } catch { redirect("/admin/opportunities?error=invalid-json"); }
  if (!Array.isArray(raw)) redirect("/admin/opportunities?error=json-must-be-array");
  for (const [index, item] of raw.entries()) {
    const parsed = opportunitySchema.safeParse(item);
    if (!parsed.success) { errors.push(`Entry ${index + 1}: ${parsed.error.issues.map(issue => `${issue.path.join(".")}: ${issue.message}`).join(", ")}`); continue; }
    const existing = await prisma.opportunity.findUnique({ where: { title_organization: { title: parsed.data.title, organization: parsed.data.organization } } });
    if (existing) { duplicates++; continue; }
    await prisma.opportunity.create({ data: parsed.data }); imported++;
  }
  await prisma.ingestionLog.create({ data: { sourceName: "Manual JSON import", sourceUrl: "manual://json-import", startedAt, finishedAt: new Date(), status: errors.length ? imported ? "partial" : "failed" : "success", importedCount: imported, failedCount: errors.length, duplicateCount: duplicates, skippedCount: 0, errorMessages: errors.slice(0,30) } });
  revalidatePath("/opportunities"); redirect(`/admin/opportunities?success=imported-${imported}&failed=${errors.length}&duplicates=${duplicates}`);
}

export async function createIngestionSource(form: FormData) {
  if (!await hasAdminAccess()) redirect("/admin/opportunities");
  const parsed = ingestionSourceSchema.safeParse({
    name: form.get("name"), type: form.get("type"), url: form.get("url"), categoryFocus: form.get("categoryFocus") || undefined,
    regionFocus: form.get("regionFocus") || undefined, enabled: true, fetchInterval: form.get("fetchInterval"), notes: form.get("notes") || "",
  });
  if (!parsed.success) redirect(`/admin/ingestion?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "invalid-source")}`);
  const data = parsed.data;
  await prisma.ingestionSource.upsert({ where: { url: data.url }, update: data, create: data });
  revalidatePath("/admin/ingestion"); redirect("/admin/ingestion?success=source-added");
}

export async function toggleIngestionSource(id: string, enabled: boolean) {
  if (!await hasAdminAccess()) redirect("/admin/opportunities");
  await prisma.ingestionSource.update({ where: { id }, data: { enabled } });
  revalidatePath("/admin/ingestion");
}

export async function triggerIngestion(sourceId?: string) {
  if (!await hasAdminAccess()) redirect("/admin/opportunities");
  const results = await runIngestion(sourceId);
  await createDeadlineAlerts();
  revalidatePath("/admin/ingestion"); revalidatePath("/opportunities"); revalidatePath("/dashboard");
  const failed = results.reduce((sum, item) => sum + item.failed, 0);
  redirect(`/admin/ingestion?success=${failed ? "ingestion-partial" : "ingestion-completed"}`);
}

export async function markNotificationRead(id: string) {
  const profileId = await getProfileId(); if (!profileId) return;
  await prisma.notification.updateMany({ where: { id, userProfileId: profileId }, data: { readAt: new Date() } });
  revalidatePath("/", "layout");
}
