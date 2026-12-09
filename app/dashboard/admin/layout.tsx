import Protected from "@/components/Protected";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Protected role="admin">{children}</Protected>;
}
