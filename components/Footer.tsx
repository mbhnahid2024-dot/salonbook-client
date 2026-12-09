import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { SALON } from "@/lib/constants";

const SOCIALS = [
  ["Facebook", "https://facebook.com"],
  ["Instagram", "https://instagram.com"],
  ["X", "https://x.com"],
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed">
            Book hair, skin, nail and spa services online. Pick a service,
            choose a time and relax. We take care of the rest.
          </p>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                Browse Services
              </Link>
            </li>
            <li>
              <Link href="/signin" className="hover:text-white">
                Sign In
              </Link>
            </li>
            <li>
              <Link href="/signup" className="hover:text-white">
                Sign Up
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <Phone size={16} className="mt-0.5 shrink-0" /> {SALON.phone}
            </li>
            <li className="flex gap-2">
              <Mail size={16} className="mt-0.5 shrink-0" /> {SALON.email}
            </li>
            <li className="flex gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {SALON.address}
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 font-semibold text-white">Opening Hours</h4>
          <ul className="space-y-2 text-sm">
            {SALON.hours.map((h) => (
              <li key={h} className="flex gap-2">
                <Clock size={16} className="mt-0.5 shrink-0" /> {h}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map(([n, u]) => (
              <a
                key={n}
                href={u}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-600 px-3 py-1 text-xs hover:bg-brand-600 hover:text-white"
              >
                {n}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} SalonBook. All rights reserved.
      </div>
    </footer>
  );
}
