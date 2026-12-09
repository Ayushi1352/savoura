import Image from "next/image";
import type { EventsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventLink } from "@/components/sections/EventLink";

/**
 * On espresso. The heading (light) on the left with its intro; under it the three events as tall photo cards side by
 * side (from 1024px up). Each card: the photo (it zooms in a little on hover, and the card's thin border turns saffron)
 * under a shade rising from the bottom, a number in the top right, and at its foot a saffron icon disc, the serif
 * title, the line and, after a thin line, the number of guests and the "Plan this event" link to the booking form.
 * Tablets: two side by side and the third across the full width; phones: one under the other.
 */
export const EventsSection = ({ data }: { data?: EventsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-espresso)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} tone="light" />

        <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-[3.2rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className={`group relative isolate flex aspect-[1/1.1] flex-col justify-end overflow-hidden rounded-[1.5rem] border border-[var(--color-espresso-line)] p-5 transition-colors duration-500 hover:border-[var(--color-saffron)] sm:aspect-[5/4.4] sm:p-7 lg:aspect-[4/4.4] lg:rounded-[2.2rem] lg:border-[0.0625rem] lg:p-[3rem] ${
                // tablets: the first two side by side, the third across the full width
                index === 2 ? "md:col-span-2 md:aspect-[2/1] lg:col-span-1" : "md:aspect-[4/5]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                quality={90}
                sizes="(min-width: 1920px) 560px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
                className="-z-20 object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--color-shade)_0%,var(--color-shade)_30%,var(--color-shade-soft)_60%,var(--color-shade-clear)_100%)]" />
              <span aria-hidden="true" className="absolute right-5 top-5 font-display text-[1.1rem] italic text-[var(--color-cream-70)] sm:right-7 sm:top-6 lg:right-[3rem] lg:top-[2.6rem] lg:text-[1.8rem]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="grid size-12 place-items-center rounded-full bg-[var(--color-saffron)] text-[var(--color-espresso)] lg:size-[5.2rem]">
                <Icon name={item.icon} className="size-6 lg:size-[2.4rem]" />
              </span>
              <h3 className="mt-4 font-display text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-[var(--color-cream)] lg:mt-[2rem] lg:text-[2.8rem]">{item.title}</h3>
              <p className="mt-1.5 font-sans text-[0.92rem] leading-[1.6] text-[var(--color-cream-70)] lg:mt-[0.8rem] lg:text-[1.3rem] lg:leading-[2.05rem]">{item.text}</p>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-cream-12)] pt-4 lg:mt-[2rem] lg:border-t-[0.0625rem] lg:pt-[1.8rem]">
                <p className="flex items-center gap-1.5 font-sans text-[0.85rem] font-semibold text-[var(--color-cream)] lg:gap-[0.6rem] lg:text-[1.2rem]">
                  <Icon name="PiUsersThree" className="size-[1.1rem] text-[var(--color-saffron)] lg:size-[1.6rem]" />
                  {item.capacity} {data.capacityLabel}
                </p>
                <EventLink text={data.detailsText} url={data.detailsUrl} event={item.title} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
