"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { api } from "@/lib/api";
import Protected from "@/components/Protected";
import Loader from "@/components/Loader";

type State = "checking" | "paid" | "failed" | "delayed" | "missing";

const VIEW = {
  paid: {
    Icon: CheckCircle2,
    color: "text-green-600",
    title: "Payment successful!",
    text: "Your payment was verified by Stripe and your appointment is fully booked. See you soon!",
  },
  failed: {
    Icon: XCircle,
    color: "text-red-600",
    title: "Payment failed",
    text: "Your payment could not be completed. You can try again from My Appointments.",
  },
  delayed: {
    Icon: Clock,
    color: "text-amber-600",
    title: "Payment is processing",
    text: "We are still waiting for confirmation from Stripe. Please check My Appointments in a minute.",
  },
  missing: {
    Icon: XCircle,
    color: "text-red-600",
    title: "Invalid payment session",
    text: "No payment session was found.",
  },
} as const;

function Content() {
  const sid = useSearchParams().get("session_id");
  const [state, setState] = useState<State>(sid ? "checking" : "missing");

  useEffect(() => {
    if (!sid) return;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    let stop = false;
    const check = async () => {
      try {
        const { status } = await api<{ status: string }>(
          `/api/payments/session/${sid}`,
        );
        if (stop) return;
        if (status === "paid" || status === "failed") return setState(status);
      } catch {
        /* keep trying */
      }
      if (++tries >= 10) return !stop && setState("delayed");
      timer = setTimeout(check, 2000);
    };
    check();
    return () => {
      stop = true;
      clearTimeout(timer);
    };
  }, [sid]);

  if (state === "checking")
    return <Loader full text="Confirming your payment with Stripe..." />;
  const { Icon, color, title, text } = VIEW[state];

  return (
    <div className="container-x flex justify-center py-20">
      <div className="card max-w-md p-10 text-center">
        <Icon size={64} className={`mx-auto ${color}`} />
        <h1 className="mt-4 text-2xl font-bold">{title}</h1>
        <p className="mt-2 text-slate-500">{text}</p>
        <Link
          href="/dashboard/customer/appointments"
          className="btn btn-primary mt-6"
        >
          Go to My Appointments
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <Protected>
      <Suspense fallback={<Loader full />}>
        <Content />
      </Suspense>
    </Protected>
  );
}
