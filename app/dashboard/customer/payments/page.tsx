"use client";
import { useApi } from "@/hooks/useApi";
import { fmtDate, fmtDateTime, money } from "@/lib/format";
import type { Transaction } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";

export default function PaymentHistory() {
  const { data, loading, error } = useApi<Transaction[]>("/api/payments/mine");

  return (
    <>
      <PageHeader
        title="Payment History"
        subtitle="Payments recorded from verified Stripe events"
      />
      {loading ? (
        <Loader text="Loading payments..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : !data.length ? (
        <div className="card p-10 text-center text-slate-500">
          No payments yet.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Appointment</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.map((t) => (
                <tr key={t._id}>
                  <td>{t.service?.serviceName ?? "-"}</td>
                  <td>
                    {fmtDate(t.appointment?.appointmentDate)}{" "}
                    {t.appointment?.timeSlot}
                  </td>
                  <td>
                    {money(t.amount)} {t.currency.toUpperCase()}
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
