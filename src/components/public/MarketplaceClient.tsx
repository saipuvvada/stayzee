
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
  Star,
  Check,
  Crown,
  Eye,
  Palette,
} from "lucide-react";

import type { Package, Template } from "@/types/database";
import { DEMO_SITES } from "@/lib/demos";
import { formatINR } from "@/lib/format";
import { OrderModal } from "@/components/order/OrderModal";

interface MarketplaceClientProps {
  templates: Template[];
  packages: Package[];
}

const accents = [
  {
    bg: "bg-[#FFE4DB]",
    text: "text-[#C65C43]",
    border: "border-[#F4C4B6]",
    button: "bg-[#F0785D]",
  },
  {
    bg: "bg-[#E3EAFB]",
    text: "text-[#4966A8]",
    border: "border-[#C6D2F1]",
    button: "bg-[#4966A8]",
  },
  {
    bg: "bg-[#FFF0C8]",
    text: "text-[#A77816]",
    border: "border-[#EBD99D]",
    button: "bg-[#C28D20]",
  },
  {
    bg: "bg-[#DFF0E4]",
    text: "text-[#397451]",
    border: "border-[#C3E0CC]",
    button: "bg-[#397451]",
  },
  {
    bg: "bg-[#F0E2F6]",
    text: "text-[#87569B]",
    border: "border-[#DFC9E9]",
    button: "bg-[#87569B]",
  },
  {
    bg: "bg-[#E1EFF0]",
    text: "text-[#39777B]",
    border: "border-[#C5DFE0]",
    button: "bg-[#39777B]",
  },
];

