"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { sortServicesByOrder } from "@/lib/cms/sort-services";
import type { Service } from "@/types/cms";
import { ArrowUpRight, Plus } from "lucide-react";

export default function AdminServicesList() {
  const [services, setServices] = useState<Service[] | null>(null);

  useEffect(() => {
    (async () => {
      // No orderBy: services without an `order` must still appear in the list.
      const snap = await getDocs(collection(db, "services"));
      setServices(
        sortServicesByOrder(
          snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Service),
        ),
      );
    })();
  }, []);

  return (
    <div className="container mx-auto px-6 md:px-10 pt-12 md:pt-16">
      <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 mb-12 md:mb-16">
        <div className="col-span-12 md:col-span-8">
          <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground leading-[1.05]">
            Services —{" "}
            <em className="not-italic text-foreground/55">programs.</em>
          </h1>
          <p className="text-[15px] text-foreground/65 leading-[1.7] mt-4 max-w-xl">
            Per-service detail pages shown at /services/[slug]. Each service has
            its own deep page with sections like Why Important, Key Targets,
            Approach, and Strategic Benefits.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 flex flex-col md:items-end gap-3 mt-6 md:mt-2">
          <Link
            href="/admin/services/new"
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] hover:bg-primary/90 transition-colors"
          >
            <Plus size={13} /> New service
          </Link>
        </div>
      </div>

      {services === null ? (
        <p className="text-foreground/55 text-[12px] uppercase tracking-[0.22em] border-t border-foreground/15 pt-8">
          Loading…
        </p>
      ) : services.length === 0 ? (
        <div className="border-t border-foreground/15 py-16 text-center">
          <p className="text-foreground/55 text-[15px] leading-relaxed">
            No services yet. Click &quot;New service&quot; to add the first one.
          </p>
        </div>
      ) : (
        <div className="border-t border-foreground/15">
          {services.map((s, i) => (
            <ServiceRow key={s.id} service={s} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function ServiceRow({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/admin/services/${service.id}`}
      className="group block border-b border-foreground/15 py-6 md:py-8"
    >
      <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 items-start md:items-center">
        <div className="col-span-2 md:col-span-1 flex items-center">
          <span
            className="font-serif-display font-light text-[1.6rem] leading-none tabular-nums text-foreground/30"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            {String(service.order ?? index).padStart(2, "0")}
          </span>
        </div>
        <div className="col-span-10 md:col-span-8">
          <h3 className="font-serif text-[1.15rem] md:text-[1.25rem] font-light leading-[1.2] text-foreground group-hover:text-primary transition-colors duration-500">
            {service.title}
          </h3>
          <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/40 font-mono mt-1">
            /services/{service.id}
          </p>
        </div>
        <div className="col-span-6 md:col-span-2 mt-3 md:mt-0">
          <span className="text-[11px] uppercase tracking-[0.22em] text-foreground/55 tabular-nums">
            {new Date(service.updatedAt).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        <div className="col-span-12 md:col-span-1 md:text-right mt-3 md:mt-0">
          <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.22em] text-foreground font-medium">
            Edit
            <ArrowUpRight
              size={12}
              className="transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
