"use client";
import Link from "next/link";
import { Bell } from "lucide-react";
import { useEffect, useState } from "react";

type Notification = { id: string; title: string; message: string; opportunityId: string | null; readAt: string | null };
export function NotificationBell() {
  const [items, setItems] = useState<Notification[]>([]);
  useEffect(() => { fetch("/api/notifications").then(r => r.ok ? r.json() : []).then(setItems).catch(() => null); }, []);
  const unread = items.filter(item => !item.readAt).length;
  async function read(id: string) { await fetch(`/api/notifications/${id}`, { method: "PATCH" }); setItems(old => old.map(x => x.id === id ? { ...x, readAt: new Date().toISOString() } : x)); }
  return <details className="relative"><summary aria-label={`${unread} unread notifications`} className="btn relative list-none px-3"><Bell size={18}/>{unread > 0 && <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[#e14d4d] text-[10px] text-white">{unread}</span>}</summary><div className="card absolute right-0 mt-2 w-[min(22rem,calc(100vw-2rem))] p-2"><h2 className="px-3 py-2 text-sm font-black">Notifications</h2>{items.length ? items.slice(0,8).map(item => <Link onClick={() => read(item.id)} href={item.opportunityId ? `/opportunities/${item.opportunityId}` : "/dashboard"} className={`block rounded-xl p-3 text-sm hover:bg-[#edf7f3] ${item.readAt ? "opacity-60" : ""}`} key={item.id}><strong>{item.title}</strong><span className="muted mt-1 block text-xs leading-5">{item.message}</span></Link>) : <p className="muted p-3 text-sm">No alerts yet.</p>}<Link href="/notifications" className="block p-3 text-center text-xs font-black text-[#087d64]">View all alerts</Link></div></details>;
}
