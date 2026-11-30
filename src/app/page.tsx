
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Eye,
  MapPin,
  MessageCircle,
  MoveUpRight,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  WandSparkles,
} from "lucide-react";

import { getActivePackages, getActiveTemplates } from "@/lib/catalog";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { MarketplaceClient } from "@/components/public/MarketplaceClient";
import { EnquiryForm } from "@/components/public/EnquiryForm";

export const dynamic = "force-dynamic";

const steps = [
  {
    number: "01",
    icon: Eye,
    title: "Choose Your Design",
    desc: "Explore our live demo templates and select the perfect look for your PG.",
    color: "bg-[#FFE1D8]",
    iconColor: "text-[#F06449]",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Pay an Advance & Start",
    desc: "Confirm your package and agreed price. Pay the advance amount to get your project started.",
    color: "bg-[#FFF0C2]",
    iconColor: "text-[#D69A12]",
  },
  {
    number: "03",
    icon: WandSparkles,
    title: "Preview Your Actual Website",
    desc: "We'll build your website with your property details and share a private preview link. Review it and request changes before launch.",
    color: "bg-[#DCEBFF]",
    iconColor: "text-[#3478C8]",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Approve, Pay & Go Live",
    desc: "Happy with the result? Pay the remaining agreed balance, and we'll launch your website on your domain.",
    color: "bg-[#DDF3E5]",
    iconColor: "text-[#38865A]",
  },
];

