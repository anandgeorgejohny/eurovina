import { HeroExperience } from "@/components/home/HeroExperience";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { JourneyTimeline } from "@/components/home/JourneyTimeline";
import { VacancyTransitionTiles } from "@/components/home/VacancyTransitionTiles";
import { DestinationsGallery } from "@/components/home/DestinationsGallery";
import { AboutSection } from "@/components/home/AboutSection";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { FullPageScroll } from "@/components/home/FullPageScroll";

export default function HomePage() {
  return (
    <>
      <FullPageScroll />
      <div data-scroll-section className="ev-section-frame">
        <HeroExperience />
      </div>
      <div data-scroll-section className="ev-section-frame">
        <ServicesShowcase />
      </div>
      <div data-scroll-section>
        <JourneyTimeline />
      </div>
      <div data-scroll-section className="ev-section-frame">
        <VacancyTransitionTiles />
      </div>
      <div data-scroll-section className="ev-section-frame">
        <DestinationsGallery />
      </div>
      <div data-scroll-section className="ev-section-frame">
        <AboutSection />
      </div>
      <div data-scroll-section className="ev-section-frame">
        <ConsultationSection />
      </div>
    </>
  );
}
