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
      className="scroll-mt-24 border-t border-soft-silver/70 bg-ivory py-24 sm:py-32"
    >
      <div className="ev-container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">
          <VisualFrame brief={ABOUT_BRIEF} aspectClassName="aspect-[16/11]" />

          <div className="max-w-xl">
            <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#5C3F0B] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              About Us
            </span>

            <h2 className="mt-4 font-sans text-[clamp(1.85rem,3.1vw,2.65rem)] font-bold leading-[1.1] text-royal-navy">
              Your European Future Deserves More Than a Visa.
            </h2>

            <p className="mt-4 font-serif text-[1.35rem] italic leading-[1.4] text-[#5C3F0B]">
              Thoughtful Counsel for Meaningful European Transitions.
            </p>

            <p className="mt-5 text-[16px] leading-[1.78] text-slate-grey">
              We offer UAE residents a calmer, clearer, and more principled
              alternative to conventional high-volume visa agencies. Our focus
              is exclusively on legitimate European immigration pathways,
              supported by transparent guidance, personalised attention, and a
              commitment to integrity.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-soft-silver pt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-semibold text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#5C3F0B]"
              >
                <span>Read more about us</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact#consultation-form"
                className="text-sm font-medium text-slate-grey transition-colors hover:text-royal-navy"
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
