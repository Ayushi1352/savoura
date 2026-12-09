import type { FaqData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

/**
 * On cream. The heading centred, the questions under it, and last the help strip across the full width: espresso with a
 * soft saffron glow on its right, a saffron icon disc, the serif title and a short line on the left, and the saffron
 * button to the booking form on the right (stacked on phones).
 */
export const FaqSection = ({ data }: { data?: FaqData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-main)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="center" breakAccent />
        <FaqAccordion items={data.items} />

        <div
          data-reveal
          className="relative isolate mt-3 flex flex-col gap-6 overflow-hidden rounded-[1.5rem] bg-[var(--color-espresso)] p-6 sm:mt-4 sm:p-8 md:flex-row md:items-center md:justify-between lg:mt-[1.6rem] lg:gap-[4rem] lg:rounded-[2.2rem] lg:px-[4rem] lg:py-[2.6rem]"
        >
          <div aria-hidden="true" className="absolute -bottom-24 -right-16 -z-10 size-64 rounded-full bg-[var(--color-shadow-saffron)] blur-3xl lg:size-[32rem] lg:blur-[8rem]" />
          <div className="flex items-center gap-4 lg:gap-[2.2rem]">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--color-saffron)] text-[var(--color-espresso)] lg:size-[6rem]">
              <Icon name={data.help.icon} className="size-7 lg:size-[2.8rem]" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[1.3rem] font-medium leading-tight text-[var(--color-cream)] sm:text-[1.5rem] lg:text-[2.4rem]">{data.help.title}</span>
              <span className="mt-1 block font-sans text-[0.92rem] leading-[1.6] text-[var(--color-cream-70)] lg:mt-[0.6rem] lg:text-[1.35rem]">{data.help.text}</span>
            </span>
          </div>
          <a href={data.help.buttonUrl} className={`${buttonClass} ${buttonSize} shrink-0`}>
            {data.help.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-[1.1rem] lg:size-[1.5rem]`} />
          </a>
        </div>
      </div>
    </section>
  );
};
