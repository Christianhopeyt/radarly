import { deleteProfile } from "@/app/actions";
import { ProfileForm } from "@/components/profile/profile-form";
import { getCurrentProfile } from "@/lib/data";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
export const dynamic = "force-dynamic";
export default async function ProfilePage() { const profile = await getCurrentProfile(); return <section className="shell py-12"><p className="eyebrow">Profile</p><h1 className="section-title mt-3">{profile ? "Keep your radar accurate." : "Create your profile."}</h1><p className="muted mb-8 mt-3">Update your skills, goals, categories, and regions whenever your priorities change.</p><ProfileForm profile={profile} />{profile && <form action={deleteProfile} className="mt-6"><ConfirmSubmit className="btn text-sm text-red-700" message="Delete your profile, saved opportunities, and alerts? This cannot be undone.">Delete profile and saved opportunities</ConfirmSubmit></form>}</section>; }
