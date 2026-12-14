"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HOME_FALLBACK } from "@/lib/cms/home-fallback";

type ContactData = {
  contactAddress: string;
  contactEmail: string;
  contactPhone: string;
};

type FormState = "idle" | "submitting" | "success" | "error";

const INPUT_CLASS =
  "w-full bg-transparent border-b border-border pb-3 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground transition-colors disabled:opacity-50";

export function ContactSection({ data }: { data?: ContactData }) {
  const d = data ?? HOME_FALLBACK;
  const phoneHref = d.contactPhone.replace(/[^0-9+]/g, "");

  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "submitting") return;
    setState("submitting");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !payload.ok) {
        setErrorMessage(
          payload.error ?? "Something went wrong. Please try again.",
        );
        setState("error");
        return;
      }
      setState("success");
    } catch {
      setErrorMessage(
        "Network error. Please check your connection and try again.",
      );
      setState("error");
    }
  }

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-surface-alt">
      <div className="container mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 md:mb-20"
        >
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal text-foreground leading-[1.08]">
            Let&apos;s Build<br />
            Together
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-accent" />
              <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                Get in Touch
              </span>
            </div>
            <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-6 leading-snug">
              Share your vision,<br />
              your challenges,<br />
              and your dreams.
            </h3>

            <div className="space-y-4 text-[14px] text-muted-foreground mt-8">
              <p className="whitespace-pre-line">{d.contactAddress}</p>
              <p>
                <a
                  href={`mailto:${d.contactEmail}`}
                  className="hover:text-foreground transition-colors"
                >
                  {d.contactEmail}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${phoneHref}`}
                  className="hover:text-foreground transition-colors"
                >
                  {d.contactPhone}
                </a>
              </p>
              <p className="text-[13px] text-muted-foreground/70 pt-2">
                Monday &ndash; Friday, 9:00 AM &ndash; 5:00 PM
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            {state === "success" ? (
              <div role="status" className="border-l-2 border-accent pl-6 py-2">
                <p className="font-serif text-xl md:text-2xl text-foreground leading-snug mb-3">
                  Thank you, {form.name.split(" ")[0] || "friend"}.
                </p>
                <p className="text-[14px] text-muted-foreground leading-relaxed max-w-md">
                  Your message has reached us. We&apos;ll be in touch within
                  two working days.
                </p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="text"
                    required
                    aria-label="Full Name"
                    placeholder="Full Name *"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    disabled={state === "submitting"}
                    className={INPUT_CLASS}
                  />
                  <input
                    type="email"
                    required
                    aria-label="Email Address"
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    disabled={state === "submitting"}
                    className={INPUT_CLASS}
                  />
                </div>
                <input
                  type="tel"
                  aria-label="Phone Number"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  disabled={state === "submitting"}
                  className={INPUT_CLASS}
                />
                <textarea
                  rows={4}
                  required
                  aria-label="Your Message"
                  placeholder="Your Message *"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  disabled={state === "submitting"}
                  className={`${INPUT_CLASS} resize-none`}
                />
                {state === "error" && errorMessage && (
                  <p
                    role="alert"
                    className="text-[13px] text-accent leading-relaxed"
                  >
                    {errorMessage}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={state === "submitting"}
                  className="group flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 text-[13px] font-medium uppercase tracking-[0.15em] hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                >
                  {state === "submitting" ? "Sending…" : "Send Message"}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
