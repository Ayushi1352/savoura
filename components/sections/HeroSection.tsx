import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";

/**
 * The words of the badge written once around a circle (an SVG text on a circular path, spread evenly by textLength),
 * with one more bullet after them, so the ring closes with the same mark as between the words,
 * turning slowly around the saffron flame in the middle
 */
const Badge = ({ icon, label }: { icon: string; label: string }) => (
  <div className="relative grid size-[9.5rem] shrink-0 place-items-center rounded-full border border-[var(--color-cream-12)] bg-[var(--color-glass)] backdrop-blur-md sm:size-[10.5rem] lg:size-[17rem] lg:border-[0.0625rem]">
    <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full animate-spin-slow fill-[var(--color-cream)]">
      <defs>
        <path id="hero-badge-ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
      </defs>
      <text fontSize="15" className="font-sans font-bold uppercase">
        <textPath href="#hero-badge-ring" textLength="462" lengthAdjust="spacing">
          {`${label} • `}
        </textPath>
      </text>
    </svg>
    <span className="sr-only">{label}</span>
    <span className="grid size-14 place-items-center rounded-full bg-[var(--color-saffron)] text-[var(--color-espresso)] sm:size-16 lg:size-[6.4rem]">
      <Icon name={icon} className="size-7 sm:size-8 lg:size-[3.2rem]" />
    </span>
  </div>
);

/**
 * The shared table photo across the whole width, under an espresso shade that is almost solid on the left (where the
 * text sits) and clears towards the right, and a second shade rising from the bottom. On it: the label after a saffron
 * flame, the large serif title (the second line in saffron italics), the text and the two pills ("Book a Table" in
 * saffron, "Explore the Menu" outlined). From 768px up the turning badge sits on the right of the title. Last, after a
 * thin line, the three highlights side by side, each with a saffron icon in a ring (one under the other on phones).
 * The header floats over the top; the space under the highlights is the same as every section's (--section-gap).
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate overflow-hidden bg-[var(--color-espresso)]">
      <Image
        src={data.image}
        alt={data.imageAlt}
        fill
        priority
        quality={75}
        sizes="(min-width: 1920px) 1920px, 100vw"
        className="-z-20 object-cover object-[70%_50%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-shade)_0%,var(--color-shade)_30%,var(--color-shade-soft)_70%,var(--color-shade-clear)_100%)] max-lg:bg-[linear-gradient(180deg,var(--color-shade-soft)_0%,var(--color-shade)_55%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-[linear-gradient(0deg,var(--color-espresso)_0%,var(--color-shade-clear)_100%)]" />

      <div className="px-4 pb-[var(--section-gap)] pt-28 sm:px-6 sm:pt-36 md:px-8 lg:px-[7rem] lg:pt-[14rem]">
        <div className="flex items-end justify-between gap-10 lg:gap-[6rem]">
          <div data-reveal className="min-w-0 max-w-[40rem] lg:max-w-[82rem]">
            <p className="flex items-center gap-2.5 font-sans text-[0.78rem] font-bold uppercase tracking-[0.22em] text-[var(--color-saffron-light)] sm:text-[0.85rem] lg:gap-[1rem] lg:text-[1.15rem]">
              <Icon name="PiFlameFill" className="size-4 text-[var(--color-saffron)] lg:size-[1.6rem]" />
              {data.label}
            </p>
            <h1 className="mt-5 font-display text-[length:min(3rem,calc((100vw-2rem)/10.6))] font-medium leading-[1.04] tracking-[-0.035em] text-[var(--color-cream)] sm:text-[length:min(4.6rem,calc((100vw-4rem)/10.6))] lg:mt-[2.2rem] lg:text-[7.6rem] lg:leading-[8rem]">
              <span className="block">{data.titleTop}</span>
              <span className="block font-normal italic text-[var(--color-saffron-light)]">{data.titleAccent}</span>
            </h1>
            <p className="mt-5 max-w-[36rem] font-sans text-[1rem] leading-[1.75] text-[var(--color-cream-70)] sm:text-[1.1rem] lg:mt-[2.4rem] lg:max-w-[60rem] lg:text-[1.55rem] lg:leading-[2.6rem]">
              {data.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-[3.4rem] lg:gap-[1.4rem]">
              <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
                {data.primaryButton.text}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-[1.1rem] lg:size-[1.5rem]`} />
              </a>
              <a href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
                {data.secondaryButton.text}
              </a>
            </div>
          </div>

          <div data-reveal className="mb-2 hidden md:block lg:mb-[1rem]">
            <Badge icon={data.badge.icon} label={data.badge.label} />
          </div>
        </div>

        <ul className="mt-10 grid border-t border-[var(--color-cream-12)] md:grid-cols-3 lg:mt-[5rem] lg:border-t-[0.0625rem]">
          {data.highlights.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className={`flex items-center gap-4 py-4 last:pb-0 md:pb-0 lg:gap-[1.6rem] lg:pt-[2.6rem] ${
                index ? "border-t border-[var(--color-cream-12)] md:border-l md:border-t-0 md:pl-6 lg:border-l-[0.0625rem] lg:pl-[3.6rem]" : "md:pr-6 lg:pr-[3.6rem]"
              }`}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[var(--color-saffron)] text-[var(--color-saffron-light)] lg:size-[5rem] lg:border-[0.0625rem]">
                <Icon name={item.icon} className="size-[1.4rem] lg:size-[2.2rem]" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1.15rem] font-medium text-[var(--color-cream)] lg:text-[1.9rem]">{item.title}</span>
                <span className="mt-0.5 block font-sans text-[0.88rem] text-[var(--color-cream-70)] lg:mt-[0.3rem] lg:text-[1.25rem]">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
