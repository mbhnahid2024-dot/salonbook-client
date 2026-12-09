"use client";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { signOut } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import type { Role } from "@/lib/types";
import Loader from "./Loader";

export default function Protected({
  role,
  children,
}: {
  role?: Role;
  children: ReactNode;
}) {
  const { user, ready } = useRequireAuth(role);
  const router = useRouter();

  // Loader while the session loads: a page refresh never flashes an error or the sign-in page.
  if (!ready || !user) return <Loader full text="Checking access..." />;

  if (user.isBlocked) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
        <h2 className="text-2xl font-bold text-red-600">Account blocked</h2>
        <p className="max-w-md text-slate-600">
          Your account has been blocked by the administrator. Please contact the
          salon for help.
        </p>
        <button
          className="btn btn-outline"
          onClick={async () => {
            await signOut();
            clearToken();
            router.push("/");
          }}
        >
          Logout
        </button>
      </div>
    );
  }
  return <>{children}</>;
}
