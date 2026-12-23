import { HeroExperience } from "@/components/home/HeroExperience";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { JourneyTimeline } from "@/components/home/JourneyTimeline";
import { VacancyTransitionTiles } from "@/components/home/VacancyTransitionTiles";
import { DestinationsGallery } from "@/components/home/DestinationsGallery";
import { AboutSection } from "@/components/home/AboutSection";
import { ConsultationSection } from "@/components/home/ConsultationSection";

export default function HomePage() {
  return (
    <>
      <HeroExperience />
      <ServicesShowcase />
      <JourneyTimeline />
      <VacancyTransitionTiles />
      <DestinationsGallery />
      <AboutSection />
      <ConsultationSection />
    </>
  );
}
