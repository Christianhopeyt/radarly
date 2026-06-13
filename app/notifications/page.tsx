import Link from "next/link";
import { markNotificationRead } from "@/app/actions";
import { EnableAlerts } from "@/components/notifications/enable-alerts";
import { prisma } from "@/lib/db/prisma";
import { getProfileId } from "@/lib/session";
export const dynamic = "force-dynamic";
export default async function NotificationsPage() {
  const id = await getProfileId(); const items = id ? await prisma.notification.findMany({ where: { userProfileId: id }, orderBy: { createdAt: "desc" } }) : [];
  return <section className="shell py-12"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Alerts</p><h1 className="section-title mt-3">Your opportunity notifications.</h1></div>{id && <EnableAlerts/>}</div><div className="mt-8 grid gap-3">{items.length ? items.map(item => <article className={`card p-5 ${item.readAt ? "opacity-65" : ""}`} key={item.id}><div className="flex flex-wrap justify-between gap-4"><div><h2 className="font-black">{item.title}</h2><p className="muted mt-2 text-sm">{item.message}</p></div><div className="flex gap-2">{item.opportunityId && <Link className="btn text-sm" href={`/opportunities/${item.opportunityId}`}>View</Link>}{!item.readAt && <form action={markNotificationRead.bind(null,item.id)}><button className="btn btn-soft text-sm">Mark read</button></form>}</div></div></article>) : <div className="card p-10 text-center"><h2 className="font-black">No alerts yet</h2><p className="muted mt-2">Strong new matches and approaching saved deadlines will appear here.</p></div>}</div></section>;
}
