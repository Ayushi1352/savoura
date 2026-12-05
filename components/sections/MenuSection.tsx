import type { MenuData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MenuBoard } from "@/components/sections/MenuBoard";

/** On espresso, with a faint saffron glow at the top: the heading centred (light), then the menu with its category tabs */
export const MenuSection = ({ data }: { data?: MenuData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate overflow-hidden bg-[var(--color-espresso)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-shadow-saffron)] opacity-50 blur-3xl lg:h-[30rem] lg:w-[90rem] lg:blur-[10rem]"
      />
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="center" breakAccent tone="light" />
        <MenuBoard data={data} />
      </div>
    </section>
  );
};
