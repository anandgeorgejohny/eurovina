import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { VisualFrame } from "@/components/VisualFrame";
import { ADVANTAGES } from "@/data/services";
import type { ImageBrief } from "@/data/destinations";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Eurovian Migration, our Europe-focused advisory standards, and our commitment to transparent, lawful guidance.",
  alternates: { canonical: "/about" },
};

const ABOUT_HERO_BRIEF: ImageBrief = {
  slot: "About Hero — European Professionals",
  description:
    "South Asian and European professionals collaborating over project plans in a sunlit studio.",
  lighting: "Soft morning window light",
  aspect: "16:9 widescreen",
  filename: "/public/images/imported/ai-illustration.jpg",
  imageSrc: "/images/imported/ai-illustration.jpg",
  imageAlt: "Professionals walking together toward a sunlit European Union flag",
  tone: "ivory",
};

const COMMITMENTS = [
  {
    title: "Independent consultancy",
    body: "Eurovian Migration operates privately and is not affiliated with any government, embassy, consulate, or official visa application centre.",
  },
  {
    title: "No fabricated claims",
    body: "We do not publish synthetic statistics, invented client testimonials, or approval guarantees. Credibility is built through documentation quality.",
  },
  {
    title: "Genuine routes only",
    body: "We decline paid job-offer schemes and unverifiable contracts. Every work permit pathway we assist with must align with lawful employer backing.",
  },
  {
    title: "Transparent scope",
    body: "Professional fees and third-party government charges are communicated plainly in writing before any engagement proceeds.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-soft-silver bg-white pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="ev-container">
          <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
            <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
            About Eurovian Migration
          </span>
          <h1 className="mt-4 max-w-4xl font-sans text-[clamp(2.3rem,4.4vw,3.9rem)] font-bold leading-[1.06] text-royal-navy">
            Your European Future Deserves More Than a Visa.
          </h1>
          <p className="mt-4 font-serif text-[1.45rem] italic text-[#5C3F0B]">
            Thoughtful Counsel for Meaningful European Transitions.
          </p>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.75] text-slate-grey">
            We offer UAE residents a calmer, clearer, and more principled
            alternative to conventional high-volume visa agencies. Our focus is
            exclusively on legitimate European immigration pathways, supported
            by transparent guidance, personalised attention, and a commitment to
            integrity.
          </p>

          <div className="mt-14">
            <VisualFrame
              brief={ABOUT_HERO_BRIEF}
              aspectClassName="aspect-[16/9]"
              sheen
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="ev-container">
          <p className="max-w-3xl font-serif text-[clamp(1.65rem,3vw,2.45rem)] italic leading-[1.35] text-royal-navy">
            “Good migration advice sounds measured. It tells you what fits, what
            is missing, and when not to proceed.”
          </p>

          <div className="mt-16 grid gap-10 border-t border-soft-silver pt-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-soft-silver">
            {ADVANTAGES.map((a, idx) => (
              <div
                key={a.number}
                className={
                  idx === 0
                    ? "md:pr-10"
                    : idx === 1
                      ? "md:px-10"
                      : "md:pl-10"
                }
              >
                <span className="font-serif text-2xl font-medium italic text-[#7A5B20]">
                  {a.number}
                </span>
                <h2 className="mt-3 font-sans text-xl font-semibold text-royal-navy">
                  {a.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-grey">
                  {a.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-soft-silver bg-white py-20 sm:py-28">
        <div className="ev-container">
          <h2 className="font-sans text-2xl font-semibold text-royal-navy sm:text-3xl">
            Operating standards
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {COMMITMENTS.map((item) => (
              <div
                key={item.title}
                className="border border-soft-silver bg-pearl/60 p-8"
              >
                <h3 className="font-sans text-lg font-semibold text-royal-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-grey">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link href="/contact#consultation-form" className="ev-btn-primary">
              <span>Arrange a consultation</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
