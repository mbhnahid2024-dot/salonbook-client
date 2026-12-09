"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import type { Service } from "@/lib/types";
import { CATEGORY_NAMES } from "@/lib/constants";
import ServiceGrid from "@/components/ServiceGrid";

function ServicesContent() {
  const params = useSearchParams();
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search.trim()), 400);
    return () => clearTimeout(t);
  }, [search]);

  const qs = new URLSearchParams();
  if (debounced) qs.set("search", debounced);
  if (category) qs.set("category", category);
  if (sort) qs.set("sort", sort);

  const { data, loading, error } = useApi<Service[]>(
    `/api/services?${qs.toString()}`,
    { auth: false },
  );

  return (
    <div className="container-x py-12">
      <h1 className="section-title">Browse Services</h1>
      <p className="mt-2 text-slate-500">Find the perfect treatment for you.</p>

      <div className="mt-8 grid gap-3 md:grid-cols-[1fr_220px_200px]">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            className="input pl-10"
            placeholder="Search services by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {CATEGORY_NAMES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          className="input"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort by: Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      <div className="mt-8">
        <ServiceGrid services={data} loading={loading} error={error} />
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={null}>
      <ServicesContent />
    </Suspense>
  );
}
