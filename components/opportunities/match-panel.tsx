"use client";
import { useState } from "react";
import type { MatchExplanation, ScoreData } from "@/lib/types";

export function MatchPanel({ opportunityId, hasProfile }: { opportunityId: string; hasProfile: boolean }) {
  const [data, setData] = useState<{ score: ScoreData; explanation: MatchExplanation } | null>(null);
  const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  async function check() {
    if (!hasProfile) { location.href = "/onboarding"; return; }
    setLoading(true); setError("");
    try { const res = await fetch(`/api/match/${opportunityId}`, { method: "POST" }); if (!res.ok) throw new Error(); setData(await res.json()); }
    catch { setError("We could not check this match right now."); } finally { setLoading(false); }
  }
  return <section className="card p-5">
    <button className="btn btn-primary w-full" onClick={check} disabled={loading}>{loading ? "Checking match..." : "Check my match"}</button>
    {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
    {data && <div className="mt-6 grid gap-5">
      <div className="flex items-end gap-3"><strong className="text-5xl tracking-[-.08em]">{data.score.score}%</strong><span className="muted pb-1 text-sm font-bold">fit score</span></div>
      <p className="leading-7">{data.explanation.summary}</p>
      <ResultList title="Why it matches" items={data.explanation.whyItMatches} />
      <ResultList title="Possible gaps" items={data.explanation.possibleGaps} />
      <ResultList title="Next steps" items={data.explanation.nextSteps} />
      <ResultList title="Application checklist" items={data.explanation.applicationChecklist} />
      <p className="rounded-lg bg-[#fff8df] p-3 text-xs leading-5 text-[#665522]">AI suggestions may be imperfect. Always verify eligibility, deadlines, and requirements from the official source.</p>
    </div>}
  </section>;
}
function ResultList({ title, items }: { title: string; items: string[] }) { return <div><h3 className="mb-2 font-black">{title}</h3><ul className="grid gap-2 text-sm text-[#526964]">{items.map(x => <li key={x}>• {x}</li>)}</ul></div>; }
