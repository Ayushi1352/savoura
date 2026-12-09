"use client";

import Image from "next/image";
import { useState } from "react";
import type { MenuData } from "@/types/templates.types";

/** Colour of each tag on the menu (templates.json → Menu.tags): green for veg, chili for spicy, saffron for the chef's picks */
const tagTone: Record<string, string> = {
  veg: "border-[var(--color-herb)] text-[var(--color-herb)]",
  spicy: "border-[var(--color-chili)] text-[var(--color-chili)]",
  chef: "border-[var(--color-saffron)] bg-[var(--color-saffron)] text-[var(--color-espresso)]",
};

/**
 * The category tabs (centred pills; the chosen one saffron, the others outlined; on narrow phones they scroll sideways
 * instead of wrapping) and the chosen category. From 1024px up its photo on the left in a tall frame, with the category's
 * name and line on a shade at its foot, and its dishes on the right, one under the other. Each dish: the serif name, a
 * dotted line and the price in saffron, the description, and its tags as small pills. The note sits at the foot.
 * Tablets: the photo as a wide banner over the dishes in two columns; phones: the banner, then one column.
 * A new category fades in.
 */
export const MenuBoard = ({ data }: { data: MenuData }) => {
  const [active, setActive] = useState(data.categories[0]?.id);
  const category = data.categories.find((entry) => entry.id === active) ?? data.categories[0];
  if (!category) return null;

  return (
    <div data-reveal>
      <div role="tablist" aria-label={data.filterLabel} className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:mt-[2.8rem] lg:gap-[1rem]">
        {data.categories.map((entry) => {
          const current = entry.id === category.id;
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              id={`menu-tab-${entry.id}`}
              aria-selected={current}
              aria-controls="menu-panel"
              onClick={() => setActive(entry.id)}
              className={`h-11 shrink-0 rounded-full border px-5 font-sans text-[0.9rem] font-bold transition-colors duration-300 lg:h-[4.2rem] lg:border-[0.0625rem] lg:px-[2.2rem] lg:text-[1.25rem] ${
                current
                  ? "border-[var(--color-saffron)] bg-[var(--color-saffron)] text-[var(--color-espresso)]"
                  : "border-[var(--color-espresso-line)] text-[var(--color-cream-70)] hover:border-[var(--color-saffron)] hover:text-[var(--color-saffron-light)]"
              }`}
            >
              {entry.title}
            </button>
          );
        })}
      </div>

      <div
        key={category.id}
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`menu-tab-${category.id}`}
        className="mt-6 grid gap-6 transition-[opacity,transform] duration-500 starting:translate-y-3 starting:opacity-0 lg:mt-[3rem] lg:grid-cols-[34rem_1fr] lg:gap-[6rem]"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] md:aspect-[16/6] lg:aspect-auto lg:min-h-[34rem] lg:rounded-[2rem]">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            quality={90}
            sizes="(min-width: 1920px) 544px, (min-width: 1024px) 29vw, 92vw"
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,var(--color-shade)_0%,var(--color-shade-clear)_100%)] px-5 pb-5 pt-16 sm:px-7 sm:pb-6 lg:px-[2.6rem] lg:pb-[2.6rem] lg:pt-[8rem]">
            <p className="font-display text-[1.6rem] font-medium leading-tight text-[var(--color-cream)] sm:text-[1.9rem] lg:text-[2.6rem]">{category.title}</p>
            <p className="mt-1 font-sans text-[0.9rem] text-[var(--color-cream-70)] lg:mt-[0.5rem] lg:text-[1.2rem]">{category.text}</p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <ul className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-1">
            {category.items.map((item) => (
              <li key={item.id} className="border-b border-dashed border-[var(--color-espresso-line)] py-4 first:pt-0 md:[&:nth-child(2)]:pt-0 lg:border-b-[0.0625rem] lg:py-[1.3rem] lg:[&:nth-child(2)]:pt-[1.3rem] lg:first:pt-0">
                <div className="flex items-baseline gap-3 lg:gap-[1.4rem]">
                  <h3 className="font-display text-[1.2rem] font-medium leading-snug text-[var(--color-cream)] sm:text-[1.3rem] lg:text-[1.85rem]">{item.title}</h3>
                  <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-[var(--color-espresso-line)] lg:border-b-[0.15rem]" />
                  <p className="shrink-0 font-sans text-[1.05rem] font-extrabold text-[var(--color-saffron-light)] lg:text-[1.5rem]">{item.price}</p>
                </div>
                <p className="mt-1.5 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-cream-70)] lg:mt-[0.5rem] lg:max-w-[70rem] lg:text-[1.2rem] lg:leading-[1.9rem]">{item.text}</p>
                {item.tags.length > 0 && (
                  <p className="mt-2.5 flex flex-wrap gap-1.5 lg:mt-[0.7rem] lg:gap-[0.6rem]">
                    {item.tags.map((id) => (
                      <span
                        key={id}
                        className={`rounded-full border px-2.5 py-0.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.1em] lg:border-[0.0625rem] lg:px-[0.9rem] lg:py-[0.25rem] lg:text-[0.85rem] ${tagTone[id] ?? ""}`}
                      >
                        {data.tags.find((tag) => tag.id === id)?.label}
                      </span>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-sans text-[0.85rem] italic text-[var(--color-cream-70)] lg:mt-auto lg:pt-[1.4rem] lg:text-[1.1rem]">{data.note}</p>
        </div>
      </div>
    </div>
  );
};
