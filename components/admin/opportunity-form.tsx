"use client";
import { useState } from "react";
import { createOpportunity } from "@/app/actions";
import { AVAILABILITY, CATEGORIES } from "@/lib/constants";

type Fields = Record<string, string>;
export function OpportunityForm() {
  const [fields, setFields] = useState<Fields>({}); const [raw, setRaw] = useState(""); const [message, setMessage] = useState("");
  const set = (name: string, value: string) => setFields(old => ({ ...old, [name]: value }));
  async function extract() {
    setMessage("Extracting...");
    try { const res = await fetch("/api/admin/parse", { method: "POST", headers: {"content-type":"application/json"}, body: JSON.stringify({ raw }) }); const json = await res.json(); if (!res.ok) throw new Error(json.error); setFields(Object.fromEntries(Object.entries(json).map(([k,v]) => [k, Array.isArray(v) ? v.join(", ") : String(v ?? "")]))); setMessage("Fields extracted. Review every detail before saving."); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Gemini extraction is unavailable."); }
  }
  const input = (name: string, label: string, type="text") => <label className="label">{label}<input className="input" name={name} type={type} required value={fields[name] ?? ""} onChange={e => set(name,e.target.value)}/></label>;
  return <div className="grid gap-6"><div className="card p-5"><label className="label">Paste raw opportunity text<textarea className="input min-h-32" value={raw} onChange={e=>setRaw(e.target.value)} /></label><button type="button" onClick={extract} className="btn btn-soft mt-3">Extract with AI</button>{message && <p className="muted mt-3 text-sm">{message}</p>}</div><form action={createOpportunity} className="card grid gap-4 p-5 md:grid-cols-2">{input("title","Title")}{input("organization","Organization")}<label className="label">Category<select className="input" name="category" value={fields.category ?? CATEGORIES[0]} onChange={e=>set("category",e.target.value)}>{CATEGORIES.map(x=><option key={x}>{x}</option>)}</select></label>{input("country","Country")}{input("region","Region")}<label className="label">Opportunity type<select className="input" name="opportunityType" value={fields.opportunityType ?? AVAILABILITY[0]} onChange={e=>set("opportunityType",e.target.value)}>{AVAILABILITY.map(x=><option key={x}>{x}</option>)}</select></label>{input("deadline","Deadline","date")}{input("tags","Tags (comma separated)")}{["description","eligibility","benefits"].map(name=><label className="label md:col-span-2" key={name}>{name[0].toUpperCase()+name.slice(1)}<textarea className="input min-h-24" name={name} required value={fields[name] ?? ""} onChange={e=>set(name,e.target.value)}/></label>)}{input("applicationUrl","Application URL","url")}{input("sourceName","Source name")}{input("sourceUrl","Source URL","url")}<label className="label">Language<select className="input" name="language" value={fields.language ?? "English"} onChange={e=>set("language",e.target.value)}><option>English</option><option>French</option></select></label><div className="flex items-end"><button className="btn btn-primary w-full">Review complete · Save opportunity</button></div></form></div>;
}
