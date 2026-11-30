import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const name = String(body.name ?? "").trim();
  const slug = String(body.slug ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const category = String(body.category ?? "").trim();
  const description = String(body.description ?? "").trim();
  const previewImage = String(body.preview_image ?? "").trim();
  const demoUrl = String(body.demo_url ?? `/demos/${slug}`).trim();
  const price = Math.max(0, Number(body.price ?? 0));

  if (!name || !slug || !category) {
    return NextResponse.json(
      { error: "Name, slug, and category are required." },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("templates")
    .insert({
      name,
      slug,
      category,
      description,
      preview_image: previewImage,
      demo_url: demoUrl,
      price,
      is_active: body.is_active !== false,
      is_featured: Boolean(body.is_featured),
      highlights: Array.isArray(body.highlights) ? body.highlights : [],
      sort_order: Number(body.sort_order ?? 10),
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ template: data }, { status: 201 });
}
