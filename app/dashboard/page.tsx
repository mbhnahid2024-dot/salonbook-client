"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import Loader from "@/components/Loader";

export default function DashboardIndex() {
  const { data } = useSession();
  const router = useRouter();
  const role = data?.user?.role;

  useEffect(() => {
    if (role)
      router.replace(
        role === "admin" ? "/dashboard/admin" : "/dashboard/customer",
      );
  }, [role, router]);

  return <Loader text="Redirecting to your dashboard..." />;
}
