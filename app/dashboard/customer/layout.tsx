import Protected from "@/components/Protected";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Protected role="customer">{children}</Protected>;
}
