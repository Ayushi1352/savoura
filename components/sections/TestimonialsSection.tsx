import type { TestimonialsData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialSlider } from "@/components/sections/TestimonialSlider";

/**
 * On warm parchment. The heading centred, then the reviews, one at a time.
 */
export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-tint)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} align="center" breakAccent />
        <TestimonialSlider data={data} />
      </div>
    </section>
  );
};
