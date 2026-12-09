"use client";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ApiError, api } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { TIME_SLOTS } from "@/lib/constants";
import { todayISO } from "@/lib/format";
import type { Service } from "@/lib/types";
import Field from "./Field";

const schema = z.object({
  date: z.string().min(1, "Please choose a date"),
  timeSlot: z.string().min(1, "Please select a time slot"),
  message: z.string().max(300, "Message must be under 300 characters"),
});
type FormData = z.infer<typeof schema>;

export default function BookingForm({ service }: { service: Service }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { date: "", timeSlot: "", message: "" },
  });
  const date = useWatch({ control, name: "date" });
  const slot = useWatch({ control, name: "timeSlot" });

  const slots = useApi<{ booked: string[] }>(
    date
      ? `/api/appointments/slots?serviceId=${service._id}&date=${date}`
      : null,
  );
  const booked = slots.data?.booked ?? [];

  const onSubmit = async (v: FormData) => {
    try {
      await api("/api/appointments", {
        method: "POST",
        body: {
          serviceId: service._id,
          appointmentDate: v.date,
          timeSlot: v.timeSlot,
          message: v.message,
        },
      });
      toast.success(
        "Appointment request submitted! Waiting for admin confirmation.",
      );
      router.push("/dashboard/customer/appointments");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Booking failed");
      if (e instanceof ApiError && e.status === 409) {
        setValue("timeSlot", "");
        slots.reload();
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-6 space-y-5 border-t border-slate-200 pt-6"
      noValidate
    >
      <Field label="Appointment Date" error={errors.date?.message}>
        <input
          type="date"
          className="input"
          min={todayISO()}
          {...register("date", { onChange: () => setValue("timeSlot", "") })}
        />
      </Field>

      <Field label="Available Time Slot" error={errors.timeSlot?.message}>
        {!date ? (
          <p className="text-sm text-slate-500">
            Select a date to see available slots.
          </p>
        ) : slots.loading ? (
          <p className="text-sm text-slate-500">Checking availability...</p>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {TIME_SLOTS.map((t) => {
              const taken = booked.includes(t);
              return (
                <button
                  type="button"
                  key={t}
                  disabled={taken}
                  onClick={() =>
                    setValue("timeSlot", t, { shouldValidate: true })
                  }
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
                    taken
                      ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through"
                      : slot === t
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-slate-300 hover:border-brand-500"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        )}
      </Field>

      <Field
        label="Additional Message (optional)"
        error={errors.message?.message}
      >
        <textarea
          rows={3}
          className="input"
          placeholder="Any special request?"
          {...register("message")}
        />
      </Field>

      <button className="btn btn-primary w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting request..." : "Submit Appointment Request"}
      </button>
    </form>
  );
}
