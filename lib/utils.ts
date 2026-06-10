import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
export const toList = (value: FormDataEntryValue | null) => String(value ?? "").split(",").map((item) => item.trim()).filter(Boolean);
export const formatDate = (value: Date | string) => new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(value));
export const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
export const words = (value: string) => new Set(normalize(value).split(" ").filter((word) => word.length > 2));
