import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, PhoneCall } from "lucide-react";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string; pg?: string }>;
}) {
  const { orderId, pg } = await searchParams;
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210";
  const displayOrderId = orderId || "SC-PENDING";
  const displayPg = pg || "Your PG Property";

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <span className="mt-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Website Request Submitted Successfully
          </span>
          <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            We&apos;ve Received Your Request for {displayPg}
          </h1>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Unique Order Reference ID
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-slate-900">
              {displayOrderId}
            </p>
          </div>

          <div className="mt-6 space-y-2 text-sm text-slate-600">
            <p>
              Our StaYZee team will review your PG property information and
              contact you via phone & WhatsApp to finalize your design scope and
              timeline.
            </p>
            <p className="font-medium text-slate-700">
              No online payment is charged at this stage.
            </p>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                `Hi StaYZee team, I submitted website request ${displayOrderId} for ${displayPg}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              Message Us on WhatsApp
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Templates
            </Link>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
            <PhoneCall className="h-3.5 w-3.5" />
            Save your Order ID ({displayOrderId}) for future reference.
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
