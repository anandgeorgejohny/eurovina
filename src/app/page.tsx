import { HeroExperience } from "@/components/home/HeroExperience";
import { VacancyTransitionTiles } from "@/components/home/VacancyTransitionTiles";
import { JourneyTimeline } from "@/components/home/JourneyTimeline";
import { DestinationsGallery } from "@/components/home/DestinationsGallery";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { ApprovalsAndStories } from "@/components/home/ApprovalsAndStories";
import { WhyEurovian } from "@/components/home/WhyEurovian";
import { AboutSection } from "@/components/home/AboutSection";
import { ConsultationSection } from "@/components/home/ConsultationSection";

export default function HomePage() {
  return (
    <>
      <HeroExperience />
      <VacancyTransitionTiles />
      <JourneyTimeline />
      <DestinationsGallery />
      <ServicesShowcase />
      <ApprovalsAndStories />
      <WhyEurovian />
      <AboutSection />
      <ConsultationSection />
    </>
  );
}
