import Link from "next/link";
import { CalendarDays, MapPin, Radar } from "lucide-react";
import type { OpportunityInput, ScoreData } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { getMatchBadge } from "@/lib/matching/scoring";
import { saveOpportunity } from "@/app/actions";

export function OpportunityCard({ opportunity, score }: { opportunity: OpportunityInput & { id: string }; score?: ScoreData }) {
  return (
    <article className="card flex h-full flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3"><span className="chip">{opportunity.category}</span>{score && <span className="rounded-full bg-[#0b3b39] px-3 py-1 text-xs font-black text-white">{score.score}% · {getMatchBadge(score.score)}</span>}</div>
      <div><h3 className="text-lg font-black tracking-[-.025em]">{opportunity.title}</h3><p className="muted mt-1 text-sm">{opportunity.organization}</p></div>
      <p className="muted line-clamp-3 text-sm leading-6">{opportunity.description}</p>
      {score && <p className="text-xs font-bold text-[#087d64]"><Radar className="mr-1 inline" size={14} />{score.matchedFactors[0] ?? "Explore this opportunity"}</p>}
      <div className="mt-auto flex flex-wrap gap-3 text-xs font-bold text-[#526964]"><span><CalendarDays className="mr-1 inline" size={14} />{formatDate(opportunity.deadline)}</span><span><MapPin className="mr-1 inline" size={14} />{opportunity.region}</span></div>
      <p className="text-[11px] font-bold text-[#526964]">Source: {opportunity.sourceName}</p>
      <div className="flex gap-2"><Link className="btn flex-1 text-sm" href={`/opportunities/${opportunity.id}`}>View details</Link><form action={saveOpportunity.bind(null, opportunity.id)}><button className="btn btn-soft text-sm">Save</button></form></div>
      {opportunity.sourceName === "Demo Data" && <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a6a22]">Demo opportunity for testing</p>}
    </article>
  );
}
