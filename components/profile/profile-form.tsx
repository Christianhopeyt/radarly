import { AVAILABILITY, CATEGORIES, EDUCATION_LEVELS } from "@/lib/constants";
import { saveProfile } from "@/app/actions";
import type { ProfileInput } from "@/lib/types";

export function ProfileForm({ profile }: { profile?: ProfileInput | null }) {
  const value = (key: keyof ProfileInput) => Array.isArray(profile?.[key]) ? (profile?.[key] as string[]).join(", ") : String(profile?.[key] ?? "");
  return (
    <form action={saveProfile} className="card grid gap-5 p-5 md:grid-cols-2 md:p-8">
      <label className="label">Full name<input className="input" name="fullName" required defaultValue={value("fullName")} /></label>
      <label className="label">Email<input className="input" name="email" type="email" required defaultValue={value("email")} /></label>
      <label className="label">Country<input className="input" name="country" required defaultValue={value("country")} /></label>
      <label className="label">City<input className="input" name="city" required defaultValue={value("city")} /></label>
      <label className="label">Education level<select className="input" name="educationLevel" defaultValue={value("educationLevel") || "Undergraduate"}>{EDUCATION_LEVELS.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="label">Field of study<input className="input" name="fieldOfStudy" required defaultValue={value("fieldOfStudy")} /></label>
      <label className="label">Skills <span className="muted font-normal">Comma separated</span><input className="input" name="skills" required defaultValue={value("skills")} placeholder="Python, design, writing" /></label>
      <label className="label">Interests <span className="muted font-normal">Comma separated</span><input className="input" name="interests" required defaultValue={value("interests")} placeholder="AI, climate, entrepreneurship" /></label>
      <fieldset className="grid gap-3 md:col-span-2"><legend className="label mb-2">Preferred opportunity categories</legend><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{CATEGORIES.map(x => <label key={x} className="flex items-center gap-2 text-sm"><input type="checkbox" name="preferredCategories" value={x} defaultChecked={profile?.preferredCategories?.includes(x)} />{x}</label>)}</div></fieldset>
      <label className="label">Preferred countries or regions<input className="input" name="preferredRegions" required defaultValue={value("preferredRegions")} placeholder="Cameroon, Africa, Remote" /></label>
      <label className="label">Availability type<select className="input" name="availabilityType" defaultValue={value("availabilityType") || "Remote"}>{AVAILABILITY.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="label md:col-span-2">Career goals<textarea className="input min-h-28" name="careerGoals" required defaultValue={value("careerGoals")} placeholder="Describe what you want to learn or achieve next." /></label>
      <label className="label">Preferred language<select className="input" name="preferredLanguage" defaultValue={value("preferredLanguage") || "English"}><option>English</option><option>French</option></select></label>
      <div className="flex items-end"><button className="btn btn-primary w-full" type="submit">{profile ? "Update profile" : "Create profile and see matches"}</button></div>
    </form>
  );
}
