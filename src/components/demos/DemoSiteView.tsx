"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Pin,
  Quote,
  ShieldCheck,
  Sparkles,
  Utensils,
  Wifi,
} from "lucide-react";
import type { DemoSiteConfig } from "@/lib/demos";
import type { Package, Template } from "@/types/database";
import { OrderModal } from "@/components/order/OrderModal";

interface DemoSiteViewProps {
  demo: DemoSiteConfig;
  templates: Template[];
  packages: Package[];
}

export function DemoSiteView({ demo, templates, packages }: DemoSiteViewProps) {
  const [orderOpen, setOrderOpen] = useState(false);
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(demo.rooms[0]?.name ?? "");

  const isCleanWhite = demo.layoutVariant === "clean-white";
  const isBulletin = demo.layoutVariant === "bulletin-board";
  const isEditorial = demo.layoutVariant === "editorial";

  const fontClass =
    demo.fontStyle === "serif"
      ? "font-serif"
      : demo.fontStyle === "mono"
      ? "font-mono"
      : "font-sans";

  function handleDemoVisitSubmit(e: React.FormEvent) {
    e.preventDefault();
    setVisitSubmitted(true);
  }

  return (
    <div className={`min-h-screen bg-white text-slate-900 ${fontClass}`}>
      {/* StaYZee Preview Switcher Bar */}
      <div className="sticky top-0 z-50 border-b border-slate-800 bg-navy-950/95 px-4 py-2.5 font-sans text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/#templates"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All 20 Templates
            </Link>
            <div className="hidden items-center gap-2 text-xs sm:flex">
              <span className="rounded-full bg-indigo-500/20 px-2.5 py-0.5 font-semibold text-indigo-300">
                {demo.tierTag.toUpperCase()}
              </span>
              <span className="font-semibold text-white">
                {demo.emoji} {demo.brandName}
              </span>
              <span className="text-slate-400">
                ({demo.pgType} • {demo.fontStyle} font)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOrderOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Choose This Template
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Demo Site Navigation */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base ${
                isCleanWhite ? `border ${demo.accentBorder} ${demo.accentSoftBg}` : `${demo.accentBg} text-white`
              }`}
            >
              {demo.emoji}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 sm:text-base">{demo.brandName}</p>
              <p className="truncate text-[11px] text-slate-500">
                {demo.locality}, {demo.city}
              </p>
            </div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#board" className="hover:text-slate-900">Notice Board</a>
            <a href="#rooms" className="hover:text-slate-900">Rooms & Tariff</a>
            <a href="#amenities" className="hover:text-slate-900">Amenities</a>
            <a href="#meals" className="hover:text-slate-900">Food Menu</a>
            <a href="#visit" className="hover:text-slate-900">Contact</a>
          </nav>
          <a
            href="#visit"
            className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-white sm:px-4 ${demo.accentBg}`}
          >
            Enquire Now
          </a>
        </div>
      </header>

      {/* HERO VARIANT 1: Clean, Normal White Budget Website */}
      {isCleanWhite ? (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                <span>{demo.emoji}</span>
                <span>
                  {demo.pgType} • {demo.locality}, {demo.city}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {demo.brandName}
              </h1>
              <p className="mt-2 text-base font-medium text-slate-700">
                {demo.tagline}
              </p>
              <p className="mt-3 text-sm text-slate-500">{demo.caption}</p>

              {/* Simple Fun Quote Strip */}
              <div className={`mt-5 rounded-lg border ${demo.accentBorder} ${demo.accentSoftBg} px-4 py-3 text-xs font-medium text-slate-800`}>
                “{demo.funQuote}”
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#rooms"
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white ${demo.accentBg}`}
                >
                  Check Room Rents
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#visit"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4" />
                  {demo.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
                <img
                  src={demo.heroImage}
                  alt={demo.brandName}
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* HERO VARIANT 2: Bold Hero / Editorial / Bulletin Board */
        <section className={`relative overflow-hidden bg-gradient-to-br ${demo.heroGradient} text-white`}>
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-20">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                <span>{demo.emoji}</span>
                {demo.locality}, {demo.city} • {demo.pgType}
              </span>
              <h1
                className={`mt-4 tracking-tight ${
                  isEditorial
                    ? "text-4xl font-semibold sm:text-5xl"
                    : "text-3xl font-extrabold sm:text-5xl"
                }`}
              >
                {demo.brandName}
              </h1>
              <p className="mt-4 max-w-xl text-base text-slate-200 sm:text-lg">
                {demo.tagline}
              </p>
              <p className="mt-2 text-sm text-slate-300">{demo.caption}</p>

              {/* Fun Quote Callout */}
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-sm">
                <Quote className="h-3.5 w-3.5 shrink-0 opacity-80" />
                <span>{demo.funQuote}</span>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#rooms"
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white ${demo.accentBg}`}
                >
                  View Rooms & Rent
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#visit"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" />
                  {demo.phone}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                <img
                  src={demo.heroImage}
                  alt={demo.brandName}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PG NOTICE BOARD / BULLETIN SECTION */}
      <section
        id="board"
        className={`scroll-mt-20 border-b border-slate-200 py-8 ${
          isBulletin ? demo.accentSoftBg : "bg-slate-50/70"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-800">
              <Pin className={`h-4 w-4 ${demo.accentText}`} />
              {demo.boardTitle}
            </h2>
            <span className="text-xs text-slate-500">
              Updated for prospective residents
            </span>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {demo.boardItems.map((item) => (
              <div
                key={item.text}
                className={`rounded-xl border bg-white p-4 ${demo.accentBorder}`}
              >
                <span
                  className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${demo.accentSoftBg} ${demo.accentText}`}
                >
                  {item.badge}
                </span>
                <p className="mt-2 text-xs leading-relaxed font-medium text-slate-700">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROOMS & TARIFF */}
      <section id="rooms" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider ${demo.accentText}`}>
              Transparent Monthly Tariff
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Rooms & Bed Availability
            </h2>
          </div>
          <p className="text-sm text-slate-500">Direct owner booking • Zero brokerage</p>
        </div>

        {/* Clean White templates also show a crisp tabular rent overview */}
        {isCleanWhite && (
          <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-semibold uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-3">Room Category</th>
                  <th className="px-4 py-3">Sharing</th>
                  <th className="px-4 py-3">Monthly Rent</th>
                  <th className="px-4 py-3">Security Deposit</th>
                  <th className="px-4 py-3">Beds Available</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {demo.rooms.map((r) => (
                  <tr key={r.name}>
                    <td className="px-4 py-3 font-semibold text-slate-900">{r.name}</td>
                    <td className="px-4 py-3 text-slate-600">{r.occupancy}</td>
                    <td className="px-4 py-3 font-bold text-slate-900">{r.price}</td>
                    <td className="px-4 py-3 text-slate-600">{r.deposit}</td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">
                      {r.availableBeds} beds open
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {demo.rooms.map((room) => (
            <div
              key={room.name}
              className={`flex flex-col border bg-white p-6 ${
                isCleanWhite ? "rounded-lg border-slate-200" : "rounded-2xl border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  {room.occupancy}
                </span>
                <span className="text-xs font-semibold text-emerald-600">
                  {room.availableBeds} beds left
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{room.name}</h3>
              <p className="mt-2 text-2xl font-extrabold text-slate-900">{room.price}</p>
              <p className="text-xs text-slate-500">{room.deposit}</p>

              <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">
                {room.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${demo.accentText}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#visit"
                onClick={() => setSelectedRoom(room.name)}
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${demo.accentBg}`}
              >
                <BedDouble className="h-4 w-4" />
                Enquire for This Room
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* AMENITIES & GALLERY */}
      <section
        id="amenities"
        className={`scroll-mt-20 border-y border-slate-200 py-14 ${
          isCleanWhite ? "bg-white" : "bg-slate-50"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Amenities & Facilities
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {demo.amenities.map((item, idx) => (
              <div
                key={item.title}
                className={`border border-slate-200 bg-white p-5 ${
                  isCleanWhite ? "rounded-lg" : "rounded-2xl"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${demo.accentSoftBg} ${demo.accentText}`}
                >
                  {idx === 0 ? (
                    <Wifi className="h-5 w-5" />
                  ) : idx === 3 ? (
                    <ShieldCheck className="h-5 w-5" />
                  ) : (
                    <Sparkles className="h-5 w-5" />
                  )}
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {demo.galleryImages.map((img, i) => (
              <div
                key={`${img}-${i}`}
                className={`overflow-hidden border border-slate-200 bg-white ${
                  isCleanWhite ? "rounded-lg" : "rounded-2xl"
                }`}
              >
                <img
                  src={img}
                  alt={`${demo.brandName} space ${i + 1}`}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEAL MENU & LOCATION */}
      <section id="meals" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2">
              <Utensils className={`h-5 w-5 ${demo.accentText}`} />
              <h2 className="text-2xl font-bold text-slate-900">Daily Food & Mess Schedule</h2>
            </div>
            <div className="mt-6 space-y-4">
              {demo.mealPlan.map((m) => (
                <div key={m.meal} className="rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">{m.meal}</span>
                    <span className="text-xs font-medium text-slate-500">{m.timing}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600">{m.items}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <MapPin className={`h-5 w-5 ${demo.accentText}`} />
              <h2 className="text-2xl font-bold text-slate-900">Location & House Guidelines</h2>
            </div>
            <p className="mt-2 text-sm text-slate-600">{demo.address}</p>
            <div className="mt-4 space-y-2.5">
              {demo.nearby.map((n) => (
                <div
                  key={n.place}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm"
                >
                  <span className="font-medium text-slate-800">{n.place}</span>
                  <span className={`font-semibold ${demo.accentText}`}>{n.distance}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-xl border border-slate-200 p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                House Policies
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {demo.rules.map((r) => (
                  <li key={r} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT BOOKING SECTION */}
      <section id="visit" className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Book a Property Visit
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Demo lead-capture form showing how prospective tenants enquire
                  on your {demo.brandName} website.
                </p>
                <div className="mt-6 space-y-3">
                  {demo.testimonials.map((t) => (
                    <div key={t.name} className="rounded-xl bg-slate-50 p-4 text-xs text-slate-700">
                      <p className="italic">&ldquo;{t.quote}&rdquo;</p>
                      <p className="mt-2 font-semibold text-slate-900">
                        {t.name} — <span className="font-normal text-slate-500">{t.role}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {visitSubmitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                    <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                    <h3 className="mt-3 text-base font-bold text-slate-900">
                      Demo Visit Request Previewed
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">
                      On your live PG website, this sends an instant WhatsApp &
                      email alert to you ({visitorName || "Tenant"} • {selectedRoom}).
                    </p>
                    <button
                      type="button"
                      onClick={() => setOrderOpen(true)}
                      className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white"
                    >
                      Get This Website for Your PG
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDemoVisitSubmit} className="space-y-3.5">
                    <input
                      required
                      type="text"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                    />
                    <input
                      required
                      type="tel"
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      placeholder="WhatsApp Number"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                    />
                    <select
                      value={selectedRoom}
                      onChange={(e) => setSelectedRoom(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                    >
                      {demo.rooms.map((r) => (
                        <option key={r.name} value={r.name}>
                          {r.name} ({r.price})
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white ${demo.accentBg}`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Request Visit (Demo)
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl bg-navy-900 px-6 py-6 font-sans text-white sm:flex-row">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                Like This {demo.tierTag} PG Website Template?
              </p>
              <h3 className="mt-1 text-lg font-bold">
                {demo.emoji} Launch {demo.brandName} customized for your property
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOrderOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400"
            >
              Choose This Template
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <OrderModal
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        templates={templates}
        packages={packages}
        initialTemplateSlug={demo.slug}
      />
    </div>
  );
}
