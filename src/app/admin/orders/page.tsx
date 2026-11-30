import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchAdminDataset } from "@/lib/admin-data";
import { AdminShell } from "@/components/admin/AdminShell";
import { OrdersTableClient } from "@/components/admin/OrdersTableClient";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ q }, admin, data] = await Promise.all([
    searchParams,
    requireAdminPage(),
    fetchAdminDataset(),
  ]);

  return (
    <AdminShell adminName={admin.profile.full_name} adminEmail={admin.email}>
      <OrdersTableClient
        orders={data.orders}
        templates={data.templates}
        initialQuery={q ?? ""}
      />
    </AdminShell>
  );
}
