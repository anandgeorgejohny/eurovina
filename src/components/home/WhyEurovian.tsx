import { ADVANTAGES } from "@/data/services";

export function WhyEurovian() {
  return (
    <section className="border-y border-soft-silver/80 bg-ivory py-24 sm:py-32">
      <div className="ev-container">
        <div className="grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#5C3F0B] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Find Your Pathway
            </span>
            <h2 className="mt-4 font-sans text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-royal-navy">
              Not sure which route is right for you?
            </h2>
          </div>

          <p className="max-w-xl font-serif text-[clamp(1.25rem,2.1vw,1.65rem)] italic leading-[1.45] text-royal-navy">
            “Our initial assessment helps you understand your profile, explore
            potential opportunities and identify the most suitable immigration
            pathway based on your individual circumstances.”
          </p>
        </div>

        {/* Three architectural columns separated by thin vertical silver hairlines */}
        <div className="mt-16 grid gap-10 border-t border-soft-silver pt-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-soft-silver">
          {ADVANTAGES.map((item, idx) => (
            <div
              key={item.number}
              className={
                idx === 0
                  ? "md:pr-10"
                  : idx === 1
                    ? "md:px-10"
                    : "md:pl-10"
              }
            >
              <span className="font-serif text-2xl font-medium italic text-[#7A5B20]">
                {item.number}
              </span>
              <h3 className="mt-4 font-sans text-[1.3rem] font-semibold text-royal-navy">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.72] text-slate-grey">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
