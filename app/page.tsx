import Link from "next/link";
import { ArrowRight, BellRing, Bookmark, BrainCircuit, Languages, ShieldCheck, Sparkles, Upload } from "lucide-react";
import { Notice } from "@/components/ui/notice";

const features = [
  [BrainCircuit, "Deterministic match scoring", "See a transparent fit score based on your profile, not a promise of acceptance."],
  [BellRing, "Deadline awareness", "Spot closed, urgent, and upcoming application windows quickly."],
  [Sparkles, "Personalized explanations", "Understand strengths, gaps, next steps, and a practical checklist."],
  [Bookmark, "Save opportunities", "Keep promising options organized as you prepare and apply."],
  [Languages, "Bilingual-ready", "An English-first foundation designed to support French next."],
  [Upload, "Admin import", "Add reviewed opportunities manually or through validated JSON."],
];

export default function Home() {
  return <>
    <section className="shell grid min-h-[72vh] items-center gap-12 py-20 lg:grid-cols-[1.15fr_.85fr]">
      <div><p className="eyebrow">Your intelligent opportunity radar</p><h1 className="mt-5 max-w-4xl text-[clamp(3rem,8vw,6.8rem)] font-black leading-[.91] tracking-[-.075em]">Find the opportunities you are most likely to match.</h1><p className="muted mt-7 max-w-2xl text-lg leading-8">Radarly uses AI to match your profile with scholarships, internships, grants, hackathons, competitions, fellowships, certifications, and remote opportunities.</p><div className="mt-8 flex flex-wrap gap-3"><Link className="btn btn-primary" href="/onboarding">Start Free <ArrowRight size={17}/></Link><Link className="btn" href="/opportunities">Browse Opportunities</Link></div></div>
      <div className="card relative overflow-hidden p-7"><div className="absolute -right-20 -top-20 size-60 rounded-full bg-[#baf4e1] blur-3xl"/><p className="eyebrow">Live match preview</p><div className="mt-12 grid gap-4">{[["Africa AI Builders Fellowship","86%","Strong match"],["Remote Product Design Internship","72%","Good match"],["Global Climate Data Challenge","61%","Good match"]].map(x => <div className="relative rounded-2xl border border-[#dce6e2] bg-white p-4" key={x[0]}><div className="flex items-start justify-between gap-4"><strong>{x[0]}</strong><span className="rounded-full bg-[#0b3b39] px-3 py-1 text-xs font-black text-white">{x[1]}</span></div><p className="muted mt-2 text-xs">{x[2]} · Clear reasons and next steps</p></div>)}</div></div>
    </section>
    <section className="shell py-16"><p className="eyebrow">How it works</p><h2 className="section-title mt-3">A clearer path from profile to possibility.</h2><div className="grid-auto mt-8">{["Create your profile","Add your goals and skills","Get ranked opportunities"].map((x,i) => <div className="card p-6" key={x}><span className="text-4xl font-black text-[#23b894]">0{i+1}</span><h3 className="mt-8 text-xl font-black">{x}</h3></div>)}</div></section>
    <section className="shell py-16"><p className="eyebrow">Built for useful decisions</p><h2 className="section-title mt-3">Signal without the hype.</h2><div className="grid-auto mt-8">{features.map(([Icon,title,text]) => { const I = Icon as typeof BrainCircuit; return <div className="card p-6" key={String(title)}><I className="text-[#087d64]" /><h3 className="mt-5 font-black">{String(title)}</h3><p className="muted mt-2 text-sm leading-6">{String(text)}</p></div>})}</div></section>
    <section className="shell py-16"><Notice><ShieldCheck className="mr-2 inline" size={18}/><strong>Built for informed choices.</strong> Radarly does not guarantee acceptance. Verify deadlines and eligibility from official sources; AI suggestions may be imperfect.</Notice></section>
  </>;
}
