import { notFound } from "next/navigation";
import { MarkdownBody } from "@/components/MarkdownBody";
import { ContactSection } from "@/components/ContactSection";
import { getLegalPage } from "@/lib/cms/legal";

export const revalidate = 300;

const FALLBACK_TITLE = "Privacy Policy";
const FALLBACK_BODY = "Privacy content is being prepared. Please check back soon.";

export default async function PrivacyPage() {
  const data =
    (await getLegalPage("privacy")) ?? {
      title: FALLBACK_TITLE,
      body: FALLBACK_BODY,
      updatedAt: new Date().toISOString(),
    };

  if (!data) notFound();

  return (
    <div className="flex flex-col w-full">
      <article className="pt-32 md:pt-40 pb-20 md:pb-28 bg-background">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl">
          <span className="text-[11px] uppercase tracking-[0.3em] text-foreground/55 block mb-6">
            Legal
          </span>
          <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] font-light text-foreground leading-[1.05] mb-10">
            {data.title}
          </h1>
          <div className="prose-section text-[15.5px] text-foreground/80 leading-[1.8]">
            <MarkdownBody source={data.body} />
          </div>
        </div>
      </article>
      <ContactSection />
    </div>
  );
}
