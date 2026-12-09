"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react";

import { signOut, useSession } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import Logo from "./Logo";
import Avatar from "./Avatar";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const pathname = usePathname();
  const router = useRouter();

  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);

  const links = user
    ? [
        { href: "/", label: "Home" },
        { href: "/services", label: "Browse Services" },
        { href: "/salon", label: "Salon Details" },
        { href: "/dashboard", label: "Dashboard" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/services", label: "Browse Services" },
      ];

  const logout = async () => {
    try {
      await signOut();
      clearToken();
      setDrop(false);
      setMenu(false);
      toast.success("Logged out successfully");
      router.push("/");
    } catch {
      toast.error("Could not log out. Please try again.");
    }
  };

  const linkCls = (href: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      pathname === href
        ? "bg-brand-50 text-brand-700"
        : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <Logo />

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkCls(link.href)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />

          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-100" />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDrop(!drop)}
                aria-expanded={drop}
                aria-label="Open profile menu"
                className="flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-3 hover:bg-slate-50"
              >
                <Avatar
                  src={user.image ?? undefined}
                  name={user.name}
                  size={32}
                />

                <span className="max-w-[120px] truncate text-sm font-medium">
                  {user.name}
                </span>

                <ChevronDown size={16} />
              </button>

              {drop && (
                <div
                  className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
                  onMouseLeave={() => setDrop(false)}
                >
                  <p className="truncate px-3 py-2 text-sm font-semibold text-slate-900">
                    {user.name}
                  </p>

                  <Link
                    href="/dashboard"
                    onClick={() => setDrop(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-50"
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={logout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/signin" className="btn btn-outline">
                Sign In
              </Link>

              <Link href="/signup" className="btn btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            className="rounded-lg p-2"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle menu"
            aria-expanded={menu}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menu && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenu(false)}
                className={linkCls(link.href)}
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <>
                <p className="mt-2 border-t pt-3 text-sm font-semibold">
                  {user.name}
                </p>

                <button
                  type="button"
                  onClick={logout}
                  className="btn btn-outline mt-1 text-red-600"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2 border-t pt-3">
                <Link
                  href="/signin"
                  onClick={() => setMenu(false)}
                  className="btn btn-outline flex-1"
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  onClick={() => setMenu(false)}
                  className="btn btn-primary flex-1"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
