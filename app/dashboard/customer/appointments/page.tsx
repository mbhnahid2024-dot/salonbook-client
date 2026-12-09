"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { fmtDate, fmtDateTime, money } from "@/lib/format";
import type { Appointment } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import ConfirmModal from "@/components/ConfirmModal";
import DetailRows from "@/components/DetailRows";
import SafeImg from "@/components/SafeImg";

export default function MyAppointments() {
  const { data, loading, error, reload } = useApi<Appointment[]>(
    "/api/appointments/mine",
  );
  const [details, setDetails] = useState<Appointment | null>(null);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [busy, setBusy] = useState("");

  const cancel = async () => {
    if (!cancelId) return;
    setBusy(cancelId);
    try {
      await api(`/api/appointments/${cancelId}/cancel`, { method: "PATCH" });
      toast.success("Appointment request cancelled");
      reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not cancel");
    } finally {
      setBusy("");
      setCancelId(null);
    }
  };

  const payNow = async (id: string) => {
    setBusy(id);
    try {
      const { url } = await api<{ url: string }>("/api/payments/checkout", {
        method: "POST",
        body: { appointmentId: id },
      });
      window.location.assign(url); // go to Stripe Checkout // go to Stripe Checkout
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not start payment");
      setBusy("");
    }
  };

  return (
    <>
      <PageHeader
        title="My Appointments"
        subtitle="Track, cancel and pay for your appointment requests"
      />
      {loading ? (
        <Loader text="Loading your appointments..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : !data.length ? (
        <div className="card p-10 text-center text-slate-500">
          You have no appointment requests yet.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Price</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Requested</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((a) => (
                <tr key={a._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <SafeImg
                        src={a.service?.image}
                        alt=""
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold">
                          {a.service?.serviceName ?? "Deleted service"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {a.service?.category}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>{fmtDate(a.appointmentDate)}</td>
                  <td>{a.timeSlot}</td>
                  <td>{money(a.servicePrice)}</td>
                  <td>
                    <StatusBadge value={a.status} />
                  </td>
                  <td>
                    <StatusBadge value={a.paymentStatus} />
                  </td>
                  <td>{fmtDateTime(a.createdAt)}</td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => setDetails(a)}
                      >
                        Details
                      </button>
                      {a.status === "pending" && (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => setCancelId(a._id)}
                        >
                          Cancel
                        </button>
                      )}
                      {a.status === "confirmed" &&
                        a.paymentStatus === "unpaid" && (
                          <button
                            className="btn btn-primary btn-sm"
                            disabled={busy === a._id}
                            onClick={() => payNow(a._id)}
                          >
                            {busy === a._id ? "Redirecting..." : "Pay Now"}
                          </button>
                        )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={!!details}
        title="Appointment Details"
        onClose={() => setDetails(null)}
      >
        {details && (
          <div className="space-y-3">
            <DetailRows
              rows={[
                ["Service", details.service?.serviceName ?? "-"],
                ["Category", details.service?.category ?? "-"],
                [
                  "Duration",
                  details.service ? `${details.service.duration} min` : "-",
                ],
                ["Date", fmtDate(details.appointmentDate)],
                ["Time", details.timeSlot],
                ["Price", money(details.servicePrice)],
                ["Message", details.message || "-"],
                ["Requested on", fmtDateTime(details.createdAt)],
              ]}
            />
            <div className="flex gap-2">
              <StatusBadge value={details.status} />
              <StatusBadge value={details.paymentStatus} />
            </div>
          </div>
        )}
      </Modal>

      <ConfirmModal
        open={!!cancelId}
        title="Cancel appointment request?"
        message="This pending request will be cancelled and the time slot will be released."
        confirmText="Yes, cancel"
        danger
        loading={!!busy && busy === cancelId}
        onConfirm={cancel}
        onClose={() => setCancelId(null)}
      />
    </>
  );
}
