import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchAdminDataset } from "@/lib/admin-data";
import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiriesClient } from "@/components/admin/EnquiriesClient";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const [admin, data] = await Promise.all([requireAdminPage(), fetchAdminDataset()]);

  return (
    <AdminShell adminName={admin.profile.full_name} adminEmail={admin.email}>
      <EnquiriesClient
        initialEnquiries={data.enquiries}
        templates={data.templates}
        packages={data.packages}
      />
    </AdminShell>
  );
}