export function MarketplaceClient({
  templates,
  packages,
}: MarketplaceClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [styleFilter, setStyleFilter] = useState("All Styles");
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  const [selectedTemplateSlug, setSelectedTemplateSlug] =
    useState<string | undefined>(undefined);

  const [selectedPackageSlug, setSelectedPackageSlug] =
    useState<string | undefined>(undefined);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(templates.map((t) => t.category)));
    return ["All", ...unique];
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      if (selectedCategory !== "All" && t.category !== selectedCategory) {
        return false;
      }

      if (styleFilter !== "All Styles") {
        const meta = DEMO_SITES[t.slug];
        if (!meta || meta.tierTag !== styleFilter) return false;
      }

      return true;
    });
  }, [templates, selectedCategory, styleFilter]);

  function openOrderForm(templateSlug?: string, packageSlug?: string) {
    setSelectedTemplateSlug(templateSlug);
    setSelectedPackageSlug(packageSlug);
    setOrderModalOpen(true);
  }

  return (
    <>
      {/* TEMPLATE MARKETPLACE */}
      <section
        id="template-gallery"
        className="relative overflow-hidden bg-[#FFFDF8] px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#F8D9C9]/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 top-[600px] h-96 w-96 rounded-full bg-[#E4EAF8]/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Heading */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F4CBBF] bg-[#FFEAE3] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#BD634B]">
                <Sparkles size={15} />
                <span>{templates.length} Live Interactive Designs</span>
              </div>

              <h2 className="mt-6 text-4xl font-black leading-[1.1] tracking-[-0.045em] text-[#20392F] sm:text-5xl lg:text-6xl">
                Find a look that
                <br />
                feels like
                <span className="font-serif italic font-medium text-[#F0785D]">
                  {" "}your place.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#747B70] sm:text-base">
                Different properties deserve different personalities. Browse
                our collection, explore real demos and choose a website that
                represents your PG beautifully.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#EAE5D9] bg-white p-4 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F0E7] text-[#397451]">
                <Palette size={23} />
              </div>
              <div>
                <p className="text-sm font-black text-[#30483A]">
                  Your style, your choice
                </p>
                <p className="mt-1 text-xs text-[#8A9085]">
                  Preview before you decide
                </p>
              </div>
            </div>
          </div>

          {/* Style Filters */}
          <div className="mt-12">
            <p className="mb-3 text-xs font-black uppercase tracking-widest text-[#92968B]">
              Explore by design style
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                "All Styles",
                "Clean & Budget",
                "Modern",
                "Campus",
                "Editorial",
              ].map((style) => (
                <button
                  key={style}
                  type="button"
                  onClick={() => setStyleFilter(style)}
                  className={`rounded-full border px-5 py-3 text-xs font-bold transition duration-200 ${styleFilter === style
                      ? "border-[#244B3D] bg-[#244B3D] text-white shadow-lg shadow-[#244B3D]/15"
                      : "border-[#E7E4DA] bg-white text-[#657064] hover:border-[#F0785D] hover:text-[#F0785D]"
                    }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filters */}
          <div className="mt-7 flex flex-wrap gap-2 border-b border-[#EAE5D9] pb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition ${selectedCategory === cat
                    ? "bg-[#F0785D] text-white shadow-md shadow-[#F0785D]/20"
                    : "bg-[#F2F0E8] text-[#697266] hover:bg-[#EAE6DB]"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mb-7 mt-9 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-bold text-[#35483A]">
              Showing {filteredTemplates.length} designs
            </p>
            <p className="text-xs text-[#92968B]">
              Select a design to get started
            </p>
          </div>

          {/* Template Cards */}
          {filteredTemplates.length > 0 ? (
            <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.map((template, index) => {
                const demoMeta = DEMO_SITES[template.slug];
                const accent = accents[index % accents.length];

                return (
                  <article
                    key={template.id}
                    className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[#EAE5D9] bg-white shadow-[0_8px_30px_rgba(39,55,42,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_30px_65px_rgba(39,55,42,0.15)]"
                    style={{ perspective: "1000px" }}
                  >
                    {/* Image preview */}
                    <div className="relative aspect-[16/11] overflow-hidden bg-[#EAECE5]">
                      <img
                        src={template.preview_image}
                        alt={template.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110 group-hover:rotate-[1deg]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#132B23]/75 via-transparent to-black/10" />

                      {/* Top labels */}
                      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        <span className="rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[10px] font-black text-[#344A3B] shadow-lg backdrop-blur">
                          {demoMeta?.emoji ? `${demoMeta.emoji} ` : ""}
                          {template.category}
                        </span>

                        {template.is_featured && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD16B] px-3 py-1.5 text-[10px] font-black text-[#5A4215] shadow-lg">
                            <Star size={11} fill="currentColor" />
                            FEATURED
                          </span>
                        )}
                      </div>

                      {/* Bottom image details */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-white/70">
                            {demoMeta?.fontStyle
                              ? `${demoMeta.fontStyle} typography`
                              : "Website design"}
                          </p>
                          <h3 className="mt-1 text-xl font-black text-white sm:text-2xl">
                            {template.name}
                          </h3>
                        </div>

                        <div className="shrink-0 rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-right text-white shadow-lg backdrop-blur-xl">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-white/70">
                            Starting
                          </p>
                          <p className="text-sm font-black">
                            {formatINR(template.price)}
                          </p>
                        </div>
                      </div>

                      {/* Floating preview badge */}
                      <div className="absolute right-4 top-[48%] flex -translate-y-1/2 translate-x-12 items-center gap-2 rounded-full bg-white px-3 py-2 text-[10px] font-black text-[#244B3D] opacity-0 shadow-xl transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        <Eye size={13} />
                        EXPLORE DESIGN
                      </div>
                    </div>

                    {/* Card content */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-3 py-1.5 text-[10px] font-black uppercase tracking-wide ${accent.bg} ${accent.text} ${accent.border}`}
                        >
                          {demoMeta?.tierTag || "Custom design"}
                        </span>

                        {demoMeta?.caption && (
                          <span className="text-right text-[10px] font-bold text-[#92968B]">
                            {demoMeta.caption}
                          </span>
                        )}
                      </div>

                      <p className="mt-4 line-clamp-2 min-h-[44px] text-sm leading-6 text-[#777E72]">
                        {template.description}
                      </p>

                      {demoMeta?.funQuote && (
                        <div className={`mt-4 rounded-xl px-4 py-3 ${accent.bg}`}>
                          <p className={`text-xs italic leading-5 ${accent.text}`}>
                            “{demoMeta.funQuote}”
                          </p>
                        </div>
                      )}

                      {Array.isArray(template.highlights) &&
                        template.highlights.length > 0 && (
                          <ul className="mt-5 space-y-2.5">
                            {template.highlights.slice(0, 3).map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2.5 text-xs font-medium text-[#596458]"
                              >
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5F1E7] text-[#397451]">
                                  <Check size={11} strokeWidth={3} />
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}

                      {/* Actions */}
                      <div className="mt-auto flex flex-col gap-2.5 border-t border-[#F0EEE7] pt-6 sm:flex-row">
                        <Link
                          href={template.demo_url || `/demos/${template.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E4E3DA] bg-white px-3 py-3 text-xs font-bold text-[#526052] transition hover:border-[#244B3D] hover:bg-[#F3F7F1] hover:text-[#244B3D]"
                        >
                          <ExternalLink size={14} />
                          Live Demo
                        </Link>

                        <button
                          type="button"
                          onClick={() => openOrderForm(template.slug)}
                          className={`inline-flex flex-[1.5] items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-black text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-110 ${accent.button}`}
                        >
                          Choose Design
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-[#DADBCD] bg-white px-6 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFEAE3] text-[#F0785D]">
                <Palette size={28} />
              </div>
              <h3 className="mt-5 text-xl font-black text-[#30483A]">
                No designs found
              </h3>
              <p className="mt-2 text-sm text-[#858B80]">
                Try selecting another category or design style.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setStyleFilter("All Styles");
                }}
                className="mt-6 rounded-full bg-[#244B3D] px-6 py-3 text-xs font-bold text-white"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PACKAGES */}
      <section
        id="packages"
        className="relative overflow-hidden bg-[#183C35] px-5 py-16 text-white sm:px-8 sm:py-24"
      >
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F0785D]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#E9C56B]/15 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#FFD99A]">
              <Crown size={14} />
              Simple packages
            </span>

            <h2 className="mt-6 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              The right website.
              <br />
              <span className="font-serif italic font-medium text-[#FFB39C]">
                The right investment.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/65 sm:text-base">
              Choose a package that matches your property. Submit your request
              first, and we'll confirm the final scope and quotation with you.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg, index) => (
              <article
                key={pkg.id}
                className={`relative flex flex-col rounded-[28px] border p-6 transition duration-300 hover:-translate-y-2 sm:p-8 ${pkg.is_popular
                    ? "border-[#FFB39C] bg-[#FFFDF8] text-[#244B3D] shadow-[0_25px_70px_rgba(0,0,0,0.25)] lg:scale-[1.04]"
                    : "border-white/15 bg-white/[0.07] text-white backdrop-blur-sm hover:bg-white/[0.12]"
                  }`}
              >
                {pkg.is_popular && (
                  <div className="absolute -top-4 left-8 inline-flex items-center gap-2 rounded-full bg-[#FF795C] px-5 py-2 text-[10px] font-black uppercase tracking-widest text-white shadow-lg">
                    <Star size={12} fill="currentColor" />
                    Most Popular
                  </div>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={`text-[10px] font-black uppercase tracking-[0.2em] ${pkg.is_popular ? "text-[#F0785D]" : "text-[#FFD18A]"
                        }`}
                    >
                      Package {index + 1}
                    </p>

                    <h3 className="mt-3 text-2xl font-black">{pkg.name}</h3>
                  </div>

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${pkg.is_popular
                        ? "bg-[#FFE6DE] text-[#F0785D]"
                        : "bg-white/10 text-[#FFD18A]"
                      }`}
                  >
                    {index === 0 ? (
                      <Palette size={23} />
                    ) : index === 1 ? (
                      <Crown size={23} />
                    ) : (
                      <Sparkles size={23} />
                    )}
                  </div>
                </div>

                <p
                  className={`mt-4 min-h-[48px] text-sm leading-6 ${pkg.is_popular ? "text-[#798477]" : "text-white/60"
                    }`}
                >
                  {pkg.description}
                </p>

                <div
                  className={`mt-7 border-y py-6 ${pkg.is_popular ? "border-[#E9E6DC]" : "border-white/15"
                    }`}
                >
                  <p
                    className={`text-[10px] font-bold uppercase tracking-widest ${pkg.is_popular ? "text-[#899184]" : "text-white/45"
                      }`}
                  >
                    Starting project quote
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-black tracking-tight">
                      {formatINR(pkg.price)}
                    </span>
                    <span
                      className={`text-xs ${pkg.is_popular ? "text-[#8A9184]" : "text-white/45"
                        }`}
                    >
                      one-time setup
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-xs font-bold ${pkg.is_popular ? "text-[#F0785D]" : "text-[#FFD18A]"
                      }`}
                  >
                    Approx. {pkg.delivery_days} days delivery
                  </p>
                </div>

                <div className="mt-7 flex-1">
                  <p
                    className={`mb-4 text-xs font-black uppercase tracking-wider ${pkg.is_popular ? "text-[#425647]" : "text-white/75"
                      }`}
                  >
                    What's included
                  </p>

                  <ul className="space-y-4">
                    {(Array.isArray(pkg.features) ? pkg.features : []).map(
                      (feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${pkg.is_popular
                                ? "bg-[#E2F1E5] text-[#397451]"
                                : "bg-white/10 text-[#A8D8B6]"
                              }`}
                          >
                            <Check size={12} strokeWidth={3} />
                          </span>
                          <span
                            className={
                              pkg.is_popular
                                ? "text-[#5D6A5E]"
                                : "text-white/75"
                            }
                          >
                            {feature}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openOrderForm(undefined, pkg.slug)}
                  className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-black transition hover:-translate-y-0.5 ${pkg.is_popular
                      ? "bg-[#FF795C] text-white shadow-lg shadow-[#FF795C]/20 hover:bg-[#F18B72]"
                      : "bg-white text-[#244B3D] hover:bg-[#FFD99A]"
                    }`}
                >
                  Choose {pkg.name}
                  <ArrowRight size={17} />
                </button>

                <p
                  className={`mt-4 text-center text-[10px] ${pkg.is_popular ? "text-[#92988C]" : "text-white/40"
                    }`}
                >
                  No online payment required to submit a request
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER MODAL */}
      <OrderModal
        open={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        templates={templates}
        packages={packages}
        initialTemplateSlug={selectedTemplateSlug}
        initialPackageSlug={selectedPackageSlug}
      />
    </>
  );
}
