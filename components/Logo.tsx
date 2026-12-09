import Link from "next/link";
import { Scissors } from "lucide-react";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
        <Scissors size={18} />
      </span>
      <span
        className={`font-display text-xl font-bold ${light ? "text-white" : "text-slate-900"}`}
      >
        SalonBook
      </span>
    </Link>
  );
}
