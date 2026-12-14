"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import type { Message } from "@/types/cms";
import { ArrowUpRight } from "lucide-react";

export default function AdminMessagesList() {
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const snap = await getDocs(
          query(collection(db, "messages"), orderBy("createdAt", "desc")),
        );
        setMessages(
          snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Message),
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load messages.");
        setMessages([]);
      }
    })();
  }, []);

  return (
    <div className="container mx-auto px-6 md:px-10 pt-12 md:pt-16">
      <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 mb-12 md:mb-16">
        <div className="col-span-12 md:col-span-8">
          <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground leading-[1.05]">
            Messages —{" "}
            <em className="not-italic text-foreground/55">inbox.</em>
          </h1>
          <p className="text-[15px] text-foreground/65 leading-[1.7] mt-4 max-w-xl">
            Submissions from the contact form. New notes arrive at the top.
          </p>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-8 border-l-2 border-accent pl-4 py-1 text-[13px] text-foreground/75 leading-relaxed"
        >
          {error}
        </div>
      )}

      {messages === null ? (
        <p className="text-foreground/55 text-[12px] uppercase tracking-[0.22em] border-t border-foreground/15 pt-8">
          Loading…
        </p>
      ) : messages.length === 0 ? (
        <div className="border-t border-foreground/15 py-16 text-center">
          <p className="text-foreground/55 text-[15px] leading-relaxed">
            No messages yet. When someone fills the contact form, their note
            will appear here.
          </p>
        </div>
      ) : (
        <div className="border-t border-foreground/15">
          {messages.map((m, i) => (
            <MessageRow key={m.id} message={m} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function MessageRow({ message, index }: { message: Message; index: number }) {
  const firstLine = message.message.split("\n")[0].slice(0, 110);
  return (
    <Link
      href={`/admin/messages/${message.id}`}
      className="group block border-b border-foreground/15 py-6 md:py-8"
    >
      <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 items-start md:items-center">
        <div className="col-span-2 md:col-span-1 flex items-center gap-2.5">
          <span
            aria-hidden
            className={`inline-block w-[6px] h-[6px] rounded-full ${
              message.read ? "bg-foreground/15" : "bg-accent"
            }`}
          />
          <span
            className="font-serif-display font-light text-[1.6rem] leading-none tabular-nums text-foreground/30"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
          >
            {String(index).padStart(2, "0")}
          </span>
        </div>
        <div className="col-span-10 md:col-span-6">
          <h3
            className={`font-serif text-[1.15rem] md:text-[1.25rem] leading-[1.2] group-hover:text-primary transition-colors duration-500 ${
              message.read
                ? "font-light text-foreground/75"
                : "font-normal text-foreground"
            }`}
          >
            {message.name}
          </h3>
          <p className="text-[13px] text-foreground/60 mt-1 truncate">
            {firstLine}
          </p>
        </div>
        <div className="col-span-6 md:col-span-2 mt-3 md:mt-0">
          <span className="text-[11px] uppercase tracking-[0.22em] text-foreground/55 truncate block">
            {message.email}
          </span>
        </div>
        <div className="col-span-6 md:col-span-2 mt-3 md:mt-0">
          <span className="text-[11px] uppercase tracking-[0.22em] text-foreground/55 tabular-nums">
            {new Date(message.createdAt).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        <div className="col-span-12 md:col-span-1 md:text-right mt-3 md:mt-0">
          <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.22em] text-foreground font-medium">
            Read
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
