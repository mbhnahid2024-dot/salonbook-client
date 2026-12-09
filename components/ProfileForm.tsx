"use client";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { useSession } from "@/lib/auth-client";
import type { UserRow } from "@/lib/types";
import Field from "./Field";
import ImageUploader from "./ImageUploader";
import Loader from "./Loader";
import PageHeader from "./PageHeader";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || /^[0-9+\-\s()]{7,20}$/.test(v),
      "Invalid phone number",
    ),
  image: z.string(),
});
type FormData = z.infer<typeof schema>;

export default function ProfileForm() {
  const { data, loading, error } = useApi<UserRow>("/api/users/me");
  const { refetch } = useSession();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    values: data
      ? { name: data.name, phone: data.phone, image: data.image }
      : undefined,
  });
  const image = useWatch({ control, name: "image" });

  if (loading) return <Loader text="Loading profile..." />;
  if (error || !data)
    return <p className="text-red-600">{error || "Could not load profile"}</p>;

  const onSubmit = async (v: FormData) => {
    try {
      await api("/api/users/me", { method: "PATCH", body: v });
      await refetch();
      toast.success("Profile updated successfully");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  };

  return (
    <>
      <PageHeader
        title="My Profile"
        subtitle="Update your personal information"
      />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="card max-w-xl space-y-5 p-6"
        noValidate
      >
        <ImageUploader
          kind="profile"
          label="Profile Image"
          value={image}
          onChange={(url) => setValue("image", url, { shouldDirty: true })}
          allowUrl
        />
        <Field label="Full Name" error={errors.name?.message}>
          <input className="input" {...register("name")} />
        </Field>
        <Field label="Email">
          <input
            className="input bg-slate-50"
            value={data.email}
            disabled
            readOnly
          />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <input
            className="input"
            placeholder="+880 1XXXXXXXXX"
            {...register("phone")}
          />
        </Field>
        <Field label="Role">
          <input
            className="input bg-slate-50 capitalize"
            value={data.role ?? "customer"}
            disabled
            readOnly
          />
        </Field>
        <button className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </>
  );
}
