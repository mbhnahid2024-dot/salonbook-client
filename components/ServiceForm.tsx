"use client";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CATEGORY_NAMES } from "@/lib/constants";
import type { Service } from "@/lib/types";
import Field from "./Field";
import ImageUploader from "./ImageUploader";

const schema = z.object({
  serviceName: z.string().trim().min(2, "Service name is required"),
  category: z.string().min(1, "Please select a category"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),
  price: z
    .string()
    .refine((v) => Number(v) > 0, "Price must be a positive number"),
  duration: z
    .string()
    .refine(
      (v) => Number(v) > 0 && Number.isInteger(Number(v)),
      "Duration must be a positive whole number",
    ),
  image: z.string().min(1, "Please upload a service image"),
  status: z.enum(["active", "inactive"]),
});
type FormData = z.infer<typeof schema>;

export interface ServicePayload {
  serviceName: string;
  category: string;
  description: string;
  price: number;
  duration: number;
  image: string;
  status: "active" | "inactive";
}

interface Props {
  initial?: Service;
  submitLabel: string;
  onSubmit: (data: ServicePayload) => Promise<void>;
}

export default function ServiceForm({ initial, submitLabel, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      serviceName: initial?.serviceName ?? "",
      category: initial?.category ?? "",
      description: initial?.description ?? "",
      price: initial ? String(initial.price) : "",
      duration: initial ? String(initial.duration) : "",
      image: initial?.image ?? "",
      status: initial?.status ?? "active",
    },
  });
  const image = useWatch({ control, name: "image" });

  const submit = (v: FormData) =>
    onSubmit({ ...v, price: Number(v.price), duration: Number(v.duration) });

  return (
    <form
      onSubmit={handleSubmit(submit, () =>
        toast.error("Please fix the form errors"),
      )}
      className="card max-w-2xl space-y-5 p-6"
      noValidate
    >
      <Field label="Service Name" error={errors.serviceName?.message}>
        <input
          className="input"
          placeholder="e.g. Classic Haircut"
          {...register("serviceName")}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category" error={errors.category?.message}>
          <select className="input" {...register("category")}>
            <option value="">Select category</option>
            {CATEGORY_NAMES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Status">
          <select className="input" {...register("status")}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </Field>
        <Field label="Price (USD)" error={errors.price?.message}>
          <input
            type="number"
            min="0"
            step="0.01"
            className="input"
            {...register("price")}
          />
        </Field>
        <Field
          label="Estimated Duration (minutes)"
          error={errors.duration?.message}
        >
          <input
            type="number"
            min="1"
            className="input"
            {...register("duration")}
          />
        </Field>
      </div>
      <Field label="Description" error={errors.description?.message}>
        <textarea rows={4} className="input" {...register("description")} />
      </Field>
      <div>
        <ImageUploader
          kind="service"
          label="Service Image"
          value={image}
          onChange={(url) => setValue("image", url, { shouldValidate: true })}
        />
        {errors.image && (
          <p className="mt-1 text-xs text-red-600">{errors.image.message}</p>
        )}
      </div>
      <button className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
