import Image from "next/image";
import type { FeatureItem, WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * One reason: a deep saffron icon on a pale saffron circle, the serif title and the text. From 1024px up the reasons on
 * the left of the photo are mirrored (icon on the right, text aligned right), so both columns face the photo.
 */
const Reason = ({ item, index, mirrored }: { item: FeatureItem; index: number; mirrored: boolean }) => (
  <li data-reveal data-reveal-delay={index * 90} className={`flex items-start gap-4 lg:gap-[2rem] ${mirrored ? "lg:flex-row-reverse lg:text-right" : ""}`}>
    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--color-saffron-soft)] text-[var(--color-saffron-deep)] lg:size-[6rem]">
      <Icon name={item.icon} className="size-7 lg:size-[2.8rem]" />
    </span>
    <span className="min-w-0">
      <span className="block font-display text-[1.25rem] font-medium tracking-[-0.01em] text-[var(--color-espresso)] lg:text-[2.1rem]">{item.title}</span>
      <span className="mt-1 block font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.7rem] lg:text-[1.35rem] lg:leading-[2.15rem]">{item.text}</span>
    </span>
  </li>
);

/**
 * On cream. The heading centred, then from 1024px up three columns: two reasons on the left, the kitchen photo in the
 * middle as a tall capsule inside a dashed saffron ring, and two reasons on the right. Phones and tablets: the photo first, then the four reasons (two by two from 640px up).
 */
export const WhySection = ({ data }: { data?: WhyData }) => {
  if (!data) return null;
  const half = Math.ceil(data.items.length / 2);

  return (
    <section id={data.id} className="bg-[var(--color-bg-main)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div className="px-4 sm:px-6 md:px-8 lg:px-[7rem]">
        <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} align="center" breakAccent />

        <div className="mt-8 grid gap-8 sm:gap-10 lg:mt-[3.2rem] lg:grid-cols-[1fr_22rem_1fr] lg:items-center lg:gap-[5rem]">
          <div data-reveal className="mx-auto w-full max-w-[12rem] sm:max-w-[14rem] lg:order-2 lg:max-w-none">
            <div className="rounded-full p-2 outline-dashed outline-2 outline-[var(--color-saffron)] lg:p-[1rem] lg:outline-[0.125rem]">
              <div className="relative aspect-[9/14] overflow-hidden rounded-full">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  quality={90}
                  sizes="(min-width: 1920px) 384px, (min-width: 1024px) 20vw, (min-width: 640px) 15rem, 13rem"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-[4.4rem]">
            {data.items.slice(0, half).map((item, index) => (
              <Reason key={item.id} item={item} index={index} mirrored />
            ))}
          </ul>
          <ul className="-mt-2 grid gap-6 sm:-mt-4 sm:grid-cols-2 lg:order-3 lg:mt-0 lg:grid-cols-1 lg:gap-[4.4rem]">
            {data.items.slice(half).map((item, index) => (
              <Reason key={item.id} item={item} index={index + half} mirrored={false} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
