"use client";
import { useMemo, useState } from "react";
import type { OpportunityInput } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";
import { OpportunityCard } from "./opportunity-card";

export function OpportunityExplorer({ opportunities }: { opportunities: (OpportunityInput & { id: string })[] }) {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState(""); const [type, setType] = useState("");
  const results = useMemo(() => opportunities.filter((o) => {
    const text = `${o.title} ${o.organization} ${o.description} ${o.tags.join(" ")} ${o.country} ${o.region}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase())) && (!category || o.category === category) && (!type || o.opportunityType === type);
  }), [opportunities, query, category, type]);
  const reset = () => { setQuery(""); setCategory(""); setType(""); };
  return <div className="grid gap-6">
    <div className="card grid gap-3 p-4 md:grid-cols-[1fr_220px_220px_auto]">
      <input className="input" placeholder="Search title, skill, field, or location" value={query} onChange={e => setQuery(e.target.value)} />
      <select className="input" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{CATEGORIES.map(x => <option key={x}>{x}</option>)}</select>
      <select className="input" value={type} onChange={e => setType(e.target.value)}><option value="">All opportunity types</option>{["Remote","Local","International","Hybrid"].map(x => <option key={x}>{x}</option>)}</select>
      <button className="btn" onClick={reset}>Reset</button>
    </div>
    <p className="muted text-sm font-bold">{results.length} opportunities found</p>
    {results.length ? <div className="grid-auto">{results.map(o => <OpportunityCard key={o.id} opportunity={o} />)}</div> : <div className="card p-10 text-center"><h2 className="text-xl font-black">No opportunities found</h2><p className="muted mt-2">Try removing filters or searching for a broader term.</p><button className="btn btn-soft mt-5" onClick={reset}>Reset filters</button></div>}
  </div>;
}
