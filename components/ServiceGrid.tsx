import type { Service } from "@/lib/types";
import ServiceCard from "./ServiceCard";
import Loader from "./Loader";

export default function ServiceGrid({
  services,
  loading,
  error,
}: {
  services: Service[] | null;
  loading: boolean;
  error: string;
}) {
  if (loading) return <Loader text="Fetching services..." />;
  if (error) return <p className="py-12 text-center text-red-600">{error}</p>;
  if (!services?.length)
    return (
      <p className="py-12 text-center text-slate-500">No services found.</p>
    );
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <ServiceCard key={s._id} service={s} />
      ))}
    </div>
  );
}
