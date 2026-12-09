"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {
  CalendarDays,
  CreditCard,
  History,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  Scissors,
  User,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

import { signOut, useSession } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import Logo from "./Logo";
import Avatar from "./Avatar";
import ThemeToggle from "./ThemeToggle";

type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const LINKS: Record<string, NavLink[]> = {
  customer: [
    {
      href: "/dashboard/customer",
      label: "Overview",
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/customer/appointments",
      label: "My Appointments",
      icon: CalendarDays,
    },
    {
      href: "/dashboard/customer/payments",
      label: "Payment History",
      icon: History,
    },
    {
      href: "/dashboard/customer/profile",
      label: "My Profile",
      icon: User,
    },
  ],

  admin: [
    {
      href: "/dashboard/admin",
      label: "Overview",
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/admin/services",
      label: "Manage Services",
      icon: Scissors,
    },
    {
      href: "/dashboard/admin/services/add",
      label: "Add Service",
      icon: PlusCircle,
    },
    {
      href: "/dashboard/admin/appointments",
      label: "Manage Appointments",
      icon: CalendarDays,
    },
    {
      href: "/dashboard/admin/users",
      label: "Manage Users",
      icon: Users,
    },
    {
      href: "/dashboard/admin/transactions",
      label: "Transactions",
      icon: CreditCard,
    },
    {
      href: "/dashboard/admin/profile",
      label: "My Profile",
      icon: User,
    },
  ],
};

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data } = useSession();
  const user = data?.user;

  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const links = LINKS[user?.role ?? ""] ?? [];

  // Highlight the most specific matching link.
  const active = links
    .filter(
      (link) => pathname === link.href || pathname.startsWith(link.href + "/"),
    )
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  const logout = async () => {
    try {
      await signOut();
      clearToken();
      toast.success("Logged out successfully");
      router.push("/");
    } catch {
      toast.error("Could not log out. Please try again.");
    }
  };

  const sidebar = (
    <nav className="flex flex-col gap-1 p-4">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          onClick={() => setOpen(false)}
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
            active === href
              ? "bg-brand-600 text-white"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Icon size={18} />
          {label}
        </Link>
      ))}

      <Link
        href="/"
        className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
      >
        <Home size={18} />
        Back to Website
      </Link>
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-lg p-2 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle sidebar"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>

          <Logo />

          <span className="hidden rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold capitalize text-brand-700 sm:inline">
            {user?.role} panel
          </span>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Avatar src={user?.image ?? undefined} name={user?.name} size={34} />

          <span className="hidden max-w-[140px] truncate text-sm font-medium sm:block">
            {user?.name}
          </span>

          <button
            type="button"
            onClick={logout}
            className="btn btn-outline btn-sm"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-slate-200 bg-white lg:block">
          {sidebar}
        </aside>

        {/* Mobile sidebar */}
        {open && (
          <div
            className="fixed inset-0 top-16 z-20 lg:hidden"
            onClick={() => setOpen(false)}
          >
            <div
              className="h-full w-64 bg-white shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebar}
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
