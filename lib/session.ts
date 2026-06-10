import { cookies } from "next/headers";

const PROFILE_COOKIE = "radarly-profile";
const ADMIN_COOKIE = "radarly-admin";

export async function getProfileId() { return (await cookies()).get(PROFILE_COOKIE)?.value ?? null; }
export async function setProfileId(id: string) { (await cookies()).set(PROFILE_COOKIE, id, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 365, path: "/" }); }
export async function clearProfileId() { (await cookies()).delete(PROFILE_COOKIE); }
export async function hasAdminAccess() { return (await cookies()).get(ADMIN_COOKIE)?.value === process.env.ADMIN_SECRET && Boolean(process.env.ADMIN_SECRET); }
export async function setAdminAccess() { (await cookies()).set(ADMIN_COOKIE, process.env.ADMIN_SECRET ?? "", { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 4, path: "/admin" }); }
