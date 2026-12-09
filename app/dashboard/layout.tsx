import Protected from "@/components/Protected";
import DashboardShell from "@/components/DashboardShell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Protected>
      <DashboardShell>{children}</DashboardShell>
    </Protected>
  );
}
