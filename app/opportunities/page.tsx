import { OpportunityExplorer } from "@/components/opportunities/explorer";
import { getOpportunities } from "@/lib/data";
export const dynamic = "force-dynamic";
export default async function OpportunitiesPage() { const opportunities = await getOpportunities(); return <section className="shell py-12"><p className="eyebrow">Opportunity radar</p><h1 className="section-title mt-3">Explore what is open.</h1><p className="muted mb-8 mt-3">Search and filter reviewed and demo opportunities. Always verify details with the source.</p><OpportunityExplorer opportunities={opportunities} /></section>; }
