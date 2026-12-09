import Link from "next/link";
import { Clock } from "lucide-react";
import type { Service } from "@/lib/types";
import { money } from "@/lib/format";
import SafeImg from "./SafeImg";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="card flex flex-col overflow-hidden transition hover:shadow-md">
      <SafeImg
        src={service.image}
        alt={service.serviceName}
        className="h-48 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <span className="w-fit rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
          {service.category}
        </span>
        <h3 className="mt-3 text-lg font-bold text-slate-900">
          {service.serviceName}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">
          {service.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-lg font-bold text-brand-600">
            {money(service.price)}
          </span>
          <span className="flex items-center gap-1 text-slate-500">
            <Clock size={14} /> {service.duration} min
          </span>
        </div>
        <Link
          href={`/services/${service._id}`}
          className="btn btn-primary mt-4 w-full"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
