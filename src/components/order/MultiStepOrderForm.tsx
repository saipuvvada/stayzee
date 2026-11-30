"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Globe,
  Home,
  Loader2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { Package, Template } from "@/types/database";
import {
  ACQUISITION_SOURCES,
  AMENITY_OPTIONS,
  REQUIRED_FEATURE_OPTIONS,
  REQUIRED_PAGE_OPTIONS,
  ROOM_TYPE_OPTIONS,
} from "@/lib/constants";
import { formatINR } from "@/lib/format";

interface MultiStepOrderFormProps {
  templates: Template[];
  packages: Package[];
  initialTemplateSlug?: string;
  initialPackageSlug?: string;
  onSuccess?: (result: { orderNumber: string; pgName: string; totalAmount: number }) => void;
}

const STEPS = [
  { id: 1, title: "Business Info", icon: Building2 },
  { id: 2, title: "Website Needs", icon: Globe },
  { id: 3, title: "Property Details", icon: Home },
  { id: 4, title: "Review & Submit", icon: ClipboardCheck },
];

export function MultiStepOrderForm({
  templates,
  packages,
  initialTemplateSlug,
  initialPackageSlug,
  onSuccess,
}: MultiStepOrderFormProps) {
  const router = useRouter();

  const defaultTemplate =
    templates.find((t) => t.slug === initialTemplateSlug) ?? templates[0];
  const defaultPackage =
    packages.find((p) => p.slug === initialPackageSlug) ??
    packages.find((p) => p.is_popular) ??
    packages[0];

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderNumber: string;
    pgName: string;
    totalAmount: number;
  } | null>(null);

  // Step 1: Business Information
  const [pgName, setPgName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [propertyCount, setPropertyCount] = useState("1");
  const [accommodationType, setAccommodationType] = useState<"Boys" | "Girls" | "Co-ed">("Co-ed");

  // Step 2: Website Requirements
  const [selectedTemplateId, setSelectedTemplateId] = useState(defaultTemplate?.id ?? "");
  const [selectedPackageId, setSelectedPackageId] = useState(defaultPackage?.id ?? "");
  const [preferredDomain, setPreferredDomain] = useState("");
  const [requiredPages, setRequiredPages] = useState<string[]>([
    "Home Page",
    "Rooms & Tariff",
    "Amenities & Facilities",
    "Contact & Visit Booking",
  ]);
  const [requiredFeatures, setRequiredFeatures] = useState<string[]>([
    "Direct WhatsApp Booking",
    "Google Maps Integration",
    "Tenant Visit Request Form",
  ]);
  const [customRequirements, setCustomRequirements] = useState("");
  const [acquisitionSource, setAcquisitionSource] = useState("Direct Website");

  // Step 3: Property Details
  const [roomCount, setRoomCount] = useState("20");
  const [roomTypes, setRoomTypes] = useState<string[]>(["Double Sharing", "Triple Sharing"]);
  const [pricing, setPricing] = useState("");
  const [amenities, setAmenities] = useState<string[]>([
    "24/7 Power Backup",
    "CCTV Surveillance",
    "RO Drinking Water",
  ]);
  const [foodFacilities, setFoodFacilities] = useState("3 Meals Included (Veg & Non-Veg)");
  const [wifi, setWifi] = useState("High-speed 150 Mbps Fiber Wi-Fi");
  const [laundry, setLaundry] = useState("Washing machine & weekly ironing");
  const [security, setSecurity] = useState("Biometric entry + 24/7 CCTV");
  const [parking, setParking] = useState("Covered two-wheeler parking");
  const [housekeeping, setHousekeeping] = useState("Daily room & washroom cleaning");
  const [propertyDescription, setPropertyDescription] = useState("");
  const [imageLinksText, setImageLinksText] = useState("");

  const activeTemplate = useMemo(
    () => templates.find((t) => t.id === selectedTemplateId) ?? defaultTemplate,
    [templates, selectedTemplateId, defaultTemplate]
  );
  const activePackage = useMemo(
    () => packages.find((p) => p.id === selectedPackageId) ?? defaultPackage,
    [packages, selectedPackageId, defaultPackage]
  );

  function toggleArrayValue(
    list: string[],
    setter: (next: string[]) => void,
    value: string
  ) {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  }

  function validateStep(currentStep: number): string | null {
    if (currentStep === 1) {
      if (!pgName.trim()) return "Please enter your PG / Business name.";
      if (!ownerName.trim()) return "Please enter the owner name.";
      if (!contactNumber.trim() || contactNumber.trim().length < 8) {
        return "Please enter a valid contact number.";
      }
      if (!email.trim() || !email.includes("@")) {
        return "Please enter a valid email address.";
      }
      if (!city.trim()) return "Please enter your city.";
      if (!fullAddress.trim()) return "Please enter your full property address.";
    }
    if (currentStep === 2) {
      if (!selectedTemplateId) return "Please select a website template.";
      if (!selectedPackageId) return "Please select a package.";
    }
    if (currentStep === 3) {
      if (!pricing.trim()) return "Please enter your room pricing range (e.g. ₹8,500 - ₹14,000/month).";
      if (roomTypes.length === 0) return "Please select at least one room type.";
      if (!propertyDescription.trim()) return "Please provide a brief description of your property.";
    }
    return null;
  }

  function handleNext() {
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setStep((s) => Math.min(4, s + 1));
  }

  function handleBack() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit() {
    setError(null);
    setSubmitting(true);

    const uploadedImages = imageLinksText
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter((s) => s.startsWith("http"));

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pg_name: pgName.trim(),
          owner_name: ownerName.trim(),
          contact_number: contactNumber.trim(),
          email: email.trim(),
          city: city.trim(),
          full_address: fullAddress.trim(),
          property_count: Number(propertyCount) || 1,
          accommodation_type: accommodationType,
          template_id: activeTemplate?.id ?? null,
          package_id: activePackage?.id ?? null,
          preferred_domain: preferredDomain.trim(),
          required_pages: requiredPages,
          required_features: requiredFeatures,
          custom_requirements: customRequirements.trim(),
          acquisition_source: acquisitionSource,
          room_count: Number(roomCount) || 1,
          room_types: roomTypes,
          pricing: pricing.trim(),
          amenities,
          food_facilities: foodFacilities.trim(),
          wifi: wifi.trim(),
          laundry: laundry.trim(),
          security: security.trim(),
          parking: parking.trim(),
          housekeeping: housekeeping.trim(),
          property_description: propertyDescription.trim(),
          uploaded_images: uploadedImages,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to submit website request.");
        return;
      }

      const result = {
        orderNumber: data.order_number as string,
        pgName: pgName.trim(),
        totalAmount: Number(data.total_amount ?? activePackage?.price ?? 0),
      };
      setSubmittedOrder(result);

      if (onSuccess) {
        onSuccess(result);
      } else {
        router.push(
          `/order/confirmation?orderId=${encodeURIComponent(
            result.orderNumber
          )}&pg=${encodeURIComponent(result.pgName)}`
        );
      }
    } catch {
      setError("Network error submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210";

  if (submittedOrder) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <span className="mt-4 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Website Request Confirmed
        </span>
        <h3 className="mt-3 text-2xl font-bold text-slate-900">
          Thank You! Request Received for {submittedOrder.pgName}
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Your unique Order ID is{" "}
          <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-sm font-bold text-slate-900">
            {submittedOrder.orderNumber}
          </span>
        </p>
        <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600">
          No online payment is required right now. Our StaYZee onboarding team
          will review your property specifications and contact you via phone and
          WhatsApp shortly to confirm scope and kick off development.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
              `Hi StaYZee team, I submitted website request ${submittedOrder.orderNumber} for ${submittedOrder.pgName}. Please share next steps.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp Now
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Stepper Header */}
      <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STEPS.map((s) => {
          const isCompleted = step > s.id;
          const isCurrent = step === s.id;
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (s.id < step) {
                  setError(null);
                  setStep(s.id);
                }
              }}
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                isCurrent
                  ? "border-indigo-600 bg-indigo-50/70 text-indigo-900"
                  : isCompleted
                  ? "border-emerald-200 bg-emerald-50/60 text-emerald-800 cursor-pointer"
                  : "border-slate-200 bg-slate-50 text-slate-400 cursor-default"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  isCurrent
                    ? "bg-indigo-600 text-white"
                    : isCompleted
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : <Icon className="h-3.5 w-3.5" />}
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider opacity-75">
                  Step {s.id}
                </p>
                <p className="truncate text-xs font-bold">{s.title}</p>
              </div>
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      )}

      {/* STEP 1 – BUSINESS INFORMATION */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Step 1 — Business Information
            </h3>
            <p className="text-sm text-slate-500">
              Tell us about your PG brand and primary contact person.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                PG / Business Name *
              </label>
              <input
                type="text"
                value={pgName}
                onChange={(e) => setPgName(e.target.value)}
                placeholder="e.g. ComfortNest Ladies PG"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Owner Name *
              </label>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Amit Kulkarni"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Contact Number (WhatsApp) *
              </label>
              <input
                type="tel"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@comfortnest.in"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                City *
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Bengaluru"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Number of PG Properties *
              </label>
              <input
                type="number"
                min={1}
                value={propertyCount}
                onChange={(e) => setPropertyCount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Accommodation Type *
              </label>
              <select
                value={accommodationType}
                onChange={(e) =>
                  setAccommodationType(e.target.value as "Boys" | "Girls" | "Co-ed")
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Boys">Boys PG / Hostel</option>
                <option value="Girls">Girls PG / Hostel</option>
                <option value="Co-ed">Co-ed / Coliving</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Full Property Address *
            </label>
            <textarea
              rows={2}
              value={fullAddress}
              onChange={(e) => setFullAddress(e.target.value)}
              placeholder="Building number, street, landmark, locality, PIN code"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
      )}

      {/* STEP 2 – WEBSITE REQUIREMENTS */}
      {step === 2 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Step 2 — Website Requirements
            </h3>
            <p className="text-sm text-slate-500">
              Confirm your preferred template, package tier, pages, and features.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Selected Template *
              </label>
              <select
                value={selectedTemplateId}
                onChange={(e) => setSelectedTemplateId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.category})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Selected Package *
              </label>
              <select
                value={selectedPackageId}
                onChange={(e) => setSelectedPackageId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatINR(p.price)} ({p.delivery_days} days)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Preferred Domain Name
              </label>
              <input
                type="text"
                value={preferredDomain}
                onChange={(e) => setPreferredDomain(e.target.value)}
                placeholder="e.g. comfortnestpg.in (optional)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                How Did You Find Us?
              </label>
              <select
                value={acquisitionSource}
                onChange={(e) => setAcquisitionSource(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                {ACQUISITION_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Required Pages
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              {REQUIRED_PAGE_OPTIONS.map((page) => {
                const checked = requiredPages.includes(page);
                return (
                  <label
                    key={page}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      checked
                        ? "border-indigo-300 bg-indigo-50/70 text-indigo-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleArrayValue(requiredPages, setRequiredPages, page)
                      }
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    {page}
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Required Features
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              {REQUIRED_FEATURE_OPTIONS.map((feat) => {
                const checked = requiredFeatures.includes(feat);
                return (
                  <label
                    key={feat}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      checked
                        ? "border-indigo-300 bg-indigo-50/70 text-indigo-900"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleArrayValue(requiredFeatures, setRequiredFeatures, feat)
                      }
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    {feat}
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Additional Customization Requirements
            </label>
            <textarea
              rows={3}
              value={customRequirements}
              onChange={(e) => setCustomRequirements(e.target.value)}
              placeholder="Brand colors, logo notes, regional language needs, nearby college/tech park mentions..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>
      )}

      {/* STEP 3 – PROPERTY DETAILS */}
      {step === 3 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Step 3 — Property Details
            </h3>
            <p className="text-sm text-slate-500">
              Share your rooms, pricing, and facilities so we can populate your
              new PG website accurately.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Number of Rooms *
              </label>
              <input
                type="number"
                min={1}
                value={roomCount}
                onChange={(e) => setRoomCount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Monthly Pricing Range *
              </label>
              <input
                type="text"
                value={pricing}
                onChange={(e) => setPricing(e.target.value)}
                placeholder="e.g. ₹8,500 (Triple) – ₹15,000 (Single)"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Room Types Available *
            </label>
            <div className="flex flex-wrap gap-2">
              {ROOM_TYPE_OPTIONS.map((rt) => {
                const selected = roomTypes.includes(rt);
                return (
                  <button
                    key={rt}
                    type="button"
                    onClick={() => toggleArrayValue(roomTypes, setRoomTypes, rt)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {rt}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Property Amenities
            </label>
            <div className="grid gap-2 sm:grid-cols-2">
              {AMENITY_OPTIONS.map((am) => {
                const checked = amenities.includes(am);
                return (
                  <label
                    key={am}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                      checked
                        ? "border-indigo-300 bg-indigo-50/70 text-indigo-900"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleArrayValue(amenities, setAmenities, am)}
                      className="rounded border-slate-300 text-indigo-600"
                    />
                    {am}
                  </label>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Food Facilities
              </label>
              <input
                type="text"
                value={foodFacilities}
                onChange={(e) => setFoodFacilities(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Wi-Fi Details
              </label>
              <input
                type="text"
                value={wifi}
                onChange={(e) => setWifi(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Laundry
              </label>
              <input
                type="text"
                value={laundry}
                onChange={(e) => setLaundry(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Security
              </label>
              <input
                type="text"
                value={security}
                onChange={(e) => setSecurity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Parking
              </label>
              <input
                type="text"
                value={parking}
                onChange={(e) => setParking(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Housekeeping
              </label>
              <input
                type="text"
                value={housekeeping}
                onChange={(e) => setHousekeeping(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Property Description *
            </label>
            <textarea
              rows={3}
              value={propertyDescription}
              onChange={(e) => setPropertyDescription(e.target.value)}
              placeholder="Describe your PG location highlights, nearby metro/colleges/IT parks, and what residents love most..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Property Photo Links (Optional)
            </label>
            <input
              type="text"
              value={imageLinksText}
              onChange={(e) => setImageLinksText(e.target.value)}
              placeholder="Paste Google Drive or image URLs separated by commas (you can also share on WhatsApp later)"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      )}

      {/* STEP 4 – REVIEW AND SUBMIT */}
      {step === 4 && (
        <div className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Step 4 — Review & Submit Website Request
            </h3>
            <p className="text-sm text-slate-500">
              Verify your details below. No online checkout is required — our
              team will contact you personally after submission.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Business Information
                </h4>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Edit
                </button>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">PG Name:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">{pgName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Owner:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">{ownerName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Phone:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">{contactNumber}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Email:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">{email}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">City & Type:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">
                    {city} • {accommodationType} ({propertyCount} property)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Website Requirements
                </h4>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Edit
                </button>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Template:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">
                    {activeTemplate?.name ?? "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Package:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">
                    {activePackage?.name ?? "—"} ({formatINR(activePackage?.price)})
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Preferred Domain:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">
                    {preferredDomain || "To be decided"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Pages:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">
                    {requiredPages.length} selected
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="shrink-0 text-slate-500">Features:</dt>
                  <dd className="min-w-0 break-words text-right font-semibold text-slate-900">
                    {requiredFeatures.length} selected
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Property Details Summary
              </h4>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Edit
              </button>
            </div>
            <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
              <p>
                <span className="text-slate-500">Rooms:</span>{" "}
                <strong className="text-slate-900">
                  {roomCount} ({roomTypes.join(", ")})
                </strong>
              </p>
              <p>
                <span className="text-slate-500">Pricing:</span>{" "}
                <strong className="text-slate-900">{pricing}</strong>
              </p>
              <p>
                <span className="text-slate-500">Food:</span>{" "}
                <strong className="text-slate-900">{foodFacilities}</strong>
              </p>
              <p>
                <span className="text-slate-500">Wi-Fi:</span>{" "}
                <strong className="text-slate-900">{wifi}</strong>
              </p>
              <p>
                <span className="text-slate-500">Security:</span>{" "}
                <strong className="text-slate-900">{security}</strong>
              </p>
              <p>
                <span className="text-slate-500">Laundry & Housekeeping:</span>{" "}
                <strong className="text-slate-900">
                  {laundry} • {housekeeping}
                </strong>
              </p>
            </div>
            <p className="mt-2.5 text-xs text-slate-600">{propertyDescription}</p>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                Estimated Package Quote
              </p>
              <p className="text-xl font-extrabold text-indigo-950">
                {formatINR(activePackage?.price ?? 0)}
              </p>
            </div>
            <p className="text-xs text-indigo-800 max-w-sm">
              No payment is collected online. Final quote and milestone schedule
              will be confirmed by our team after reviewing your property details.
            </p>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>
        ) : null}

        {step < 4 ? (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-navy-800 sm:ml-auto sm:w-auto"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-60 sm:ml-auto sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Submit Website Request
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
