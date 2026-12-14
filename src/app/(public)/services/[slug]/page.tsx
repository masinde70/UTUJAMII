import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { MarkdownBody } from "@/components/MarkdownBody";
import { getServiceBySlug, getServices } from "@/lib/cms/services";
import { getHomePage } from "@/lib/cms/pages";
import { HOME_FALLBACK } from "@/lib/cms/home-fallback";

export const revalidate = 60;

type Params = Promise<{ slug: string }>;

export default async function ServiceDetailPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const [allServices, home] = await Promise.all([
    getServices(),
    getHomePage(),
  ]);
  const others = allServices.filter((s) => s.id !== slug).slice(0, 3);
  const contactData = home ?? HOME_FALLBACK;

  return (
    <div className="flex flex-col w-full">
      <article className="pt-32 md:pt-40 pb-20 md:pb-28 bg-background">
        <div className="container mx-auto px-6 md:px-10">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-foreground/55 hover:text-foreground transition-colors mb-10"
          >
            <ArrowLeft
              size={12}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            All Services
          </Link>

          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-accent" />
              <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                {service.tagline ? service.tagline : "Service"}
              </span>
            </div>
            <h1 className="font-serif text-[clamp(2.4rem,5.5vw,5rem)] font-normal text-foreground leading-[1.06] mb-8">
              {service.title}
            </h1>
            <p className="text-[16px] md:text-[18px] text-muted-foreground leading-[1.8] max-w-3xl">
              {service.summary}
            </p>
          </div>

          {service.mainImage && (
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-muted mt-16">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${service.mainImage.url}')` }}
                role="img"
                aria-label={service.mainImage.alt}
              />
            </div>
          )}
        </div>
      </article>

      {service.whyImportant && (
        <Section eyebrow="Why it matters" heading="Why this work matters.">
          <div className="prose-section">
            <MarkdownBody source={service.whyImportant} />
          </div>
        </Section>
      )}

      {service.serviceOfferings && (
        <Section eyebrow="What we offer" heading="The engagement.">
          <div className="prose-section">
            <MarkdownBody source={service.serviceOfferings} />
          </div>
        </Section>
      )}

      {service.keyTargets && service.keyTargets.length > 0 && (
        <Section eyebrow="Who we work with" heading="Key audiences.">
          <ul className="space-y-4 max-w-2xl">
            {service.keyTargets.map((t, i) => (
              <li
                key={i}
                className="flex items-start gap-4 text-[15.5px] text-foreground/80 leading-[1.7] border-t border-foreground/15 pt-4"
              >
                <span
                  aria-hidden
                  className="font-serif-display font-light text-[1.4rem] leading-none tabular-nums text-foreground/35 mt-0.5"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {service.challenges && service.challenges.length > 0 && (
        <Section
          eyebrow="What we solve"
          heading="Challenges this work addresses."
          dark
        >
          <ul className="space-y-4 max-w-2xl">
            {service.challenges.map((c, i) => (
              <li
                key={i}
                className="flex items-start gap-4 text-[15.5px] text-primary-foreground/85 leading-[1.7] border-t border-primary-foreground/20 pt-4"
              >
                <span
                  aria-hidden
                  className="font-serif-display font-light text-[1.4rem] leading-none tabular-nums text-primary-foreground/45 mt-0.5"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {service.approach && service.approach.length > 0 && (
        <Section eyebrow="How we work" heading="Our approach.">
          <ol className="space-y-4 max-w-2xl">
            {service.approach.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-4 text-[15.5px] text-foreground/80 leading-[1.7] border-t border-foreground/15 pt-4"
              >
                <span
                  aria-hidden
                  className="font-serif-display font-light text-[1.4rem] leading-none tabular-nums text-accent mt-0.5"
                  style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {service.strategicBenefits && service.strategicBenefits.length > 0 && (
        <Section
          eyebrow="Why choose this"
          heading="What you get."
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-w-4xl">
            {service.strategicBenefits.map((b, i) => (
              <div
                key={i}
                className="border-t border-foreground/15 pt-4 text-[15.5px] text-foreground/80 leading-[1.7]"
              >
                {b}
              </div>
            ))}
          </div>
        </Section>
      )}

      {service.researchEvidence && (
        <section className="py-20 md:py-28 bg-surface-alt">
          <div className="container mx-auto px-6 md:px-10">
            <div className="max-w-3xl border-l-2 border-accent pl-8">
              <span className="text-[10px] uppercase tracking-[0.28em] text-accent block mb-4">
                Research evidence
              </span>
              <p className="font-serif text-[clamp(1.4rem,2.5vw,2rem)] font-light leading-[1.35] text-foreground italic">
                {service.researchEvidence}
              </p>
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 md:px-10">
            <div className="flex items-end justify-between border-b border-foreground/15 pb-4 mb-12">
              <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/55">
                Related Services
              </span>
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-foreground font-medium"
              >
                <span className="relative">
                  All Services
                  <span className="absolute -bottom-0.5 left-0 w-full h-px bg-foreground/40 group-hover:bg-accent transition-colors duration-500" />
                </span>
                <ArrowUpRight size={12} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {others.map((s) => (
                <Link
                  key={s.id}
                  href={`/services/${s.id}`}
                  className="group block border-t border-foreground/15 pt-6 hover:border-accent transition-colors duration-500"
                >
                  <h3 className="font-serif text-[1.2rem] font-light leading-[1.25] text-foreground group-hover:text-primary transition-colors duration-500 mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[13.5px] text-foreground/65 leading-[1.7] line-clamp-3">
                    {s.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection data={contactData} />
    </div>
  );
}

function Section({
  eyebrow,
  heading,
  children,
  dark = false,
}: {
  eyebrow: string;
  heading: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <section
      className={`py-20 md:py-28 ${
        dark ? "bg-primary text-primary-foreground" : "bg-background"
      }`}
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div
                className={`w-8 h-px ${dark ? "bg-accent" : "bg-accent"}`}
              />
              <span
                className={`text-[12px] uppercase tracking-[0.25em] font-medium ${
                  dark ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}
              >
                {eyebrow}
              </span>
            </div>
            <h2
              className={`font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal leading-tight ${
                dark ? "text-primary-foreground" : "text-foreground"
              }`}
            >
              {heading}
            </h2>
          </div>
          <div className="lg:col-span-8">{children}</div>
        </div>
      </div>
    </section>
  );
}
