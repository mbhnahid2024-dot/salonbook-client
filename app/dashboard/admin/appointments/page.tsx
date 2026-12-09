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
import Avatar from "@/components/Avatar";

export default function ManageAppointments() {
  const [filter, setFilter] = useState("");
  const { data, loading, error, reload } = useApi<Appointment[]>(
    `/api/admin/appointments${filter ? `?status=${filter}` : ""}`,
  );
  const [details, setDetails] = useState<Appointment | null>(null);
  const [action, setAction] = useState<{
    id: string;
    type: "confirm" | "cancel";
  } | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (!action) return;
    setBusy(true);
    try {
      const { message } = await api<{ message: string }>(
        `/api/admin/appointments/${action.id}/${action.type}`,
        { method: "PATCH" },
      );
      toast.success(message);
      reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
      setAction(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Manage Appointments"
        subtitle="Review, confirm or cancel customer requests"
      >
        <select
          className="input w-44"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </PageHeader>

      {loading ? (
        <Loader text="Loading appointments..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : !data.length ? (
        <div className="card p-10 text-center text-slate-500">
          No appointments found.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Service</th>
                <th>Date & Time</th>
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
                      <Avatar
                        src={a.customer?.image}
                        name={a.customer?.name}
                        size={32}
                      />
                      <div>
                        <p className="font-semibold">
                          {a.customer?.name ?? "Unknown"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {a.customer?.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>{a.service?.serviceName ?? "Deleted service"}</td>
                  <td>
                    {fmtDate(a.appointmentDate)}
                    <br />
                    <span className="text-xs text-slate-500">{a.timeSlot}</span>
                  </td>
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
                          className="btn btn-primary btn-sm"
                          onClick={() =>
                            setAction({ id: a._id, type: "confirm" })
                          }
                        >
                          Confirm
                        </button>
                      )}
                      {a.status !== "cancelled" &&
                        a.paymentStatus === "unpaid" && (
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              setAction({ id: a._id, type: "cancel" })
                            }
                          >
                            Cancel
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
                ["Customer", details.customer?.name ?? "-"],
                ["Email", details.customer?.email ?? "-"],
                ["Phone", details.customer?.phone || "-"],
                ["Service", details.service?.serviceName ?? "-"],
                ["Date", fmtDate(details.appointmentDate)],
                ["Time", details.timeSlot],
                ["Price", money(details.servicePrice)],
                ["Customer message", details.message || "-"],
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
        open={!!action}
        title={
          action?.type === "confirm"
            ? "Confirm this appointment?"
            : "Cancel this appointment?"
        }
        message={
          action?.type === "confirm"
            ? "The customer will be able to pay for this appointment."
            : "The time slot will be released and the customer will see it as cancelled."
        }
        confirmText={
          action?.type === "confirm" ? "Confirm" : "Cancel appointment"
        }
        danger={action?.type === "cancel"}
        loading={busy}
        onConfirm={run}
        onClose={() => setAction(null)}
      />
    </>
  );
}
