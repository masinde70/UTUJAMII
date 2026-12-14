"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { CloudinaryUpload } from "./CloudinaryUpload";
import { Field, Section, StringArrayField, inputClass } from "./form-utils";
import type { CmsImage, Service, ServiceInput } from "@/types/cms";

type Props = {
  initialSlug?: string;
  initial?: ServiceInput;
  mode: "create" | "edit";
};

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ServiceForm({ initialSlug, initial, mode }: Props) {
  const router = useRouter();
  const [slug, setSlug] = useState(initialSlug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [tagline, setTagline] = useState(initial?.tagline ?? "");
  const [summary, setSummary] = useState(initial?.summary ?? "");
  const [whyImportant, setWhyImportant] = useState(initial?.whyImportant ?? "");
  const [serviceOfferings, setServiceOfferings] = useState(
    initial?.serviceOfferings ?? "",
  );
  const [challenges, setChallenges] = useState<string[]>(
    initial?.challenges ?? [],
  );
  const [keyTargets, setKeyTargets] = useState<string[]>(
    initial?.keyTargets ?? [],
  );
  const [approach, setApproach] = useState<string[]>(initial?.approach ?? []);
  const [strategicBenefits, setStrategicBenefits] = useState<string[]>(
    initial?.strategicBenefits ?? [],
  );
  const [researchEvidence, setResearchEvidence] = useState(
    initial?.researchEvidence ?? "",
  );
  const [mainImage, setMainImage] = useState<CmsImage | undefined>(
    initial?.mainImage,
  );
  const [order, setOrder] = useState<string>(
    initial?.order !== undefined ? String(initial.order) : "",
  );
  const [overviewAudience, setOverviewAudience] = useState(
    initial?.overviewAudience ?? "",
  );
  const [overviewCapabilities, setOverviewCapabilities] = useState<string[]>(
    initial?.overviewCapabilities ?? [],
  );

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!slug) return setError("Slug is required.");
    if (!/^[a-z0-9-]+$/.test(slug))
      return setError("Slug must be lowercase letters, numbers, hyphens only.");
    if (!title.trim()) return setError("Title is required.");
    if (!summary.trim()) return setError("Summary is required.");

    setSubmitting(true);
    try {
      const ref = doc(db, "services", slug);
      const now = new Date().toISOString();
      let createdAt = now;
      if (mode === "edit") {
        const existing = await getDoc(ref);
        createdAt = existing.exists()
          ? (existing.data() as Service).createdAt
          : now;
      } else {
        const existing = await getDoc(ref);
        if (existing.exists())
          throw new Error(`A service with slug "${slug}" already exists.`);
      }

      const payload: Record<string, unknown> = {
        title,
        summary,
        createdAt,
        updatedAt: now,
      };
      if (tagline.trim()) payload.tagline = tagline.trim();
      if (whyImportant.trim()) payload.whyImportant = whyImportant.trim();
      if (serviceOfferings.trim())
        payload.serviceOfferings = serviceOfferings.trim();
      if (overviewAudience.trim())
        payload.overviewAudience = overviewAudience.trim();
      if (overviewCapabilities.length)
        payload.overviewCapabilities = overviewCapabilities.filter(Boolean);
      if (challenges.length) payload.challenges = challenges.filter(Boolean);
      if (keyTargets.length) payload.keyTargets = keyTargets.filter(Boolean);
      if (approach.length) payload.approach = approach.filter(Boolean);
      if (strategicBenefits.length)
        payload.strategicBenefits = strategicBenefits.filter(Boolean);
      if (researchEvidence.trim())
        payload.researchEvidence = researchEvidence.trim();
      if (mainImage) payload.mainImage = mainImage;
      const orderNum = Number(order);
      if (order && Number.isFinite(orderNum)) payload.order = orderNum;

      await setDoc(ref, payload);
      router.push("/admin/services");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="container mx-auto px-6 md:px-10 max-w-3xl py-8 space-y-10"
    >
      <Section title="Basics">
        <Field label="Title" required>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field
          label="Slug"
          required
          hint="The URL: /services/your-slug. Lowercase letters, numbers, hyphens."
        >
          <input
            type="text"
            required
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setSlugTouched(true);
            }}
            disabled={mode === "edit"}
            className={`${inputClass} font-mono ${mode === "edit" ? "bg-surface-alt cursor-not-allowed" : ""}`}
          />
        </Field>
        <Field
          label="Order"
          hint="Numeric sort position on the /services listing (lower = earlier). Leave blank for default."
        >
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className={`${inputClass} w-32`}
          />
        </Field>
        <Field
          label="Tagline"
          hint="Optional short tagline shown under the title."
        >
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field
          label="Summary"
          required
          hint="Short paragraph shown on the /services listing card."
        >
          <textarea
            required
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field
          label="Overview audience"
          hint="Short line on the /services overview card, e.g. Communities, Businesses, Governments."
        >
          <input
            type="text"
            value={overviewAudience}
            onChange={(e) => setOverviewAudience(e.target.value)}
            className={inputClass}
          />
        </Field>
        <StringArrayField
          label="Overview capabilities"
          values={overviewCapabilities}
          onChange={setOverviewCapabilities}
          placeholder="Capability"
        />
        <CloudinaryUpload
          label="Cover image"
          value={mainImage}
          onChange={setMainImage}
        />
      </Section>

      <Section title="Why this service matters">
        <Field
          label="Why it's important"
          hint="One or two paragraphs explaining the rationale for this service."
        >
          <textarea
            rows={5}
            value={whyImportant}
            onChange={(e) => setWhyImportant(e.target.value)}
            className={inputClass}
          />
        </Field>
      </Section>

      <Section title="What we offer">
        <Field
          label="Service offerings"
          hint="Paragraph describing what's included in this engagement."
        >
          <textarea
            rows={5}
            value={serviceOfferings}
            onChange={(e) => setServiceOfferings(e.target.value)}
            className={inputClass}
          />
        </Field>
      </Section>

      <Section title="Challenges addressed">
        <StringArrayField
          label="Challenges"
          values={challenges}
          onChange={setChallenges}
          placeholder="Challenge"
        />
      </Section>

      <Section title="Key targets">
        <StringArrayField
          label="Audiences"
          values={keyTargets}
          onChange={setKeyTargets}
          placeholder="Audience"
        />
      </Section>

      <Section title="Our approach">
        <StringArrayField
          label="Approach steps"
          values={approach}
          onChange={setApproach}
          placeholder="Step"
        />
      </Section>

      <Section title="Strategic benefits">
        <StringArrayField
          label="Benefits"
          values={strategicBenefits}
          onChange={setStrategicBenefits}
          placeholder="Benefit"
        />
      </Section>

      <Section title="Research / evidence">
        <Field
          label="Research statement"
          hint="Optional. A stat or research insight that supports this service (e.g. '40% more likely to achieve social development objectives')."
        >
          <textarea
            rows={3}
            value={researchEvidence}
            onChange={(e) => setResearchEvidence(e.target.value)}
            className={inputClass}
          />
        </Field>
      </Section>

      {error && (
        <div
          role="alert"
          className="border-l-2 border-accent pl-4 py-1 text-[13px] text-foreground/75 leading-relaxed"
        >
          {error}
        </div>
      )}

      <div className="flex justify-end items-center gap-6 pt-6 border-t border-foreground/15">
        <button
          type="button"
          onClick={() => router.push("/admin/services")}
          className="text-[11px] uppercase tracking-[0.22em] text-foreground/55 hover:text-foreground transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3 text-[12px] font-medium uppercase tracking-[0.22em] hover:bg-primary/90 disabled:bg-foreground/30 disabled:cursor-not-allowed transition-colors"
        >
          {submitting
            ? "Saving…"
            : mode === "create"
              ? "Publish service"
              : "Save changes"}
          <ArrowUpRight
            size={13}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </form>
  );
}
