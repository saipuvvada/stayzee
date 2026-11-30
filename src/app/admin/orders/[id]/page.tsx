import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchOrderDetail } from "@/lib/admin-data";
import { AdminShell } from "@/components/admin/AdminShell";
import { OrderDetailClient } from "@/components/admin/OrderDetailClient";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [{ id }, admin] = await Promise.all([params, requireAdminPage()]);
  const { order, payments, notes, history } = await fetchOrderDetail(id);

  if (!order) {
    notFound();
  }

  return (
    <AdminShell adminName={admin.profile.full_name} adminEmail={admin.email}>
      <OrderDetailClient
        initialOrder={order}
        initialPayments={payments}
        initialNotes={notes}
        initialHistory={history}
      />
    </AdminShell>
  );
}
