"use client";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import type { Service } from "@/lib/types";
import ServiceForm, { type ServicePayload } from "@/components/ServiceForm";
import PageHeader from "@/components/PageHeader";
import Loader from "@/components/Loader";

export default function EditService() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, loading, error } = useApi<Service>(`/api/admin/services/${id}`);

  const update = async (body: ServicePayload) => {
    try {
      await api(`/api/admin/services/${id}`, { method: "PUT", body });
      toast.success("Service updated successfully");
      router.push("/dashboard/admin/services");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not update service");
    }
  };

  if (loading) return <Loader text="Loading service..." />;
  if (error || !data)
    return <p className="text-red-600">{error || "Service not found"}</p>;

  return (
    <>
      <PageHeader title="Update Service" subtitle={data.serviceName} />
      <ServiceForm
        initial={data}
        submitLabel="Save Changes"
        onSubmit={update}
      />
    </>
  );
}
