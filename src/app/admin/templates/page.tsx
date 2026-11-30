import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchAdminDataset } from "@/lib/admin-data";
import { AdminShell } from "@/components/admin/AdminShell";
import { TemplatesClient } from "@/components/admin/TemplatesClient";

export const dynamic = "force-dynamic";

export default async function AdminTemplatesPage() {
  const [admin, data] = await Promise.all([requireAdminPage(), fetchAdminDataset()]);

  return (
    <AdminShell adminName={admin.profile.full_name} adminEmail={admin.email}>
      <TemplatesClient initialTemplates={data.templates} />
    </AdminShell>
  );
}
