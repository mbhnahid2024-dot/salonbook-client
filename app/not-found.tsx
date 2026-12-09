import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-brand-50 px-4 text-center">
      <Logo />
      <h1 className="font-display text-7xl font-bold text-brand-600">404</h1>
      <p className="text-lg text-slate-600">
        Oops! The page you are looking for does not exist.
      </p>
      <Link href="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
}
