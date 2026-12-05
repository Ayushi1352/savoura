import Image from "next/image";
import type { PopularItem, PopularData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonSize, darkButtonClass } from "@/components/ui/buttonStyles";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Place of each dish in the mosaic from 1024px up: the first large on the left, the second wide, the last two side by side */
const tileClass = ["lg:col-span-2 lg:row-span-2", "lg:col-span-2", "", ""];

/**
 * One dish as a photo card: the photo fills it (it zooms in a little on hover) under a shade rising from the bottom; its
 * tag on a frosted pill in the top left corner and the price on a saffron pill in the top right; at the foot the serif
 * name and the line (the large card shows them larger).
 */
const Dish = ({ item, index }: { item: PopularItem; index: number }) => {
  const large = index === 0;
  return (
    <li
      data-reveal
      data-reveal-delay={index * 90}
      className={`group relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-[1.5rem] p-5 sm:min-h-[22rem] sm:p-6 lg:min-h-0 lg:rounded-[2.2rem] ${
        large ? "lg:p-[3.6rem]" : "lg:p-[2.6rem]"
      } ${tileClass[index] ?? ""}`}
    >
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        quality={90}
        sizes={index < 2 ? "(min-width: 1920px) 840px, (min-width: 1024px) 44vw, (min-width: 768px) 46vw, 92vw" : "(min-width: 1920px) 410px, (min-width: 1024px) 22vw, (min-width: 768px) 46vw, 92vw"}
        className="-z-20 object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--color-shade)_0%,var(--color-shade-soft)_45%,var(--color-shade-clear)_75%)]" />

      <span className="absolute left-4 top-4 rounded-full border border-[var(--color-cream-30)] bg-[var(--color-glass)] px-3 py-1.5 font-sans text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[var(--color-cream)] backdrop-blur-md sm:left-5 sm:top-5 lg:left-[2rem] lg:top-[2rem] lg:border-[0.0625rem] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[0.95rem]">
        {item.tag}
      </span>
      <span className="absolute right-4 top-4 rounded-full bg-[var(--color-saffron)] px-3.5 py-1.5 font-sans text-[0.9rem] font-extrabold text-[var(--color-espresso)] sm:right-5 sm:top-5 lg:right-[2rem] lg:top-[2rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.3rem]">
        {item.price}
      </span>

      <h3
        className={`font-display font-medium leading-tight tracking-[-0.02em] text-[var(--color-cream)] ${
          large ? "text-[1.6rem] sm:text-[1.8rem] lg:text-[4rem] lg:leading-[4.6rem]" : "text-[1.35rem] sm:text-[1.5rem] lg:text-[2.2rem]"
        }`}
      >
        {item.title}
      </h3>
      <p
        className={`mt-1.5 font-sans text-[0.92rem] leading-[1.6] text-[var(--color-cream-70)] lg:mt-[0.8rem] ${
          large ? "lg:max-w-[48rem] lg:text-[1.45rem] lg:leading-[2.3rem]" : "lg:text-[1.2rem] lg:leading-[1.9rem]"
        }`}
      >
        {item.text}
      </p>
    </li>
  );
};

/**
 * On warm parchment. The heading on the left and, from 1024px up, the intro text and the espresso "Reserve to Taste"
 * pill on the right, at the foot of the heading. Under it the four dishes as a mosaic: from 1024px up the first one
 * large on the left (two rows high), the second wide at the top right and the last two side by side under it.
 * Tablets: two by two; phones: one under the other.
 */
export const PopularSection = ({ data }: { data?: PopularData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-tint)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <div className="grid gap-5 lg:grid-cols-[1fr_46rem] lg:items-end lg:gap-[6rem]">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} breakAccent />
          <div data-reveal className="flex flex-col items-start gap-6 lg:gap-[2.6rem]">
            <p className="max-w-[40rem] font-sans text-base leading-[1.75] text-[var(--color-text-soft)] sm:text-[1.05rem] lg:max-w-none lg:text-[1.45rem] lg:leading-[2.4rem]">
              {data.description}
            </p>
            <a href={data.buttonUrl} className={`${darkButtonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-[1.1rem] lg:size-[1.5rem]`} />
            </a>
          </div>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-[4.4rem] lg:h-[64rem] lg:grid-cols-4 lg:grid-rows-2 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <Dish key={item.id} item={item} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
};
