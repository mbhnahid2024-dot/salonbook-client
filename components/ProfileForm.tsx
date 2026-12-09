"use client";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Mail,
  Pencil,
  Phone,
  ShieldCheck,
  CalendarDays,
  X,
} from "lucide-react";
import { api } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { useSession } from "@/lib/auth-client";
import { fmtDateTime } from "@/lib/format";
import type { UserRow } from "@/lib/types";
import Avatar from "./Avatar";
import Field from "./Field";
import ImageUploader from "./ImageUploader";
import Loader from "./Loader";
import PageHeader from "./PageHeader";
import StatusBadge from "./StatusBadge";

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

function EditProfile({
  user,
  onCancel,
  onSaved,
}: {
  user: UserRow;
  onCancel: () => void;
  onSaved: () => void;
}) {
  const { refetch } = useSession();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user.name,
      phone: user.phone ?? "",
      image: user.image ?? "",
    },
  });
  const image = useWatch({ control, name: "image" });

  const onSubmit = async (v: FormData) => {
    try {
      await api("/api/users/me", { method: "PATCH", body: v });
      await refetch(); // updates the name and picture in the navbar and sidebar
      toast.success("Profile updated successfully");
      onSaved();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  };

  return (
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
          value={user.email}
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
      <div className="flex gap-3">
        <button className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Changes"}
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          <X size={16} /> Cancel
        </button>
      </div>
    </form>
  );
}

export default function ProfileForm() {
  const { data, loading, error, reload } = useApi<UserRow>("/api/users/me");
  const [editing, setEditing] = useState(false);

  if (loading) return <Loader text="Loading profile..." />;
  if (error || !data)
    return <p className="text-red-600">{error || "Could not load profile"}</p>;

  if (editing) {
    return (
      <>
        <PageHeader
          title="Edit Profile"
          subtitle="Update your personal information"
        />
        <EditProfile
          user={data}
          onCancel={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            reload();
          }}
        />
      </>
    );
  }

  const rows = [
    { icon: Mail, label: "Email", value: data.email },
    { icon: Phone, label: "Phone", value: data.phone || "Not added yet" },
    {
      icon: ShieldCheck,
      label: "Role",
      value: <span className="capitalize">{data.role ?? "customer"}</span>,
    },
    {
      icon: CalendarDays,
      label: "Member since",
      value: fmtDateTime(data.createdAt),
    },
  ];

  return (
    <>
      <PageHeader title="My Profile" subtitle="Your personal information">
        <button className="btn btn-primary" onClick={() => setEditing(true)}>
          <Pencil size={16} /> Edit Profile
        </button>
      </PageHeader>

      <div className="card max-w-xl overflow-hidden">
        <div className="flex items-center gap-4 bg-brand-50 p-6">
          <Avatar src={data.image || undefined} name={data.name} size={80} />
          <div className="min-w-0">
            <h2 className="truncate text-xl font-bold text-slate-900">
              {data.name}
            </h2>
            <div className="mt-1">
              <StatusBadge value={data.isBlocked ? "blocked" : "active"} />
            </div>
          </div>
        </div>
        <dl className="divide-y divide-slate-100">
          {rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 px-6 py-4">
              <Icon size={18} className="shrink-0 text-brand-600" />
              <dt className="w-32 shrink-0 text-sm text-slate-500">{label}</dt>
              <dd className="min-w-0 break-words text-sm font-medium text-slate-900">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
