import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchAdminDataset } from "@/lib/admin-data";
import { AdminShell } from "@/components/admin/AdminShell";
import { CustomersClient } from "@/components/admin/CustomersClient";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const [admin, data] = await Promise.all([requireAdminPage(), fetchAdminDataset()]);

  return (
    <AdminShell adminName={admin.profile.full_name} adminEmail={admin.email}>
      <CustomersClient
        customers={data.customers}
        orders={data.orders}
        enquiries={data.enquiries}
        payments={data.payments}
      />
    </AdminShell>
  );
}
