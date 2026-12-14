"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { doc, getDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { ServiceForm } from "@/components/admin/ServiceForm";
import type { Service, ServiceInput } from "@/types/cms";

export default function EditServicePage() {
  const router = useRouter();
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const [service, setService] = useState<Service | null | "not-found">(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    (async () => {
      const snap = await getDoc(doc(db, "services", slug));
      if (snap.exists()) {
        setService({ id: snap.id, ...snap.data() } as Service);
      } else {
        setService("not-found");
      }
    })();
  }, [slug]);

  async function handleDelete() {
    if (!service || service === "not-found") return;
    if (!confirm(`Delete "${service.title}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, "services", slug));
      router.push("/admin/services");
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed.");
      setDeleting(false);
    }
  }

  if (service === null) {
    return (
      <p className="container mx-auto px-6 md:px-10 pt-16 text-foreground/55 text-[12px] uppercase tracking-[0.22em]">
        Loading…
      </p>
    );
  }
  if (service === "not-found") {
    return (
      <div className="container mx-auto px-6 md:px-10 pt-16">
        <p className="text-foreground/55 text-[15px]">Service not found.</p>
        <Link
          href="/admin/services"
          className="text-[12px] uppercase tracking-[0.22em] text-foreground hover:text-accent mt-4 inline-block"
        >
          ← Back to services
        </Link>
      </div>
    );
  }

  const {
    id: _id,
    createdAt: _c,
    updatedAt: _u,
    ...input
  } = service;
  void _id;
  void _c;
  void _u;

  return (
    <div>
      <div className="container mx-auto px-6 md:px-10 max-w-3xl pt-12">
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-foreground/55 hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft size={12} /> Services
        </Link>
        <div className="flex items-start justify-between gap-6">
          <div>
            <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] font-light leading-[1.05] text-foreground">
              {service.title}
            </h1>
            <p className="text-[11px] uppercase tracking-[0.22em] text-foreground/40 font-mono mt-2">
              /services/{service.id}
            </p>
          </div>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground/55 hover:text-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Trash2 size={12} />
            {deleting ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
      <ServiceForm
        mode="edit"
        initialSlug={slug}
        initial={input as ServiceInput}
      />
    </div>
  );
}
