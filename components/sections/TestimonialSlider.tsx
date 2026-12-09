"use client";

import Image from "next/image";
import { useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Stars } from "@/components/ui/Stars";
import { fill } from "@/components/ui/text";

const arrowClass =
  "grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-espresso)] transition-colors duration-300 hover:border-[var(--color-espresso)] hover:bg-[var(--color-espresso)] hover:text-[var(--color-cream)] lg:size-[5rem] lg:border-[0.0625rem]";

/**
 * One review at a time on a large cream card: a saffron quote mark, the review in the serif's italic, centred, the stars,
 * the name and the occasion, and the dish they loved on a pale saffron chip. A new review fades in.
 * Under the card the guests' round photos in a row between the two arrows: the current one larger with a saffron ring,
 * a tap on another shows that review. The arrows go round (after the last review comes the first).
 */
export const TestimonialSlider = ({ data }: { data: TestimonialsData }) => {
  const [index, setIndex] = useState(0);
  const count = data.items.length;
  const item = data.items[index];
  if (!item) return null;
  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  return (
    <div data-reveal className="mx-auto mt-10 max-w-[56rem] lg:mt-[5.6rem] lg:max-w-[112rem]">
      <figure
        key={item.id}
        aria-live="polite"
        className="relative rounded-[1.75rem] bg-[var(--color-bg-card)] px-5 pb-7 pt-11 text-center shadow-[0_2.4rem_4rem_-2.8rem_var(--color-shadow-strong)] transition-[opacity,transform] duration-500 starting:translate-y-2 starting:opacity-0 sm:px-10 sm:pb-9 lg:rounded-[2.8rem] lg:px-[10rem] lg:pb-[3.6rem] lg:pt-[5.4rem]"
      >
        <span className="absolute left-1/2 top-0 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--color-saffron)] text-[var(--color-espresso)] ring-[0.4rem] ring-[var(--color-bg-tint)] lg:size-[7rem] lg:ring-[0.8rem]">
          <Icon name="PiQuotesFill" className="size-6 lg:size-[3rem]" />
        </span>
        <blockquote className="font-display text-[1.2rem] italic leading-[1.6] text-[var(--color-espresso)] sm:text-[1.4rem] lg:text-[2.6rem] lg:leading-[4rem]">“{item.quote}”</blockquote>
        <figcaption className="mt-5 flex flex-col items-center gap-2 lg:mt-[2.4rem] lg:gap-[1rem]">
          <Stars count={item.stars} label={fill(data.ratingLabel, { stars: item.stars })} className="size-4 lg:size-[1.6rem]" />
          <span className="font-display text-[1.15rem] font-medium text-[var(--color-espresso)] lg:text-[2rem]">
            {item.name}
            <span className="font-sans text-[0.85rem] font-medium text-[var(--color-text-muted)] lg:text-[1.25rem]"> · {item.role}</span>
          </span>
          <span className="rounded-full bg-[var(--color-saffron-soft)] px-3 py-1 font-sans text-[0.75rem] font-bold text-[var(--color-saffron-deep)] lg:px-[1.2rem] lg:py-[0.4rem] lg:text-[1.05rem]">
            {data.dishLabel}: {item.dish}
          </span>
        </figcaption>
      </figure>

      <div className="mt-5 flex items-center justify-center gap-3 sm:gap-5 lg:mt-[2.6rem] lg:gap-[2.4rem]">
        <button type="button" onClick={() => go(-1)} aria-label={data.previousLabel} className={arrowClass}>
          <Icon name="PiArrowLeftBold" className="size-[1.1rem] lg:size-[1.7rem]" />
        </button>
        <ul className="flex items-center gap-2 sm:gap-3 lg:gap-[1.4rem]">
          {data.items.map((entry, n) => {
            const current = n === index;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => setIndex(n)}
                  aria-label={fill(data.showLabel, { name: entry.name })}
                  aria-pressed={current}
                  className={`relative block overflow-hidden rounded-full transition-[width,height,box-shadow,opacity] duration-300 ${
                    current
                      ? "size-14 opacity-100 ring-2 ring-[var(--color-saffron)] ring-offset-2 ring-offset-[var(--color-bg-tint)] lg:size-[7rem] lg:ring-[0.15rem] lg:ring-offset-[0.3rem]"
                      : "size-10 opacity-60 hover:opacity-100 lg:size-[5rem]"
                  }`}
                >
                  <Image src={entry.image} alt={entry.imageAlt} fill quality={90} sizes="(min-width: 1920px) 112px, (min-width: 1024px) 6vw, 3.5rem" className="object-cover" />
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={() => go(1)} aria-label={data.nextLabel} className={arrowClass}>
          <Icon name="PiArrowRightBold" className="size-[1.1rem] lg:size-[1.7rem]" />
        </button>
      </div>
    </div>
  );
};
