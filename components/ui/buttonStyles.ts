/** Shared shape of the buttons (pills): height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize = "h-12 gap-2.5 rounded-full px-7 text-[0.95rem] lg:h-[4.6rem] lg:gap-[0.9rem] lg:px-[2.8rem] lg:text-[1.3rem]";

/**
 * Saffron pill with espresso text ("Book a Table" in the hero and the header, the form button): on hover it lifts a
 * little and turns a lighter saffron, with a warm glow under it
 */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-saffron)] font-sans font-bold text-[var(--color-espresso)] shadow-[0_1rem_2rem_-1rem_var(--color-shadow-saffron)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-saffron-light)] disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0 disabled:hover:bg-[var(--color-saffron)]";

/** Outlined pill on espresso ("Explore the Menu" in the hero): a faint cream outline, filled cream with espresso text on hover */
export const outlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-cream-30)] font-sans font-bold text-[var(--color-cream)] transition-colors duration-300 hover:border-[var(--color-cream)] hover:bg-[var(--color-cream)] hover:text-[var(--color-espresso)] lg:border-[0.0625rem]";

/** Espresso pill on cream ("Reserve to Taste" in the popular dishes): turns saffron on hover */
export const darkButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-espresso)] font-sans font-bold text-[var(--color-cream)] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-saffron)] hover:text-[var(--color-espresso)]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
