"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Edit3,
  ExternalLink,
  Loader2,
  Plus,
  Star,
  X,
} from "lucide-react";
import type { Template } from "@/types/database";
import { TEMPLATE_CATEGORIES } from "@/lib/constants";
import { formatINR } from "@/lib/format";

interface TemplatesClientProps {
  initialTemplates: Template[];
}

const CATEGORY_OPTIONS = TEMPLATE_CATEGORIES.filter((c) => c !== "All");

export function TemplatesClient({ initialTemplates }: TemplatesClientProps) {
  const router = useRouter();
  const [templates, setTemplates] = useState<Template[]>(initialTemplates);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Template | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form fields
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [price, setPrice] = useState("14999");
  const [demoUrl, setDemoUrl] = useState("");
  const [previewImage, setPreviewImage] = useState("");
  const [description, setDescription] = useState("");
  const [highlightsText, setHighlightsText] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  function openCreate() {
    setEditing(null);
    setName("");
    setSlug("");
    setCategory(CATEGORY_OPTIONS[0]);
    setPrice("14999");
    setDemoUrl("/demos/urban-nest-coliving");
    setPreviewImage(
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80"
    );
    setDescription("");
    setHighlightsText("Mobile-first PG layout\nWhatsApp booking CTA");
    setIsActive(true);
    setIsFeatured(false);
    setError(null);
    setModalOpen(true);
  }

  function openEdit(t: Template) {
    setEditing(t);
    setName(t.name);
    setSlug(t.slug);
    setCategory(t.category);
    setPrice(String(t.price));
    setDemoUrl(t.demo_url);
    setPreviewImage(t.preview_image);
    setDescription(t.description);
    setHighlightsText((t.highlights ?? []).join("\n"));
    setIsActive(t.is_active);
    setIsFeatured(t.is_featured);
    setError(null);
    setModalOpen(true);
  }

  function handleImageFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) {
      setError("Please choose an image smaller than 1.5 MB or paste an image URL.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const highlights = highlightsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      category,
      price: Number(price) || 0,
      demo_url: demoUrl.trim(),
      preview_image: previewImage.trim(),
      description: description.trim(),
      highlights,
      is_active: isActive,
      is_featured: isFeatured,
    };

    try {
      const res = await fetch(
        editing ? `/api/admin/templates/${editing.id}` : "/api/admin/templates",
        {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to save template.");
        return;
      }

      if (editing) {
        setTemplates((prev) =>
          prev.map((item) => (item.id === editing.id ? data.template : item))
        );
      } else {
        setTemplates((prev) => [data.template, ...prev]);
      }

      setModalOpen(false);
      router.refresh();
    } catch {
      setError("Network error saving template.");
    } finally {
      setSaving(false);
    }
  }

  async function quickToggle(t: Template, field: "is_active" | "is_featured") {
    const nextValue = !t[field];
    const res = await fetch(`/api/admin/templates/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: nextValue }),
    });
    const data = await res.json();
    if (res.ok && data.template) {
      setTemplates((prev) =>
        prev.map((item) => (item.id === t.id ? data.template : item))
      );
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Template Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage PG templates, pricing, preview images, and featured visibility.
            Updates reflect live on the public marketplace.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-navy-800"
        >
          <Plus className="h-4 w-4" />
          Add New Template
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <div
            key={t.id}
            className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${
              t.is_active ? "border-slate-200" : "border-slate-200 opacity-65"
            }`}
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              {t.preview_image ? (
                <img
                  src={t.preview_image}
                  alt={t.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">
                  No preview image
                </div>
              )}
              <div className="absolute left-3 top-3 flex gap-1.5">
                <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-800 shadow-sm">
                  {t.category}
                </span>
                {t.is_featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-bold text-slate-950">
                    <Star className="h-3 w-3 fill-current" />
                    Featured
                  </span>
                )}
              </div>
              <span
                className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  t.is_active
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-700 text-white"
                }`}
              >
                {t.is_active ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900">{t.name}</h2>
                  <p className="font-mono text-[11px] text-slate-400">/{t.slug}</p>
                </div>
                <span className="text-sm font-bold text-slate-900">
                  {formatINR(t.price)}
                </span>
              </div>

              <p className="mt-2 line-clamp-2 flex-1 text-xs text-slate-600">
                {t.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => quickToggle(t, "is_active")}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                      t.is_active
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    {t.is_active ? "Active" : "Activate"}
                  </button>
                  <button
                    type="button"
                    onClick={() => quickToggle(t, "is_featured")}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                      t.is_featured
                        ? "border-amber-200 bg-amber-50 text-amber-700"
                        : "border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    {t.is_featured ? "Featured" : "Feature"}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {t.demo_url && (
                    <a
                      href={t.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                      title="Open demo"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openEdit(t)}
                    className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-navy-800"
                  >
                    <Edit3 className="h-3 w-3" />
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editing ? `Edit Template: ${editing.name}` : "Create New Template"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Template Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!editing) {
                        setSlug(
                          e.target.value
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, "")
                        );
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    URL Slug *
                  </label>
                  <input
                    required
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Starting Price (INR) *
                  </label>
                  <input
                    required
                    type="number"
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Demo URL
                  </label>
                  <input
                    type="text"
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="/demos/urban-nest-coliving"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Preview Image URL or Upload
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={previewImage}
                    onChange={(e) => setPreviewImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                  />
                  <label className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Highlights (one per line)
                </label>
                <textarea
                  rows={2}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-6">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600"
                  />
                  Active on Public Marketplace
                </label>
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600"
                  />
                  Featured Template
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  {editing ? "Save Template" : "Create Template"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
