const styles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-blue-100 text-blue-700",
  cancelled: "bg-red-100 text-red-700",
  paid: "bg-green-100 text-green-700",
  unpaid: "bg-slate-100 text-slate-600",
  failed: "bg-red-100 text-red-700",
  active: "bg-green-100 text-green-700",
  inactive: "bg-slate-200 text-slate-600",
  blocked: "bg-red-100 text-red-700",
};

export default function StatusBadge({ value }: { value: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles[value] ?? "bg-slate-100 text-slate-600"}`}
    >
      {value}
    </span>
  );
}
