"use client";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { OpportunityInput } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";
import { getDeadlineStatus } from "@/lib/matching/scoring";
import { OpportunityCard } from "./opportunity-card";

const PAGE_SIZE = 12;
export function OpportunityExplorer({ opportunities }: { opportunities: (OpportunityInput & { id: string })[] }) {
  const router = useRouter(); const pathname = usePathname(); const params = useSearchParams();
  const get = (key: string) => params.get(key) ?? "";
  const set = (key: string, value: string) => { const next = new URLSearchParams(params); value ? next.set(key,value) : next.delete(key); if (key !== "page") next.delete("page"); router.replace(`${pathname}?${next}`); };
  const countries = [...new Set(opportunities.map(x=>x.country))].sort(); const regions = [...new Set(opportunities.map(x=>x.region))].sort(); const tags = [...new Set(opportunities.flatMap(x=>x.tags))].sort();
  const results = useMemo(() => opportunities.filter((o) => {
    const text = `${o.title} ${o.organization} ${o.description} ${o.tags.join(" ")} ${o.country} ${o.region}`.toLowerCase();
    const deadline = getDeadlineStatus(o.deadline).level; const deadlineFilter = get("deadline");
    return (!get("q") || text.includes(get("q").toLowerCase())) && (!get("category") || o.category === get("category")) &&
      (!get("type") || o.opportunityType === get("type")) && (!get("country") || o.country === get("country")) &&
      (!get("region") || o.region === get("region")) && (!get("tag") || o.tags.includes(get("tag"))) &&
      (!deadlineFilter || (deadlineFilter === "open" && deadline !== "closed") || (deadlineFilter === "soon" && deadline === "urgent") || (deadlineFilter === "closed" && deadline === "closed"));
  }), [opportunities, params]);
  const pages = Math.max(1,Math.ceil(results.length/PAGE_SIZE)); const page = Math.min(pages,Math.max(1,Number(get("page"))||1)); const shown = results.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE);
  const reset = () => router.replace(pathname);
  return <div className="grid gap-6">
    <details className="card p-4" open><summary className="cursor-pointer font-black md:hidden">Search and filters</summary><div className="mt-3 grid gap-3 md:mt-0 md:grid-cols-4">
      <input aria-label="Search opportunities" className="input md:col-span-2" placeholder="Search title, skill, field, or location" value={get("q")} onChange={e => set("q",e.target.value)} />
      <Filter label="Category" value={get("category")} values={CATEGORIES} onChange={v=>set("category",v)}/><Filter label="Opportunity type" value={get("type")} values={["Remote","Local","International","Hybrid"]} onChange={v=>set("type",v)}/>
      <Filter label="Country" value={get("country")} values={countries} onChange={v=>set("country",v)}/><Filter label="Region" value={get("region")} values={regions} onChange={v=>set("region",v)}/><Filter label="Tag or field" value={get("tag")} values={tags} onChange={v=>set("tag",v)}/>
      <label className="label">Deadline status<select className="input" value={get("deadline")} onChange={e=>set("deadline",e.target.value)}><option value="">All deadlines</option><option value="open">Open</option><option value="soon">Closing Soon</option><option value="closed">Closed</option></select></label>
      <button className="btn md:col-span-4" onClick={reset}>Reset filters</button>
    </div></details>
    <p aria-live="polite" className="muted text-sm font-bold">{results.length} opportunities found</p>
    {shown.length ? <><div className="grid-auto">{shown.map(o => <OpportunityCard key={o.id} opportunity={o} />)}</div><nav aria-label="Opportunity pages" className="flex flex-wrap justify-center gap-2"><button className="btn text-sm" disabled={page===1} onClick={()=>set("page",String(page-1))}>Previous</button>{Array.from({length:pages},(_,i)=>i+1).map(number=><button aria-current={number===page?"page":undefined} className={`btn px-4 text-sm ${number===page?"btn-primary":""}`} onClick={()=>set("page",String(number))} key={number}>{number}</button>)}<button className="btn text-sm" disabled={page===pages} onClick={()=>set("page",String(page+1))}>Next</button></nav></> : <div className="card p-10 text-center"><h2 className="text-xl font-black">No opportunities found</h2><p className="muted mt-2">Try removing filters or searching for a broader term.</p><button className="btn btn-soft mt-5" onClick={reset}>Reset filters</button></div>}
  </div>;
}
function Filter({label,value,values,onChange}:{label:string;value:string;values:string[];onChange:(value:string)=>void}) { return <label className="label">{label}<select className="input" value={value} onChange={e=>onChange(e.target.value)}><option value="">All</option>{values.map(x=><option key={x}>{x}</option>)}</select></label>; }
