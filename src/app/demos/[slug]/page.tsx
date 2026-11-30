import { notFound } from "next/navigation";
import { DEMO_SITES } from "@/lib/demos";
import { getActivePackages, getActiveTemplates } from "@/lib/catalog";
import { DemoSiteView } from "@/components/demos/DemoSiteView";

export const dynamic = "force-dynamic";

export default async function DemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = DEMO_SITES[slug];

  if (!demo) {
    notFound();
  }

  const [{ templates }, { packages }] = await Promise.all([
    getActiveTemplates(),
    getActivePackages(),
  ]);

  return <DemoSiteView demo={demo} templates={templates} packages={packages} />;
}
