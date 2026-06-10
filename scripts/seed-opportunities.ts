import { PrismaClient } from "@prisma/client";
import seed from "../data/opportunities.seed.json";

const prisma = new PrismaClient();
const shared = {
  description: "A realistic demo opportunity created to test Radarly matching, discovery, and application-planning workflows.",
  eligibility: "Open to students, graduates, or early-career professionals. Applicants must verify detailed eligibility before applying.",
  benefits: "Learning, mentorship, network access, and practical experience may be available.",
  applicationUrl: "https://example.com/radarly-demo",
  sourceName: "Demo Data",
  sourceUrl: "https://example.com/radarly-demo",
  language: "English",
};

async function main() {
  for (const item of seed) {
    await prisma.opportunity.upsert({
      where: { title_organization: { title: item.title, organization: item.organization } },
      update: {},
      create: { ...shared, ...item, deadline: new Date(item.deadline) },
    });
  }
  console.log(`Seeded ${seed.length} demo opportunities.`);
}

main().finally(() => prisma.$disconnect());
