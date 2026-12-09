"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { money } from "@/lib/format";
import type { Service } from "@/lib/types";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";
import StatusBadge from "@/components/StatusBadge";
import ConfirmModal from "@/components/ConfirmModal";
import SafeImg from "@/components/SafeImg";

export default function ManageServices() {
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setQ(search.trim()), 400);
    return () => clearTimeout(t);
  }, [search]);

  const { data, loading, error, reload } = useApi<Service[]>(
    `/api/admin/services?search=${encodeURIComponent(q)}`,
  );
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const toggle = async (s: Service) => {
    const status = s.status === "active" ? "inactive" : "active";
    try {
      await api(`/api/admin/services/${s._id}/status`, {
        method: "PATCH",
        body: { status },
      });
      toast.success(
        status === "active" ? "Service activated" : "Service deactivated",
      );
      reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await api(`/api/admin/services/${deleteId}`, { method: "DELETE" });
      toast.success("Service deleted");
      reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setBusy(false);
      setDeleteId(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Manage Services"
        subtitle="Add, update, activate or delete salon services"
      >
        <Link href="/dashboard/admin/services/add" className="btn btn-primary">
          <Plus size={16} /> Add Service
        </Link>
      </PageHeader>

      <div className="relative mb-4 max-w-sm">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          className="input pl-9"
          placeholder="Search services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <Loader text="Loading services..." />
      ) : error || !data ? (
        <p className="text-red-600">{error}</p>
      ) : !data.length ? (
        <div className="card p-10 text-center text-slate-500">
          No services found.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Category</th>
                <th>Price</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((s) => (
                <tr key={s._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <SafeImg
                        src={s.image}
                        alt=""
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span className="font-semibold">{s.serviceName}</span>
                    </div>
                  </td>
                  <td>{s.category}</td>
                  <td>{money(s.price)}</td>
                  <td>{s.duration} min</td>
                  <td>
                    <button
                      onClick={() => toggle(s)}
                      title="Click to activate / deactivate"
                    >
                      <StatusBadge value={s.status} />
                    </button>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Link
                        href={`/dashboard/admin/services/${s._id}/edit`}
                        className="btn btn-outline btn-sm"
                      >
                        <Pencil size={14} /> Edit
                      </Link>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => setDeleteId(s._id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        open={!!deleteId}
        title="Delete this service?"
        message="This cannot be undone. Services with active appointments cannot be deleted; deactivate them instead."
        confirmText="Delete"
        danger
        loading={busy}
        onConfirm={remove}
        onClose={() => setDeleteId(null)}
      />
    </>
  );
}
