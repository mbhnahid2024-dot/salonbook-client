"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Clock, Tag } from "lucide-react";
import Protected from "@/components/Protected";
import Loader from "@/components/Loader";
import SafeImg from "@/components/SafeImg";
import BookingForm from "@/components/BookingForm";
import { useApi } from "@/hooks/useApi";
import { useSession } from "@/lib/auth-client";
import { money } from "@/lib/format";
import type { Service } from "@/lib/types";

function Details() {
  const { id } = useParams<{ id: string }>();
  const { data: session } = useSession();
  const {
    data: service,
    loading,
    error,
  } = useApi<Service>(`/api/services/${id}`, { auth: false });
  const [showForm, setShowForm] = useState(false);

  if (loading) return <Loader full text="Loading service..." />;
  if (error || !service) {
    return (
      <div className="container-x py-24 text-center">
        <h2 className="text-2xl font-bold text-slate-900">
          {error || "Service not found"}
        </h2>
        <Link href="/services" className="btn btn-primary mt-6">
          Back to Services
        </Link>
      </div>
    );
  }

  const isAdmin = session?.user?.role === "admin";

  return (
    <div className="container-x py-12">
      <Link href="/services" className="text-sm font-medium text-brand-600">
        ← Back to services
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <SafeImg
          src={service.image}
          alt={service.serviceName}
          className="h-80 w-full rounded-2xl object-cover lg:h-[420px]"
        />
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            <Tag size={12} /> {service.category}
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            {service.serviceName}
          </h1>
          <p className="mt-4 leading-relaxed text-slate-600">
            {service.description}
          </p>
          <div className="mt-6 flex items-center gap-6">
            <span className="text-3xl font-bold text-brand-600">
              {money(service.price)}
            </span>
            <span className="flex items-center gap-1 text-slate-500">
              <Clock size={16} /> {service.duration} minutes
            </span>
          </div>
          <div className="mt-8">
            {isAdmin ? (
              <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-700">
                Admins cannot submit customer appointment requests.
              </p>
            ) : !showForm ? (
              <button
                className="btn btn-primary px-6 py-3"
                onClick={() => setShowForm(true)}
              >
                Book Appointment
              </button>
            ) : (
              <BookingForm service={service} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceDetailsPage() {
  return (
    <Protected>
      <Details />
    </Protected>
  );
}
