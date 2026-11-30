import { requireAdminPage } from "@/lib/supabase/auth";
import { fetchAdminDataset } from "@/lib/admin-data";
import { AdminShell, type AdminNotificationItem } from "@/components/admin/AdminShell";
import { DashboardOverviewClient } from "@/components/admin/DashboardOverviewClient";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const admin = await requireAdminPage();
  const data = await fetchAdminDataset();

  const notifications: AdminNotificationItem[] = [
    ...data.enquiries
      .filter((e) => e.status === "new")
      .slice(0, 3)
      .map((e) => ({
        id: `enq-${e.id}`,
        title: `New Enquiry: ${e.pg_name || e.customer?.name || e.enquiry_code}`,
        subtitle: `${e.city || "India"} • ${e.enquiry_code}`,
        href: "/admin/enquiries",
        time: formatDate(e.created_at),
      })),
    ...data.orders
      .filter((o) => o.status === "awaiting_approval" || o.status === "new_enquiry")
      .slice(0, 3)
      .map((o) => ({
        id: `ord-${o.id}`,
        title: `${o.order_number} — ${o.pg_name}`,
        subtitle: o.status === "awaiting_approval" ? "Awaiting customer approval" : "New website request",
        href: `/admin/orders/${o.id}`,
        time: formatDate(o.created_at),
      })),
  ];

  return (
    <AdminShell
      adminName={admin.profile.full_name}
      adminEmail={admin.email}
      notifications={notifications}
    >
      <DashboardOverviewClient
        orders={data.orders}
        enquiries={data.enquiries}
        customers={data.customers}
        payments={data.payments}
        templates={data.templates}
        packages={data.packages}
      />
    </AdminShell>
  );
}
