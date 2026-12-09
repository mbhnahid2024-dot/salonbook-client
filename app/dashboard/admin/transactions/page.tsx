"use client";
import { useApi } from "@/hooks/useApi";
import { fmtDate, fmtDateTime, money } from "@/lib/format";
import type { Transaction } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

const short = (id: string) =>
  id.length > 18 ? `${id.slice(0, 10)}...${id.slice(-6)}` : id;

export default function Transactions() {
  const { data, loading, error } = useApi<Transaction[]>(
    "/api/admin/transactions",
  );

  return (
    <>
      <PageHeader
        title="Transactions"
        subtitle="Payments recorded from verified Stripe events (read-only)"
      />
      {loading ? (
        <Loader text="Loading transactions..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : !data.length ? (
        <div className="card p-10 text-center text-slate-500">
          No transactions yet.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Service</th>
                <th>Appointment</th>
                <th>Amount</th>
                <th>Currency</th>
                <th>Stripe Session</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.map((t) => (
                <tr key={t._id}>
                  <td>
                    <p className="font-semibold">{t.customer?.name ?? "-"}</p>
                    <p className="text-xs text-slate-500">
                      {t.customer?.email}
                    </p>
                  </td>
                  <td>{t.service?.serviceName ?? "-"}</td>
                  <td>
                    {fmtDate(t.appointment?.appointmentDate)}{" "}
                    {t.appointment?.timeSlot}
                  </td>
                  <td>{money(t.amount)}</td>
                  <td className="uppercase">{t.currency}</td>
                  <td className="font-mono text-xs" title={t.stripeSessionId}>
                    {short(t.stripeSessionId)}
                  </td>
                  <td>
                    <StatusBadge value={t.status} />
                  </td>
                  <td>{fmtDateTime(t.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
