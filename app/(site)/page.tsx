"use client";

import Link from "next/link";
import { ArrowRight, CalendarCheck, CreditCard, Search } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import type { Service } from "@/lib/types";
import { CATEGORIES } from "@/lib/constants";
import ServiceGrid from "@/components/ServiceGrid";

const STEPS = [
  {
    icon: Search,
    title: "1. Choose a service",
    text: "Browse, search and compare salon services by category and price.",
  },
  {
    icon: CalendarCheck,
    title: "2. Request an appointment",
    text: "Pick your date and time slot. We confirm it for you.",
  },
  {
    icon: CreditCard,
    title: "3. Pay securely",
    text: "Once confirmed, pay online with Stripe and you are all set.",
  },
];

export default function HomePage() {
  const featured = useApi<Service[]>("/api/services?limit=6", {
    auth: false,
  });

  return (
    <>
      {/* Banner */}
      <section className="relative isolate overflow-hidden bg-brand-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
        />

        <div className="container-x py-24 sm:py-32">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-200">
              Beauty. Care. Confidence.
            </p>

            <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
              Book your perfect salon day in minutes
            </h1>

            <p className="mt-5 text-lg text-white/85">
              Explore hair, skin, nail and spa services, pick a time that suits
              you and pay securely online. No phone calls, no waiting.
            </p>

            <Link
              href="/services"
              className="btn btn-primary mt-8 px-6 py-3 text-base"
            >
              Explore Salon Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured services */}
      <section className="container-x py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Featured Services</h2>
            <p className="mt-2 text-slate-500">
              Our most loved treatments, available to book now.
            </p>
          </div>

          <Link href="/services" className="font-semibold text-brand-600">
            View all services →
          </Link>
        </div>

        <ServiceGrid
          services={featured.data}
          loading={featured.loading}
          error={featured.error}
        />
      </section>

      {/* Categories */}
      <section className="bg-brand-50 py-16">
        <div className="container-x">
          <h2 className="section-title text-center">Explore by Category</h2>

          <p className="mx-auto mt-2 max-w-xl text-center text-slate-500">
            Find exactly what you need, from a quick trim to a full spa day.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map(({ name, icon: Icon }) => (
              <Link
                key={name}
                href={`/services?category=${encodeURIComponent(name)}`}
                className="card flex flex-col items-center gap-3 p-6 text-center transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                  <Icon size={22} />
                </span>

                <span className="text-sm font-semibold text-slate-800">
                  {name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container-x py-16">
        <h2 className="section-title text-center">How It Works</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card p-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white">
                <Icon />
              </span>

              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
