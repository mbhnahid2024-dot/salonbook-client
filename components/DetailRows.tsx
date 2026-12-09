import type { ReactNode } from "react";

export default function DetailRows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="space-y-3 text-sm">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="flex justify-between gap-4 border-b border-slate-100 pb-2"
        >
          <dt className="text-slate-500">{k}</dt>
          <dd className="text-right font-medium">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
