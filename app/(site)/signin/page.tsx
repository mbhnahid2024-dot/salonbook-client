"use client";
import Link from "next/link";
import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { signIn, useSession } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import Field from "@/components/Field";
import PasswordInput from "@/components/PasswordInput";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
type FormData = z.infer<typeof schema>;

function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("redirect");
  const redirect =
    raw && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/dashboard"; // blocks open redirects
  const { data: session } = useSession();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (session?.user) router.replace(redirect);
  }, [session, redirect, router]);

  const onSubmit = async (v: FormData) => {
    const { error } = await signIn.email({
      email: v.email,
      password: v.password,
    });
    if (error) return toast.error(error.message || "Invalid email or password");
    clearToken();
    toast.success("Welcome back!");
    router.replace(redirect);
  };

  return (
    <div className="card w-full max-w-md p-6 sm:p-8">
      <h1 className="font-display text-3xl font-bold text-slate-900">
        Welcome back
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Sign in to manage your appointments.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 space-y-4"
        noValidate
      >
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
            placeholder="••••••"
            autoComplete="current-password"
            {...register("password")}
          />
        </Field>
        <button className="btn btn-primary w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" /> OR{" "}
        <span className="h-px flex-1 bg-slate-200" />
      </div>
      <button
        onClick={() =>
          signIn.social({ provider: "google", callbackURL: redirect })
        }
        className="btn btn-outline w-full"
      >
        Continue with Google
      </button>

      <p className="mt-6 text-center text-sm text-slate-600">
        New to SalonBook?{" "}
        <Link href="/signup" className="font-semibold text-brand-600">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default function SignInPage() {
  return (
    <div className="container-x flex justify-center py-12">
      <Suspense fallback={null}>
        <SignInForm />
      </Suspense>
    </div>
  );
}
