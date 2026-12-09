"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Search } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { fmtDateTime } from "@/lib/format";
import type { UserRow } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";
import Modal from "@/components/Modal";
import ConfirmModal from "@/components/ConfirmModal";
import DetailRows from "@/components/DetailRows";
import Avatar from "@/components/Avatar";

export default function ManageUsers() {
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setQ(search.trim()), 400);
    return () => clearTimeout(t);
  }, [search]);

  const { data, loading, error, reload } = useApi<UserRow[]>(
    `/api/admin/users?search=${encodeURIComponent(q)}`,
  );
  const [details, setDetails] = useState<UserRow | null>(null);
  const [target, setTarget] = useState<UserRow | null>(null);
  const [busy, setBusy] = useState(false);

  const toggleBlock = async () => {
    if (!target) return;
    setBusy(true);
    try {
      const { message } = await api<{ message: string }>(
        `/api/admin/users/${target._id}/block`,
        { method: "PATCH", body: { isBlocked: !target.isBlocked } },
      );
      toast.success(message);
      reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Action failed");
    } finally {
      setBusy(false);
      setTarget(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Manage Users"
        subtitle="View registered customers and block or unblock accounts"
      />
      <div className="relative mb-4 max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          className="input pl-9"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <Loader text="Loading users..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : !data.length ? (
        <div className="card p-10 text-center text-slate-500">
          No customers found.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((u) => (
                <tr key={u._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar src={u.image} name={u.name} size={34} />
                      <div>
                        <p className="font-semibold">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>{u.phone || "-"}</td>
                  <td>{fmtDateTime(u.createdAt)}</td>
                  <td>
                    <StatusBadge value={u.isBlocked ? "blocked" : "active"} />
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => setDetails(u)}
                      >
                        Details
                      </button>
                      <button
                        className={`btn btn-sm ${u.isBlocked ? "btn-primary" : "btn-danger"}`}
                        onClick={() => setTarget(u)}
                      >
                        {u.isBlocked ? "Unblock" : "Block"}
                      </button>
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
        title="User Details"
        onClose={() => setDetails(null)}
      >
        {details && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar src={details.image} name={details.name} size={64} />
              <div>
                <p className="text-lg font-bold">{details.name}</p>
                <p className="text-sm text-slate-500">{details.email}</p>
              </div>
            </div>
            <DetailRows
              rows={[
                ["Phone", details.phone || "-"],
                ["Joined", fmtDateTime(details.createdAt)],
              ]}
            />
            <StatusBadge value={details.isBlocked ? "blocked" : "active"} />
          </div>
        )}
      </Modal>

      <ConfirmModal
        open={!!target}
        title={target?.isBlocked ? "Unblock this user?" : "Block this user?"}
        message={
          target?.isBlocked
            ? "The user will be able to sign in and use the platform again."
            : "The user will be signed out and cannot access protected features."
        }
        confirmText={target?.isBlocked ? "Unblock" : "Block"}
        danger={!target?.isBlocked}
        loading={busy}
        onConfirm={toggleBlock}
        onClose={() => setTarget(null)}
      />
    </>
  );
}
