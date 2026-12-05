import rawData from "@/data/templates.json";
import type { SavouraTemplateData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

const templateData: SavouraTemplateData = rawData;
const data = templateData.common.NotFound;

/**
 * The page for a missing address, on espresso like the hero (so the header reads the same over it): a saffron glow
 * behind a very large "404" in the serif with only its outline drawn, then, centred, the label after a saffron flame,
 * the title (the second line in saffron italics), the text and the saffron button back to the home page.
 */
export default function NotFound() {
  return (
    <main className="relative isolate flex flex-1 items-center overflow-hidden bg-[var(--color-espresso)]">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-shadow-saffron)] opacity-50 blur-3xl lg:size-[56rem] lg:blur-[12rem]"
      />
      <div className="mx-auto flex max-w-[44rem] flex-col items-center px-4 pb-[var(--section-gap)] pt-32 text-center sm:px-6 sm:pt-40 lg:max-w-[90rem] lg:px-[7rem] lg:pt-[16rem]">
        <p
          aria-hidden="true"
          className="font-display text-[8rem] font-semibold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:2px_var(--color-saffron)] sm:text-[11rem] lg:text-[22rem] lg:[-webkit-text-stroke:0.2rem_var(--color-saffron)]"
        >
          {data.code}
        </p>
        <p className="mt-4 flex items-center gap-2.5 font-sans text-[0.78rem] font-bold uppercase tracking-[0.22em] text-[var(--color-saffron-light)] sm:text-[0.85rem] lg:mt-[2.4rem] lg:gap-[1rem] lg:text-[1.15rem]">
          <Icon name="PiFlameFill" className="size-4 text-[var(--color-saffron)] lg:size-[1.6rem]" />
          {data.label}
        </p>
        <h1 className="mt-4 font-display text-[length:min(2.4rem,calc((100vw-2rem)/12.5))] font-medium leading-[1.12] tracking-[-0.025em] text-[var(--color-cream)] sm:text-[length:min(3.2rem,calc((100vw-4rem)/12.5))] lg:mt-[1.8rem] lg:text-[4.8rem] lg:leading-[5.6rem]">
          {data.titleTop} <span className="block font-normal italic text-[var(--color-saffron-light)]">{data.titleAccent}</span>
        </h1>
        <p className="mt-4 max-w-[36rem] font-sans text-base leading-[1.75] text-[var(--color-cream-70)] sm:text-[1.05rem] lg:mt-[1.8rem] lg:max-w-[58rem] lg:text-[1.45rem] lg:leading-[2.4rem]">
          {data.description}
        </p>
        <a href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-8 lg:mt-[3.4rem]`}>
          {data.buttonText}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-[1.1rem] lg:size-[1.5rem]`} />
        </a>
      </div>
    </main>
  );
}
