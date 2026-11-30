import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchAdminDataset } from "@/lib/admin-data";
import { AdminShell } from "@/components/admin/AdminShell";
import { AnalyticsClient } from "@/components/admin/AnalyticsClient";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const [admin, data] = await Promise.all([requireAdminPage(), fetchAdminDataset()]);

  return (
    <AdminShell adminName={admin.profile.full_name} adminEmail={admin.email}>
      <AnalyticsClient
        orders={data.orders}
        enquiries={data.enquiries}
        payments={data.payments}
        templates={data.templates}
        packages={data.packages}
      />
    </AdminShell>
  );
}
