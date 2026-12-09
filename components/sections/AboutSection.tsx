import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * On cream. From 1024px up the text on the left and the photos on the right. The text: the heading, then the chef's
 * words in the serif's italic beside a saffron bar (with the name and the role under them) and, after a thin line,
 * three figures side by side split by thin lines. The photos as a small mosaic in two columns: the chef at the pass
 * tall on the left, and on the right a saffron card ("12+ Years of fire & flavour" with a chef's hat) above the
 * plating photo. Phones and tablets: the text first, the mosaic under it (same shape, it only shrinks).
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-main)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div className="grid gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-[1fr_54rem] lg:items-center lg:gap-[9rem] lg:px-[7rem]">
        <div className="min-w-0">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} breakAccent />

          <figure data-reveal className="mt-6 border-l-[3px] border-[var(--color-saffron)] pl-5 lg:mt-[2.8rem] lg:border-l-[0.25rem] lg:pl-[2.4rem]">
            <blockquote className="font-display text-[1.3rem] italic leading-[1.5] text-[var(--color-espresso)] sm:text-[1.45rem] lg:text-[2.3rem] lg:leading-[3.4rem]">
              “{data.quote.text}”
            </blockquote>
            <figcaption className="mt-3 font-sans text-[0.9rem] lg:mt-[1.4rem] lg:text-[1.3rem]">
              <span className="font-bold text-[var(--color-espresso)]">{data.quote.name}</span>
              <span className="text-[var(--color-text-muted)]"> · {data.quote.role}</span>
            </figcaption>
          </figure>

          <dl data-reveal className="mt-7 grid grid-cols-3 border-t border-[var(--color-border-strong)] pt-5 lg:mt-[3rem] lg:border-t-[0.0625rem] lg:pt-[2.4rem]">
            {data.stats.map((stat, index) => (
              <div
                key={stat.id}
                className={`flex flex-col-reverse justify-end ${index ? "border-l border-[var(--color-border-strong)] pl-4 sm:pl-6 lg:border-l-[0.0625rem] lg:pl-[3.2rem]" : "pr-4 sm:pr-6 lg:pr-[3.2rem]"}`}
              >
                <dt className="mt-1 whitespace-nowrap font-sans text-[0.75rem] font-medium leading-snug text-[var(--color-text-muted)] sm:text-[0.85rem] lg:mt-[0.6rem] lg:text-[1.2rem]">{stat.label}</dt>
                <dd className="font-display text-[1.75rem] font-medium leading-none tracking-[-0.03em] text-[var(--color-saffron-deep)] sm:text-[2.2rem] lg:text-[3.8rem]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="mx-auto grid w-full max-w-[34rem] grid-cols-[1.2fr_1fr] gap-3 sm:max-w-[40rem] sm:gap-4 lg:max-w-none lg:gap-[1.6rem]">
          <div className="relative row-span-2 overflow-hidden rounded-[1.25rem] rounded-tl-[4rem] lg:rounded-[2rem] lg:rounded-tl-[8rem]">
            <Image
              src={data.primaryImage}
              alt={data.primaryImageAlt}
              fill
              quality={90}
              sizes="(min-width: 1920px) 470px, (min-width: 1024px) 25vw, (min-width: 640px) 22rem, 52vw"
              className="object-cover"
            />
          </div>
          <p className="flex flex-col justify-between gap-6 rounded-[1.25rem] bg-[var(--color-saffron)] p-4 text-[var(--color-espresso)] sm:p-5 lg:gap-[3rem] lg:rounded-[2rem] lg:p-[2.6rem]">
            <span className="grid size-11 place-items-center rounded-full bg-[var(--color-espresso)] text-[var(--color-saffron-light)] lg:size-[4.8rem]">
              <Icon name={data.badge.icon} className="size-6 lg:size-[2.4rem]" />
            </span>
            <span>
              <span className="block font-display text-[2.2rem] font-medium leading-none tracking-[-0.03em] sm:text-[2.8rem] lg:text-[5.2rem]">{data.badge.value}</span>
              <span className="mt-1.5 block font-sans text-[0.8rem] font-bold leading-snug sm:text-[0.9rem] lg:mt-[0.8rem] lg:text-[1.3rem]">{data.badge.label}</span>
            </span>
          </p>
          <div className="relative aspect-square overflow-hidden rounded-[1.25rem] rounded-br-[4rem] lg:rounded-[2rem] lg:rounded-br-[8rem]">
            <Image
              src={data.secondaryImage}
              alt={data.secondaryImageAlt}
              fill
              quality={90}
              sizes="(min-width: 1920px) 390px, (min-width: 1024px) 21vw, (min-width: 640px) 18rem, 44vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
