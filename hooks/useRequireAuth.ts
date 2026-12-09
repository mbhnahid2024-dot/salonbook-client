"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import type { Role } from "@/lib/types";

export function useRequireAuth(role?: Role) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const user = session?.user;
  const roleOk = !role || user?.role === role;

  useEffect(() => {
    if (isPending) return;
    if (!user)
      router.replace(`/signin?redirect=${encodeURIComponent(pathname)}`);
    else if (!roleOk) router.replace("/dashboard");
  }, [isPending, user, roleOk, pathname, router]);

  return { user, ready: !isPending && !!user && roleOk };
}
