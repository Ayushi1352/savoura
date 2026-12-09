"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * The questions as separate cream cards in two columns from 1024px up (the first half on the left, the rest on the
 * right; one column on phones and tablets). One answer is open at a time (the first one to start with): its card turns
 * white with a soft shadow, the plus in its saffron-ringed circle turns into a cross on a filled saffron circle, and the
 * answer slides open under the question (grid row 0fr → 1fr, so it opens at its own height).
 */
export const FaqAccordion = ({ items }: { items: FaqItem[] }) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  return (
    <div data-reveal className="mt-6 grid gap-3 sm:gap-4 lg:mt-[3rem] lg:grid-cols-2 lg:items-start lg:gap-[1.6rem]">
      {columns.map((column, c) => (
        <ul key={c} className="grid gap-3 sm:gap-4 lg:gap-[1.6rem]">
          {column.map((item) => {
            const expanded = open === item.id;
            const buttonId = `${baseId}-${item.id}-question`;
            const panelId = `${baseId}-${item.id}-answer`;
            return (
              <li
                key={item.id}
                className={`rounded-[1.25rem] border transition-[background-color,box-shadow,border-color] duration-300 lg:rounded-[1.8rem] lg:border-[0.0625rem] ${
                  expanded
                    ? "border-[var(--color-white)] bg-[var(--color-white)] shadow-[0_1.8rem_3.2rem_-2rem_var(--color-shadow-strong)]"
                    : "border-[var(--color-border)] bg-[var(--color-bg-card)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : item.id)}
                    className="group flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-4 lg:gap-[2rem] lg:px-[2.8rem] lg:py-[1.8rem]"
                  >
                    <span className="flex-1 font-display text-[1.1rem] font-medium leading-snug text-[var(--color-espresso)] transition-colors group-hover:text-[var(--color-saffron-deep)] sm:text-[1.2rem] lg:text-[1.85rem]">
                      {item.question}
                    </span>
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[background-color,color,border-color,transform] duration-300 lg:size-[3.6rem] lg:border-[0.0625rem] ${
                        expanded
                          ? "rotate-45 border-[var(--color-saffron)] bg-[var(--color-saffron)] text-[var(--color-espresso)]"
                          : "border-[var(--color-saffron)] text-[var(--color-saffron-deep)]"
                      }`}
                    >
                      <Icon name="PiPlusBold" className="size-4 lg:size-[1.5rem]" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className={`min-h-0 overflow-hidden transition-[visibility] duration-500 ${expanded ? "visible" : "invisible"}`}>
                    <p className="px-5 pb-5 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] sm:px-6 sm:pr-16 lg:px-[2.8rem] lg:pb-[2rem] lg:pr-[7rem] lg:text-[1.35rem] lg:leading-[2.2rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
};
