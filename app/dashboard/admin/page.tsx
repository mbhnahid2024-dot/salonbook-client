"use client";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  Scissors,
  Users,
} from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { money } from "@/lib/format";
import StatCard from "@/components/StatCard";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";

interface Stats {
  totalCustomers: number;
  activeServices: number;
  totalAppointments: number;
  pending: number;
  confirmed: number;
  successfulPayments: number;
  revenue: number;
}

export default function AdminOverview() {
  const { data, loading, error } = useApi<Stats>("/api/admin/stats");

  return (
    <>
      <PageHeader
        title="Admin Overview"
        subtitle="Salon performance at a glance"
      />
      {loading ? (
        <Loader text="Loading dashboard data..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            label="Total Registered Customers"
            value={data.totalCustomers}
            icon={Users}
          />
          <StatCard
            label="Total Active Services"
            value={data.activeServices}
            icon={Scissors}
            tone="blue"
          />
          <StatCard
            label="Total Appointment Requests"
            value={data.totalAppointments}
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
            label="Successful Payments"
            value={`${data.successfulPayments} (${money(data.revenue)})`}
            icon={CreditCard}
            tone="green"
          />
        </div>
      )}
    </>
  );
}
