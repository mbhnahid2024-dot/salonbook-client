"use client";
import Link from "next/link";
import {
  Award,
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Protected from "@/components/Protected";
import { SALON } from "@/lib/constants";

const PERKS = [
  {
    icon: Award,
    title: "Expert professionals",
    text: "Certified stylists with years of experience.",
  },
  {
    icon: Heart,
    title: "Premium products",
    text: "Gentle, high-quality and skin-friendly brands.",
  },
  {
    icon: ShieldCheck,
    title: "Clean & safe",
    text: "Sterilised tools and hygiene-first practices.",
  },
];

export default function SalonPage() {
  return (
    <Protected>
      <div className="container-x py-12">
        <h1 className="section-title">About SalonBook</h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          A modern salon where skilled stylists, therapists and makeup artists
          help you look and feel your best, in a calm and welcoming space.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PERKS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6">
              <Icon className="text-brand-600" />
              <h3 className="mt-3 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card space-y-4 p-6">
            <h3 className="text-lg font-bold">Contact & Address</h3>
            <p className="flex gap-3 text-sm">
              <Phone size={18} className="shrink-0 text-brand-600" />{" "}
              {SALON.phone}
            </p>
            <p className="flex gap-3 text-sm">
              <Mail size={18} className="shrink-0 text-brand-600" />{" "}
              {SALON.email}
            </p>
            <p className="flex gap-3 text-sm">
              <MapPin size={18} className="shrink-0 text-brand-600" />{" "}
              {SALON.address}
            </p>
          </div>
          <div className="card space-y-4 p-6">
            <h3 className="text-lg font-bold">Opening Hours</h3>
            {SALON.hours.map((h) => (
              <p key={h} className="flex gap-3 text-sm">
                <Clock size={18} className="shrink-0 text-brand-600" /> {h}
              </p>
            ))}
          </div>
        </div>
        <Link href="/services" className="btn btn-primary mt-8">
          Book a Service
        </Link>
      </div>
    </Protected>
  );
}
