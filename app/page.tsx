import rawData from "@/data/templates.json";
import type { SavouraTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { MenuSection } from "@/components/sections/MenuSection";
import { PopularSection } from "@/components/sections/PopularSection";
import { WhySection } from "@/components/sections/WhySection";
import { EventsSection } from "@/components/sections/EventsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: SavouraTemplateData = rawData;
const sectionData = templateData.categories.Restaurant.sections;
const commonData = templateData.common;
const eventsData = sectionData.Events?.variants?.RestaurantEvents1;

/*
  One landing page. Each section's id (templates.json) matches the menu and footer links ("#about" → id="about").
  The booking form's "Occasion" list starts with the events, and an event card's link picks that event in the form (#contact).
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.RestaurantHero1} />
      <AboutSection data={sectionData.About?.variants?.RestaurantAbout1} />
      <MenuSection data={sectionData.Menu?.variants?.RestaurantMenu1} />
      <PopularSection data={sectionData.Popular?.variants?.RestaurantPopular1} />
      <WhySection data={sectionData.Why?.variants?.RestaurantWhy1} />
      <EventsSection data={eventsData} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.RestaurantTestimonials1} />
      <FaqSection data={sectionData.Faq?.variants?.RestaurantFaq1} />
      <ContactSection
        data={sectionData.Contact?.variants?.RestaurantContact1}
        form={sectionData.Booking?.variants?.RestaurantBooking1}
        events={eventsData?.items}
        company={commonData.company}
      />
    </main>
  );
}
