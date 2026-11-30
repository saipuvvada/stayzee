import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const supabase = await createServerSupabaseClient();

  const updates: Record<string, unknown> = {};
  if (body.name !== undefined) updates.name = String(body.name).trim();
  if (body.slug !== undefined) updates.slug = String(body.slug).trim().toLowerCase();
  if (body.category !== undefined) updates.category = String(body.category).trim();
  if (body.description !== undefined) updates.description = String(body.description).trim();
  if (body.preview_image !== undefined) updates.preview_image = String(body.preview_image).trim();
  if (body.demo_url !== undefined) updates.demo_url = String(body.demo_url).trim();
  if (body.price !== undefined) updates.price = Math.max(0, Number(body.price));
  if (body.is_active !== undefined) updates.is_active = Boolean(body.is_active);
  if (body.is_featured !== undefined) updates.is_featured = Boolean(body.is_featured);
  if (body.highlights !== undefined) updates.highlights = body.highlights;
  if (body.sort_order !== undefined) updates.sort_order = Number(body.sort_order);

  const { data, error } = await supabase
    .from("templates")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ template: data });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.from("templates").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
