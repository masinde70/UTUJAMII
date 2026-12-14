"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { deleteDoc, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import type { Message } from "@/types/cms";
import { ArrowLeft, Mail, Phone, Trash2 } from "lucide-react";

export default function MessageDetailPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [message, setMessage] = useState<Message | null | "not-found">(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    (async () => {
      const ref = doc(db, "messages", id);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        setMessage("not-found");
        return;
      }
      const data = { id: snap.id, ...snap.data() } as Message;
      setMessage(data);
      if (!data.read) {
        try {
          await updateDoc(ref, { read: true });
        } catch {
          // Silent: marking as read is best-effort.
        }
      }
    })();
  }, [id]);

  async function handleDelete() {
    if (!message || message === "not-found") return;
    if (!confirm("Delete this message? This cannot be undone.")) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, "messages", id));
      router.replace("/admin/messages");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Delete failed.");
      setDeleting(false);
    }
  }

  if (message === null) {
    return (
      <p className="container mx-auto px-6 md:px-10 pt-16 text-foreground/55 text-[12px] uppercase tracking-[0.22em]">
        Loading…
      </p>
    );
  }

  if (message === "not-found") {
    return (
      <div className="container mx-auto px-6 md:px-10 pt-16">
        <p className="text-foreground/55 text-[15px]">Message not found.</p>
        <Link
          href="/admin/messages"
          className="text-[12px] uppercase tracking-[0.22em] text-foreground hover:text-accent mt-4 inline-block"
        >
          ← Back to inbox
        </Link>
      </div>
    );
  }

  const phoneHref = message.phone?.replace(/[^0-9+]/g, "");

  return (
    <div className="container mx-auto px-6 md:px-10 pt-12 md:pt-16 max-w-3xl">
      <Link
        href="/admin/messages"
        className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground/55 hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft
          size={12}
          className="transition-transform group-hover:-translate-x-0.5"
        />
        Back to inbox
      </Link>

      <header className="border-b border-foreground/15 pb-8 mb-10">
        <h1 className="font-serif text-[clamp(2rem,4vw,3rem)] font-light text-foreground leading-[1.1]">
          {message.name}
        </h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-5 text-[13px] text-foreground/65">
          <a
            href={`mailto:${message.email}`}
            className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <Mail size={14} />
            {message.email}
          </a>
          {message.phone && phoneHref && (
            <a
              href={`tel:${phoneHref}`}
              className="inline-flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Phone size={14} />
              {message.phone}
            </a>
          )}
          <span className="text-foreground/45 tabular-nums">
            {new Date(message.createdAt).toLocaleString("en-GB", {
              dateStyle: "long",
              timeStyle: "short",
            })}
          </span>
        </div>
      </header>

      <div className="font-serif text-[1.05rem] leading-[1.75] text-foreground/85 whitespace-pre-wrap">
        {message.message}
      </div>

      <div className="border-t border-foreground/15 mt-16 pt-8 flex flex-wrap gap-6 items-center justify-between">
        <a
          href={`mailto:${message.email}?subject=${encodeURIComponent("Re: Your message to UTU JAMII")}`}
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] hover:bg-primary/90 transition-colors"
        >
          Reply via email
        </a>
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground/55 hover:text-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Trash2 size={12} />
          {deleting ? "Deleting…" : "Delete message"}
        </button>
      </div>
    </div>
  );
}
