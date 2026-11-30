import { getActivePackages, getActiveTemplates } from "@/lib/catalog";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { MultiStepOrderForm } from "@/components/order/MultiStepOrderForm";

export const dynamic = "force-dynamic";

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string; package?: string }>;
}) {
  const { template, package: pkg } = await searchParams;
  const [{ templates }, { packages }] = await Promise.all([
    getActiveTemplates(),
    getActivePackages(),
  ]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            4-Step Website Request
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            Request Your Custom PG Website
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Submit your PG details and preferred template. No online payment or
            checkout is required.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <MultiStepOrderForm
            templates={templates}
            packages={packages}
            initialTemplateSlug={template}
            initialPackageSlug={pkg}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
