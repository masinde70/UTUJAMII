"use client";

import React from "react";
import { motion } from "framer-motion";
import { MarkdownBody } from "@/components/MarkdownBody";
import { ABOUT_FALLBACK } from "@/lib/cms/about-fallback";
import type { AboutPage } from "@/types/cms";

export function AboutPageContent({ data }: { data: AboutPage }) {
  const heroImage = data.heroImage ?? ABOUT_FALLBACK.heroImage;
  const featured = data.team.find((m) => m.featured);
  const rest = data.team.filter((m) => !m.featured);

  return (
    <>
      <section className="pt-32 md:pt-40 pb-20 md:pb-28 bg-background">
        <div className="container mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-accent" />
              <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                About Us
              </span>
            </div>
            <h1 className="font-serif text-[clamp(2.5rem,5.5vw,5rem)] font-normal text-foreground leading-[1.08] max-w-4xl mb-8">
              {data.heading}
            </h1>
            <p className="text-[16px] md:text-[17px] text-muted-foreground leading-[1.8] max-w-2xl">
              {data.intro}
            </p>
          </motion.div>
        </div>
      </section>

      {data.philosophyQuote && (
        <section className="py-16 md:py-24 bg-surface-alt">
          <div className="container mx-auto px-6 md:px-10">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-[10px] uppercase tracking-[0.28em] text-accent block mb-6">
                Our Philosophy
              </span>
              <p className="font-serif text-[clamp(1.6rem,3.5vw,2.6rem)] font-light leading-[1.3] text-foreground italic mb-4">
                &ldquo;{data.philosophyQuote}&rdquo;
              </p>
              {data.philosophyAttribution && (
                <p className="text-[11px] uppercase tracking-[0.28em] text-foreground/55">
                  — {data.philosophyAttribution}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden">
        <div
          role="img"
          aria-label={heroImage?.alt || undefined}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: heroImage ? `url('${heroImage.url}')` : undefined,
          }}
        />
      </div>

      {data.story && (
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-px bg-accent" />
                  <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                    Our Story
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal text-foreground leading-tight">
                  Not just a company — a movement.
                </h2>
              </div>
              <div className="lg:col-span-8 prose-section text-[16px] text-foreground/80 leading-[1.8]">
                <MarkdownBody source={data.story} />
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-accent" />
                <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                  Our Mission
                </span>
              </div>
              <p className="text-[16px] md:text-[17px] text-foreground leading-[1.8]">
                {data.mission}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-accent" />
                <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                  Our Vision
                </span>
              </div>
              <p className="text-[16px] md:text-[17px] text-foreground leading-[1.8]">
                {data.vision}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {data.foundationalPrinciples && data.foundationalPrinciples.length > 0 && (
        <section className="py-20 md:py-28 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-px bg-accent" />
                  <span className="text-[12px] uppercase tracking-[0.25em] text-primary-foreground/70 font-medium">
                    Foundational Principles
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal text-primary-foreground leading-tight">
                  The ground we stand on.
                </h2>
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
                {data.foundationalPrinciples.map((p, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 border-t border-primary-foreground/20 pt-4"
                  >
                    <span
                      aria-hidden
                      className="font-serif-display font-light text-[1.4rem] leading-none tabular-nums text-accent mt-0.5"
                      style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-[1.05rem] md:text-[1.15rem] text-primary-foreground/95 leading-[1.4]">
                      {p}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="approach" className="py-20 md:py-28 bg-surface-alt">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-accent" />
                <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
                  Why Work With Us
                </span>
              </div>
              <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal text-foreground leading-tight">
                Rooted in principle, driven by impact.
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-10">
              {data.values.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border-t border-border pt-6"
                >
                  <h3 className="font-serif text-lg text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[14px] text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {data.impactStories && data.impactStories.length > 0 && (
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 md:px-10">
            <div className="flex items-end justify-between border-b border-foreground/15 pb-4 mb-12">
              <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/55">
                § Examples of Impact
              </span>
              <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/55 tabular-nums">
                Chapter 02
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              {data.impactStories.map((story, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      aria-hidden
                      className="font-serif-display font-light text-[1.6rem] leading-none tabular-nums text-accent"
                      style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100' }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-[1.35rem] text-foreground leading-tight">
                      {story.title}
                    </h3>
                  </div>
                  <p className="text-[15px] text-foreground/75 leading-[1.75]">
                    {story.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {featured && (
        <section id="founder" className="py-20 md:py-28 bg-surface-alt">
          <div className="container mx-auto px-6 md:px-10">
            <div className="flex items-end justify-between border-b border-foreground/15 pb-4 mb-12">
              <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/55">
                § Founder
              </span>
              <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/55 tabular-nums">
                Chapter 03
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <div className="aspect-[3/4] bg-muted overflow-hidden">
                  {featured.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.photo.url}
                      alt={featured.photo.alt || featured.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/15 to-primary/5" />
                  )}
                </div>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal text-foreground leading-[1.1] mb-3">
                  {featured.name}
                </h2>
                <p className="text-[12px] uppercase tracking-[0.22em] text-accent mb-1 font-medium">
                  {featured.role}
                </p>
                {featured.speciality && (
                  <p className="text-[13px] text-muted-foreground mb-8 italic">
                    {featured.speciality}
                  </p>
                )}
                <p className="text-[15.5px] text-foreground/80 leading-[1.85] mb-8">
                  {featured.bio}
                </p>
                {featured.qualifications &&
                  featured.qualifications.length > 0 && (
                    <div className="mb-8 border-t border-foreground/15 pt-6">
                      <span className="text-[10px] uppercase tracking-[0.28em] text-foreground/55 block mb-3">
                        Qualifications
                      </span>
                      <ul className="space-y-1.5 text-[14px] text-foreground/75 leading-relaxed">
                        {featured.qualifications.map((q, i) => (
                          <li key={i}>· {q}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                {featured.beyondProjects && (
                  <div className="border-t border-foreground/15 pt-6">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-foreground/55 block mb-3">
                      Beyond Projects
                    </span>
                    <p className="text-[14.5px] text-foreground/75 leading-[1.75]">
                      {featured.beyondProjects}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="team" className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-8 h-px bg-accent" />
            <span className="text-[12px] uppercase tracking-[0.25em] text-muted-foreground font-medium">
              Our Team. Our Experts
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
            {rest.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="aspect-[3/4] bg-muted mb-6 overflow-hidden">
                  {member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photo.url}
                      alt={member.photo.alt || member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5" />
                  )}
                </div>
                <h3 className="font-serif text-lg text-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-[12px] uppercase tracking-[0.15em] text-accent mb-1 font-medium">
                  {member.role}
                </p>
                {member.speciality && (
                  <p className="text-[12px] text-muted-foreground mb-3">
                    {member.speciality}
                  </p>
                )}
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
