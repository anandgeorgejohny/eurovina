import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { VisualFrame } from "@/components/VisualFrame";
import type { ImageBrief } from "@/data/destinations";

const ABOUT_BRIEF: ImageBrief = {
  slot: "Eurovian Advisory Practice",
  description:
    "South Asian and European skilled professionals reviewing project plans in a sunlit European advisory studio.",
  lighting: "Natural morning architectural daylight",
  aspect: "16:10 landscape",
  filename: "/public/images/generated/south-asian-skilled-team.webp",
  imageSrc: "/images/generated/south-asian-skilled-team.webp",
  imageAlt: "South Asian and European specialists collaborating in a sunlit studio",
  tone: "ivory",
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-soft-silver/70 bg-pearl py-24 sm:py-32"
    >
      <div className="ev-container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20">
          <VisualFrame brief={ABOUT_BRIEF} aspectClassName="aspect-[5/6]" />

          <div className="max-w-xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              About Us
            </span>

            <h2 className="mt-4 font-sans text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.08] text-royal-navy">
              Grounded in honest European counsel.
            </h2>

            <p className="mt-6 text-[16px] leading-[1.75] text-slate-grey">
              Eurovian Migration focuses exclusively on European work permit,
              residence, and visa pathways for residents of the United Arab
              Emirates. Rather than chasing volume across dozens of unrelated
              destinations, we concentrate on careful case preparation and
              straightforward communication.
            </p>

            <p className="mt-4 text-[15.5px] leading-[1.75] text-slate-grey">
              We operate as an independent private consultancy—never presenting
              ourselves as a government body and never promising outcomes that
              only embassies and immigration authorities can decide.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-soft-silver pt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#7A5B20]"
              >
                <span>Read more about our approach</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact#consultation-form"
                className="text-sm text-slate-grey transition-colors hover:text-royal-navy"
              >
                Speak with an advisor
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
