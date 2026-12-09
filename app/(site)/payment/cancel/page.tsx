import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PaymentCancel() {
  return (
    <div className="container-x flex justify-center py-20">
      <div className="card max-w-md p-10 text-center">
        <XCircle size={64} className="mx-auto text-amber-500" />
        <h1 className="mt-4 text-2xl font-bold">Payment cancelled</h1>
        <p className="mt-2 text-slate-500">
          No money was charged. You can pay any time from your appointments
          page.
        </p>
        <Link
          href="/dashboard/customer/appointments"
          className="btn btn-primary mt-6"
        >
          Back to My Appointments
        </Link>
      </div>
    </div>
  );
}
