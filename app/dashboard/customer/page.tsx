"use client";
import Link from "next/link";
import { CalendarDays, CheckCircle2, Clock, XCircle } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { useSession } from "@/lib/auth-client";
import StatCard from "@/components/StatCard";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";

interface Stats {
  total: number;
  pending: number;
  confirmed: number;
  cancelled: number;
}

export default function CustomerOverview() {
  const { data: session } = useSession();
  const { data, loading, error } = useApi<Stats>("/api/stats");

  return (
    <>
      <PageHeader
        title={`Welcome, ${session?.user?.name?.split(" ")[0] ?? ""}!`}
        subtitle="Here is a summary of your appointment requests"
      >
        <Link href="/services" className="btn btn-primary">
          Book a Service
        </Link>
      </PageHeader>
      {loading ? (
        <Loader text="Loading dashboard data..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total Appointment Requests"
            value={data.total}
            icon={CalendarDays}
          />
          <StatCard
            label="Pending Appointments"
            value={data.pending}
            icon={Clock}
            tone="amber"
          />
          <StatCard
            label="Confirmed Appointments"
            value={data.confirmed}
            icon={CheckCircle2}
            tone="green"
          />
          <StatCard
            label="Cancelled Appointments"
            value={data.cancelled}
            icon={XCircle}
            tone="red"
          />
        </div>
      )}
    </>
  );
}
