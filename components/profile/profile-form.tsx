"use client";
import { AVAILABILITY, CATEGORIES, EDUCATION_LEVELS } from "@/lib/constants";
import { saveProfile, type ProfileActionState } from "@/app/actions";
import type { ProfileInput } from "@/lib/types";
import { useActionState } from "react";

export function ProfileForm({ profile }: { profile?: ProfileInput | null }) {
  const [state, action, pending] = useActionState<ProfileActionState, FormData>(saveProfile, {});
  const value = (key: keyof ProfileInput) => Array.isArray(profile?.[key]) ? (profile?.[key] as string[]).join(", ") : String(profile?.[key] ?? "");
  const error = (key: string) => state.errors?.[key]?.[0] ? <span role="alert" className="text-xs font-normal text-red-700">{state.errors[key][0]}</span> : null;
  return (
    <form action={action} className="card grid gap-5 p-5 md:grid-cols-2 md:p-8">
      {state.message && <p role="alert" className="rounded-xl bg-[#fff1f1] p-3 text-sm text-red-700 md:col-span-2">{state.message}</p>}
      <label className="label">Full name<input className="input" name="fullName" required defaultValue={value("fullName")} />{error("fullName")}</label>
      <label className="label">Email<input className="input" name="email" type="email" required defaultValue={value("email")} />{error("email")}</label>
      <label className="label">Country<input className="input" name="country" required defaultValue={value("country")} />{error("country")}</label>
      <label className="label">City<input className="input" name="city" required defaultValue={value("city")} />{error("city")}</label>
      <label className="label">Education level<select className="input" name="educationLevel" defaultValue={value("educationLevel") || "Undergraduate"}>{EDUCATION_LEVELS.map(x => <option key={x}>{x}</option>)}</select>{error("educationLevel")}</label>
      <label className="label">Field of study<input className="input" name="fieldOfStudy" required defaultValue={value("fieldOfStudy")} />{error("fieldOfStudy")}</label>
      <label className="label">Skills <span className="muted font-normal">Comma separated</span><input className="input" name="skills" required defaultValue={value("skills")} placeholder="Python, design, writing" />{error("skills")}</label>
      <label className="label">Interests <span className="muted font-normal">Comma separated</span><input className="input" name="interests" required defaultValue={value("interests")} placeholder="AI, climate, entrepreneurship" />{error("interests")}</label>
      <fieldset className="grid gap-3 md:col-span-2"><legend className="label mb-2">Preferred opportunity categories</legend><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{CATEGORIES.map(x => <label key={x} className="flex items-center gap-2 text-sm"><input type="checkbox" name="preferredCategories" value={x} defaultChecked={profile?.preferredCategories?.includes(x)} />{x}</label>)}</div></fieldset>
      <label className="label">Preferred countries or regions<input className="input" name="preferredRegions" required defaultValue={value("preferredRegions")} placeholder="Cameroon, Africa, Remote" /></label>
      <label className="label">Availability type<select className="input" name="availabilityType" defaultValue={value("availabilityType") || "Remote"}>{AVAILABILITY.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="label md:col-span-2">Career goals<textarea className="input min-h-28" name="careerGoals" required defaultValue={value("careerGoals")} placeholder="Describe what you want to learn or achieve next." />{error("careerGoals")}</label>
      <label className="label">Preferred language<select className="input" name="preferredLanguage" defaultValue={value("preferredLanguage") || "English"}><option>English</option><option>French</option></select></label>
      <div className="flex items-end"><button disabled={pending} className="btn btn-primary w-full" type="submit">{pending ? "Saving profile..." : profile ? "Update profile" : "Create profile and see matches"}</button></div>
    </form>
  );
}
