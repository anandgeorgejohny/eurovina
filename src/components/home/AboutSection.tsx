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
            <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#5C3F0B] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Our Approach
            </span>

            <h2 className="mt-4 font-sans text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.08] text-royal-navy">
              Independent Immigration Consultancy
            </h2>

            <p className="mt-5 text-[16px] leading-[1.75] text-slate-grey">
              We believe in transparency, professional guidance and informed
              decision-making. Whether you are planning to build your career,
              pursue higher education or explore Europe, our team helps you
              understand your options and take informed steps towards your goals.
            </p>

            <ul className="mt-6 space-y-2.5 text-[15px] text-charcoal-navy">
              {[
                "Clear consultation scope and service terms.",
                "Transparent guidance on eligibility and documentation.",
                "Structured application preparation and support.",
                "Realistic expectations and honest communication.",
                "No guaranteed visa approvals or promises of decisions made by government authorities.",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-gold"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-serif text-lg italic text-royal-navy">
              Your journey to Europe starts with the right guidance.
            </p>
            <p className="mt-1 text-sm font-semibold text-[#5C3F0B]">
              Eurovian Migration – Guiding Your Next Move.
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
