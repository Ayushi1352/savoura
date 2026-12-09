import Image from "next/image";
import type { BookingFormData, CompanyData, ContactData, EventItem } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { external } from "@/components/ui/links";
import { BookingForm } from "@/components/sections/BookingForm";

/**
 * On warm parchment. The heading first, across the full width. Under it, from 1024px up, on the left a white card with
 * the form's title, a short line and the booking form (`events` start its "Occasion" list), and on the right the dining
 * room photo exactly as tall as the form card, under a shade rising from the bottom, with "Come and see us" and the phone, e-mail, address and
 * opening hours over its foot as rows split by thin lines (a saffron icon in a ring, the title and the value; the
 * links turn light saffron on hover, with an arrow on the right).
 * Phones and tablets: the heading, the form card, then the photo with the details (the rows two by two from 640px up).
 */
export const ContactSection = ({
  data,
  form,
  events = [],
  company,
}: {
  data?: ContactData;
  form?: BookingFormData;
  events?: EventItem[];
  company: CompanyData;
}) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-tint)] scroll-mt-16 lg:scroll-mt-[6.4rem] py-[var(--section-gap)]">
      <div className="grid gap-6 px-4 sm:px-6 md:px-8 lg:grid-cols-[1fr_52rem] lg:gap-x-[4rem] lg:gap-y-[2.8rem] lg:px-[7rem]">
        <div className="lg:col-span-2">
          <SectionHeading label={data.label} titleTop={data.titleTop} titleAccent={data.titleAccent} description={data.description} />
        </div>
        <div className="min-w-0">
          <div data-reveal className="h-full rounded-[1.5rem] bg-[var(--color-white)] p-5 shadow-[0_2.4rem_4rem_-2.8rem_var(--color-shadow-strong)] sm:p-7 lg:rounded-[2.2rem] lg:px-[3.4rem] lg:py-[2.4rem]">
            <h3 className="flex items-center gap-3 font-display text-[1.5rem] font-medium leading-tight tracking-[-0.01em] text-[var(--color-espresso)] sm:text-[1.65rem] lg:gap-[1rem] lg:text-[2.2rem]">
              <Icon name="PiCalendarBlank" className="size-6 text-[var(--color-saffron-deep)] lg:size-[2.2rem]" />
              {data.form.title}
            </h3>
            <p className="mt-2 font-sans text-[0.95rem] text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.25rem]">{data.form.text}</p>
            {form && <BookingForm data={form} events={events} />}
          </div>
        </div>

        <div data-reveal className="relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-[1.5rem] p-5 sm:p-7 lg:min-h-0 lg:rounded-[2.2rem] lg:p-[3rem]">
          <Image
            src={data.image}
            alt={data.imageAlt}
            fill
            quality={75}
            sizes="(min-width: 1920px) 832px, (min-width: 1024px) 44vw, 92vw"
            className="-z-20 object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--color-shade)_0%,var(--color-shade)_62%,var(--color-shade-soft)_85%,var(--color-shade-clear)_100%)]" />

          <h3 className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.2em] text-[var(--color-saffron-light)] lg:text-[1.15rem]">{data.info.title}</h3>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2 lg:mt-[1rem] lg:grid-cols-1">
            {company.contactItems.map((item) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-saffron)] text-[var(--color-saffron-light)] transition-colors duration-300 group-hover:bg-[var(--color-saffron)] group-hover:text-[var(--color-espresso)] lg:size-[3.6rem] lg:border-[0.0625rem]">
                    <Icon name={item.icon} className="size-5 lg:size-[1.6rem]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-sans text-[0.8rem] font-medium text-[var(--color-cream-70)] lg:text-[1.15rem]">{item.title}</span>
                    <span
                      className={`mt-0.5 block whitespace-pre-line font-sans text-[0.95rem] font-bold text-[var(--color-cream)] transition-colors duration-300 lg:mt-[0.3rem] lg:text-[1.35rem] lg:leading-[2rem] ${item.url ? "group-hover:text-[var(--color-saffron-light)]" : ""}`}
                    >
                      {item.lines.join("\n")}
                    </span>
                  </span>
                  {item.url && (
                    <Icon
                      name="PiArrowUpRightBold"
                      className="size-4 shrink-0 text-[var(--color-cream-70)] transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-[var(--color-saffron-light)] lg:size-[1.5rem]"
                    />
                  )}
                </>
              );
              const row = "group flex items-center gap-4 border-t border-[var(--color-cream-12)] py-3 lg:gap-[1.4rem] lg:border-t-[0.0625rem] lg:py-[0.9rem]";
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className={row}>
                      {content}
                    </a>
                  ) : (
                    <p className={row}>{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
