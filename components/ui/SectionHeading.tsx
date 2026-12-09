/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/**
 * Size of every section title on phones and tablets (it shrinks with the screen so each of its two lines, the title
 * and the highlighted words, fits on one line: the longest is about 12.5 times the font size wide); from 1024px up the
 * canvas size
 */
const titleSize =
  "text-[length:min(2.4rem,calc((100vw-2rem)/13))] leading-[1.12] sm:text-[length:min(3.2rem,calc((100vw-4rem)/13))] lg:text-[4.8rem] lg:leading-[5.6rem]";

/** Size of the text under a title */
const introSize = "text-base leading-[1.75] sm:text-[1.05rem] lg:text-[1.45rem] lg:leading-[2.4rem]";

/** The small saffron diamond with a dot in it, beside every label */
const Ornament = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3 shrink-0 lg:size-[1.2rem]">
    <path d="M8 1 15 8 8 15 1 8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="8" cy="8" r="2" fill="currentColor" />
  </svg>
);

type SectionLabelProps = {
  label: string;
  light: boolean;
  center: boolean;
};

/**
 * Small spaced capitals between thin lines: "◇ OUR MENU ——" on the left, "—— ◇ OUR MENU ◇ ——" when centred; deep
 * saffron on cream, light saffron on espresso
 */
const SectionLabel = ({ label, light, center }: SectionLabelProps) => {
  const line = `h-px w-8 shrink-0 lg:h-[0.0625rem] lg:w-[4rem] ${light ? "bg-[var(--color-saffron-light)]" : "bg-[var(--color-saffron-deep)]"} opacity-60`;
  return (
    <p
      className={`flex items-center gap-2.5 font-sans text-[0.74rem] font-bold uppercase leading-none tracking-[0.22em] sm:text-[0.8rem] lg:gap-[1rem] lg:text-[1.1rem] ${
        light ? "text-[var(--color-saffron-light)]" : "text-[var(--color-saffron-deep)]"
      }`}
    >
      {center && <span aria-hidden="true" className={line} />}
      <Ornament />
      {label}
      {center && <Ornament />}
      <span aria-hidden="true" className={line} />
    </p>
  );
};

type Props = {
  label: string;
  titleTop: string;
  titleAccent: string;
  description?: string;
  align?: "left" | "center";
  /** the highlighted words on a line of their own from 1024px up too (phones and tablets always break before them) */
  breakAccent?: boolean;
  /** "light" on espresso, "dark" on cream */
  tone?: "light" | "dark";
};

/** A section's label, its serif title (the highlighted words in saffron italics) and the intro text, on the left or centred */
export const SectionHeading = ({ label, titleTop, titleAccent, description, align = "left", breakAccent = false, tone = "dark" }: Props) => {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div data-reveal className={center ? "mx-auto flex max-w-[44rem] flex-col items-center text-center lg:max-w-[86rem]" : ""}>
      <SectionLabel label={label} light={light} center={center} />
      <h2
        className={`mt-3 font-display font-medium tracking-[-0.025em] lg:mt-[1.4rem] ${titleSize} ${light ? "text-[var(--color-cream)]" : "text-[var(--color-espresso)]"}`}
      >
        {titleTop}{" "}
        <span className={`${breakAccent ? "block" : "block lg:inline"} font-normal italic ${light ? "text-[var(--color-saffron-light)]" : "text-[var(--color-saffron-deep)]"}`}>
          {titleAccent}
        </span>
      </h2>
      {description && (
        <p
          className={`mt-3 font-sans lg:mt-[1.2rem] ${introSize} ${center ? "max-w-[40rem] lg:max-w-[64rem]" : "max-w-[40rem] lg:max-w-[58rem]"} ${
            light ? "text-[var(--color-cream-70)]" : "text-[var(--color-text-soft)]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
