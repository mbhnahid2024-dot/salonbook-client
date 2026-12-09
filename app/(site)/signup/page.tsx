"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { signIn, signUp } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import Field from "@/components/Field";
import ImageUploader from "@/components/ImageUploader";
import PasswordInput from "@/components/PasswordInput";

const schema = z.object({
  name: z.string().trim().min(2, "Full name is required"),
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(6, "Minimum 6 characters")
    .regex(/[A-Z]/, "Add at least one uppercase letter")
    .regex(/[a-z]/, "Add at least one lowercase letter"),
  image: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

export default function SignUpPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  const image = useWatch({ control, name: "image" });

  const onSubmit = async (v: FormData) => {
    const { error } = await signUp.email({
      name: v.name,
      email: v.email,
      password: v.password,
      image: v.image || undefined,
    });
    if (error) return toast.error(error.message || "Registration failed");
    clearToken();
    toast.success("Account created successfully!");
    router.replace("/dashboard"); // dashboard redirects by role (new accounts are customers)
  };

  return (
    <div className="container-x flex justify-center py-12">
      <div className="card w-full max-w-md p-6 sm:p-8">
        <h1 className="font-display text-3xl font-bold text-slate-900">
          Create account
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Join SalonBook to book your next appointment.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit, () =>
            toast.error("Please fix the form errors"),
          )}
          className="mt-6 space-y-4"
          noValidate
        >
          <Field label="Full Name" error={errors.name?.message}>
            <input
              className="input"
              placeholder="Jane Doe"
              {...register("name")}
            />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input
              type="email"
              className="input"
              placeholder="you@example.com"
              {...register("email")}
            />
          </Field>
          <Field label="Password" error={errors.password?.message}>
            <PasswordInput
              placeholder="Min 6 chars, upper + lower case"
              autoComplete="new-password"
              {...register("password")}
            />
          </Field>
          <ImageUploader
            kind="signup"
            label="Profile Image (optional)"
            value={image}
            onChange={(url) => setValue("image", url)}
            allowUrl
          />
          <button className="btn btn-primary w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <span className="h-px flex-1 bg-slate-200" /> OR{" "}
          <span className="h-px flex-1 bg-slate-200" />
        </div>
        <button
          onClick={() =>
            signIn.social({ provider: "google", callbackURL: "/dashboard" })
          }
          className="btn btn-outline w-full"
        >
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/signin" className="font-semibold text-brand-600">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
