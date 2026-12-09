"use client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import ServiceForm, { type ServicePayload } from "@/components/ServiceForm";
import PageHeader from "@/components/PageHeader";

export default function AddService() {
  const router = useRouter();

  const create = async (body: ServicePayload) => {
    try {
      await api("/api/admin/services", { method: "POST", body });
      toast.success("Service created successfully");
      router.push("/dashboard/admin/services");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create service");
    }
  };

  return (
    <>
      <PageHeader
        title="Add New Service"
        subtitle="Create a service customers can book"
      />
      <ServiceForm submitLabel="Create Service" onSubmit={create} />
    </>
  );
}
