export default function Loader({
  text = "Loading...",
  full = false,
}: {
  text?: string;
  full?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${full ? "min-h-[60vh]" : "py-16"}`}
    >
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
      <p className="text-sm text-slate-500">{text}</p>
    </div>
  );
}
