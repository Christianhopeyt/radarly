import Link from "next/link";
import { Radar, Menu } from "lucide-react";
import { NotificationBell } from "@/components/notifications/notification-bell";

const links = [
  ["Dashboard", "/dashboard"],
  ["Opportunities", "/opportunities"],
  ["Saved", "/saved"],
  ["Profile", "/profile"],
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dce6e2] bg-[#f6f8f7]/90 backdrop-blur-xl">
      <div className="shell flex h-16 items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-2 text-lg font-black tracking-[-.04em]">
          <span className="grid size-8 place-items-center rounded-xl bg-[#0b3b39] text-white"><Radar size={18} /></span>
          Radarly
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-bold text-[#47625d] md:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="hover:text-[#0b3b39]">{label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <NotificationBell />
          <Link href="/onboarding" className="btn btn-primary text-sm">Start Free</Link>
          <details className="relative md:hidden">
            <summary className="btn list-none px-3"><Menu size={18} /></summary>
            <nav className="card absolute right-0 mt-2 grid w-48 gap-1 p-2 text-sm font-bold">
              {links.map(([label, href]) => <Link key={href} href={href} className="rounded-lg p-2 hover:bg-[#edf7f3]">{label}</Link>)}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#dce6e2] bg-white/70">
      <div className="shell grid gap-5 py-10 text-sm text-[#61716e] md:grid-cols-[1fr_auto]">
        <div><strong className="text-[#0b3b39]">Radarly</strong><p className="mt-2 max-w-xl">Match scores are guidance, not acceptance guarantees. Always verify eligibility and deadlines with the official source.</p></div>
        <div className="flex flex-wrap gap-5 font-bold text-[#35524d]">
          <Link href="/about">About</Link><Link href="/privacy">Privacy</Link><Link href="/opportunities">Opportunities</Link><Link href="/onboarding">Start Free</Link>
        </div>
      </div>
    </footer>
  );
}