export default async function HomePage() {
  const [{ templates }, { packages }] = await Promise.all([
    getActiveTemplates(),
    getActivePackages(),
  ]);

  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#20251F]">
      <Navbar />

      {/* HERO */}
      <section className="relative isolate min-h-[560px] overflow-hidden bg-[#183C35] text-white lg:min-h-[720px]">
        {/* Background photograph */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=90')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102C27]/95 via-[#102C27]/80 to-[#102C27]/30" />
        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-[#FF795C]/20 blur-[100px]" />
        <div className="absolute -bottom-40 left-1/3 -z-10 h-[450px] w-[450px] rounded-full bg-[#EABF64]/20 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:min-h-[720px] lg:grid-cols-2 lg:py-20">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold tracking-wide text-[#FFE4A8] backdrop-blur-md">
              <Sparkles size={15} />
              MADE FOR PG & HOSTEL OWNERS
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-[76px] lg:leading-[1.05] lg:tracking-[-0.055em]">
              Your property.
              <br />
              Your website.
              <br />
              <span className="font-serif italic font-medium text-[#FFB39C]">
                Your next tenant.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Give your PG a digital identity that stands out. Choose a design,
              show off your rooms, highlight your amenities and get direct
              enquiries through WhatsApp.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#templates"
                className="group inline-flex items-center gap-3 rounded-full bg-[#FF795C] px-7 py-4 text-sm font-extrabold text-white shadow-[0_12px_35px_rgba(255,121,92,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-[#ff8b71]"
              >
                Explore website designs
                <ArrowRight className="transition group-hover:translate-x-1" size={18} />
              </Link>

              <Link
                href="/order"
                className="inline-flex items-center gap-3 rounded-full border border-white/35 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Get a website
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-5 border-t border-white/20 pt-7">
              <div>
                <p className="text-2xl font-black text-white">20+</p>
                <p className="mt-1 text-xs text-white/60">Design styles</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">4–7 days</p>
                <p className="mt-1 text-xs text-white/60">Typical delivery target</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">₹4,999</p>
                <p className="mt-1 text-xs text-white/60">Starting price</p>
              </div>
            </div>
          </div>

          {/* Floating website preview composition */}
          <div className="relative mx-auto hidden h-[540px] w-full max-w-[570px] lg:block">
            <div className="absolute right-4 top-5 h-[420px] w-[360px] rotate-[5deg] overflow-hidden rounded-[28px] border-[7px] border-white bg-white shadow-2xl transition duration-500 hover:rotate-0">
              <div className="relative h-full">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#172D25] via-transparent to-black/10" />
                <div className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-2 text-[10px] font-black tracking-widest text-[#23483B]">
                  THE URBAN NEST
                </div>
                <div className="absolute bottom-7 left-6 right-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFD9A2]">
                    A better way to stay
                  </p>
                  <p className="mt-2 text-4xl font-black leading-none text-white">
                    Find your
                    <br /> happy place.
                  </p>
                  <div className="mt-5 inline-flex rounded-full bg-[#FF795C] px-5 py-3 text-xs font-bold text-white">
                    Explore rooms ↗
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 left-0 z-10 w-[260px] -rotate-[7deg] rounded-3xl border border-white/70 bg-white p-4 text-[#20251F] shadow-[0_25px_70px_rgba(0,0,0,0.35)] transition duration-500 hover:rotate-0">
              <div className="flex items-center gap-3">
                <div className="h-14 w-14 overflow-hidden rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=200&q=80"
                    alt="Comfortable PG room"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-extrabold">Premium shared room</p>
                  <p className="mt-1 text-xs text-gray-500">Starting ₹6,500/mo</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#EAF4EC] px-3 py-3">
                <span className="text-xs font-bold text-[#286044]">Room enquiries</span>
                <span className="rounded-full bg-[#347A56] px-3 py-1 text-[10px] font-bold text-white">
                  WhatsApp
                </span>
              </div>
            </div>

            <div className="absolute right-0 top-[390px] z-20 flex rotate-[5deg] items-center gap-3 rounded-2xl bg-[#FFD16B] px-5 py-4 text-[#263B30] shadow-xl">
              <div className="rounded-full bg-white/70 p-2">
                <Star fill="currentColor" size={18} />
              </div>
              <div>
                <p className="text-xs font-black">Look professional</p>
                <p className="text-[10px] font-medium">Get noticed online</p>
              </div>
            </div>

            <div className="absolute left-8 top-0 z-20 rounded-full border border-white/30 bg-white/15 px-4 py-3 text-xs font-bold text-white shadow-lg backdrop-blur-xl">
              ✦ Your PG, beautifully online
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-12 rounded-t-[50%] bg-[#FFFDF8]" />
      </section>

      {/* VALUE STRIP */}
      <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 py-8 sm:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-[28px] border border-[#EDE8DC] bg-white p-5 shadow-[0_15px_50px_rgba(47,61,46,0.07)] sm:grid-cols-4 sm:p-7">
          {[
            ["01", "Your own brand"],
            ["02", "Room photo galleries"],
            ["03", "WhatsApp enquiries"],
            ["04", "Mobile-friendly design"],
          ].map(([number, label]) => (
            <div key={number} className="flex items-center gap-3">
              <span className="text-sm font-black text-[#F0785D]">{number}</span>
              <span className="text-xs font-bold text-[#38483C] sm:text-sm">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* MARKETPLACE */}
      <section id="templates" className="scroll-mt-24 pt-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#FFE6DE] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#C65C43]">
                <WandSparkles size={14} />
                The design collection
              </div>
              <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
                Not another boring
                <span className="font-serif italic font-medium text-[#F0785D]"> PG website.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#73776F] sm:text-base">
                Browse ready-made designs, explore their live demos and find
                the look that makes your property memorable.
              </p>
            </div>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#244B3D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#35634F] md:self-auto"
            >
              Start your project <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="mt-10">
          <MarketplaceClient templates={templates} packages={packages} />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="relative mt-20 scroll-mt-20 overflow-hidden bg-[#F4EEDF] py-16 sm:mt-24 sm:py-24">
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#F6C76C]/25 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#F0785D]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-[#59705B] shadow-sm">
              Simple process, transparent pricing
            </span>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              From Demo to Live Website —
              <br />
              <span className="font-serif italic font-medium text-[#F0785D]">It&apos;s That Simple.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#72766D] sm:text-base">
              Getting your PG online shouldn&apos;t be complicated. Choose a design
              you love, let us build your website, review it before launch, and go
              live when you&apos;re ready.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group rounded-[26px] border border-white/80 bg-white/85 p-7 shadow-[0_12px_35px_rgba(55,65,45,0.06)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_50px_rgba(55,65,45,0.12)]"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.color} ${step.iconColor} transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-110`}>
                    <step.icon size={25} />
                  </div>
                  <span className="font-mono text-sm font-black text-[#C8C9BE]">
                    /{step.number}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-black tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#777B72]">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/90 px-5 py-2.5 text-sm font-bold text-[#244B3D] shadow-sm">
              <CheckCircle2 size={16} className="shrink-0 text-[#38865A]" />
              No surprises. No change to the agreed price. You approve before we launch.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#72766D]">
              Your agreed project price is confirmed before development begins. Any
              additional features requested later may be quoted separately.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURE IMAGE SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#FFD16B]" />
          <div className="relative overflow-hidden rounded-[32px] shadow-[0_25px_65px_rgba(34,54,42,0.18)]">
            <img
              src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1100&q=90"
              alt="Modern and welcoming accommodation interior"
              className="h-[420px] w-full object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
              <p className="text-xs font-bold text-[#6C756B]">Your property deserves</p>
              <p className="mt-1 text-lg font-black text-[#244B3D]">A better first impression.</p>
            </div>
          </div>
          <div className="absolute -bottom-7 -right-4 rounded-2xl bg-[#FF795C] px-5 py-4 text-white shadow-xl sm:right-6">
            <p className="text-2xl font-black">100%</p>
            <p className="text-[10px] font-bold uppercase tracking-wider">Your brand identity</p>
          </div>
        </div>

        <div>
          <span className="inline-flex rounded-full bg-[#E5F0E6] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#34734D]">
            More than just a website
          </span>
          <h2 className="mt-5 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
            Let people fall in love with your
            <span className="font-serif italic font-medium text-[#F0785D]"> space.</span>
          </h2>
          <p className="mt-5 text-base leading-8 text-[#73776F]">
            Your website is often the first impression a future tenant gets.
            Show your rooms, facilities, location and pricing in one place,
            with simple ways to contact you directly.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Beautiful room and property galleries",
              "Room types, rent and amenities",
              "Google Maps location integration",
              "Direct WhatsApp and enquiry forms",
              "Mobile-friendly pages",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E5F0E6] text-[#34734D]">
                  <Check size={14} />
                </span>
                <span className="text-sm font-semibold text-[#485348]">{feature}</span>
              </div>
            ))}
          </div>

          <Link
            href="#templates"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#244B3D] px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#35634F]"
          >
            Find your design <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="enquiry" className="relative scroll-mt-20 overflow-hidden bg-[#183C35] py-16 text-white sm:py-24">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#F0785D]/20 blur-[90px]" />
        <div className="absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-[#E9C56B]/15 blur-[90px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-[#FFD99A]">
              <MessageCircle size={14} />
              LET'S TALK ABOUT YOUR PROPERTY
            </span>
            <h2 className="mt-6 text-4xl font-black leading-tight tracking-[-0.04em] sm:text-5xl">
              Ready to give your PG
              <span className="font-serif italic font-medium text-[#FFB39C]"> a glow-up?</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-white/70">
              Tell us what you have in mind. We can help you select a design,
              understand the package and plan your website.
            </p>

            <div className="mt-9 space-y-4">
              {[
                "No online payment required to send an enquiry",
                "Discuss your design before development",
                "Preview your customized website before launch",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-medium text-white/85">
                  <CheckCircle2 className="shrink-0 text-[#A9D7B4]" size={19} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] bg-[#FFFDF8] p-5 text-[#20251F] shadow-2xl sm:p-8">
            <EnquiryForm templates={templates} packages={packages} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
