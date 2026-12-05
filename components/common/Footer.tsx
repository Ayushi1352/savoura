import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { external } from "@/components/ui/links";
import { fill } from "@/components/ui/text";

/** Fills `{year}` in the copyright line; cached so the footer can still be prerendered. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

/**
 * Espresso, under a thin saffron line that fades out at both ends, with a faint saffron glow in its top left corner.
 * From 1024px up the brand on the left, taking the free width, and the three other columns together on the right with
 * the same space between them (the last one ends at the same right edge as the header's "Book a Table" button): the light logo, a short line about the restaurant and the social links as round
 * saffron-ringed buttons; then the two columns of the header menu's links (`links`, split by templates.json →
 * Footer.linkGroups); then the contact details that Footer.contactIds picks, each with a saffron icon. Each column
 * heading is a small serif title with a short saffron dash under it. Last the copyright, centred after a thin line.
 * Phones: the brand first, the two link columns side by side, then the contact details. Tablets: the brand across the
 * full width, then the three other columns side by side.
 * The space above the columns is the same section gap as every section's (--section-gap).
 */
export const Footer = async ({ data, company, links = [] }: { data?: FooterData; company: CompanyData; links?: LinkItem[] }) => {
  if (!data) return null;
  const [copyrightStart, copyrightEnd = ""] = fill(data.copyrightText, {
    year: await currentYear(),
  }).split("{poweredBy}");
  const contactItems = data.contactIds.flatMap((id) => company.contactItems.filter((item) => item.id === id));
  const heading =
    "font-display text-[1.25rem] font-medium text-[var(--color-cream)] after:mt-2 after:block after:h-0.5 after:w-8 after:rounded-full after:bg-[var(--color-saffron)] lg:text-[1.75rem] lg:after:mt-[0.9rem] lg:after:h-[0.15rem] lg:after:w-[3.6rem]";
  const linkClass = "font-sans text-[0.95rem] text-[var(--color-cream-70)] transition-colors hover:text-[var(--color-saffron-light)] lg:text-[1.3rem]";

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--color-espresso)] text-[var(--color-cream)]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,var(--color-saffron),transparent)] lg:h-[0.125rem]" />
      <div aria-hidden="true" className="absolute -left-40 -top-40 -z-10 size-96 rounded-full bg-[var(--color-shadow-saffron)] opacity-40 blur-3xl lg:size-[46rem] lg:blur-[10rem]" />

      <div className="grid grid-cols-2 gap-x-6 gap-y-7 px-4 pb-8 pt-[var(--section-gap)] sm:px-6 md:grid-cols-3 md:gap-x-10 md:px-8 lg:grid-cols-[1fr_auto_auto_auto] lg:gap-x-[13rem] lg:px-[7rem] lg:pb-[3.6rem]">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Logo company={company} className="text-[1rem] lg:text-[1.8rem]" />
          <p className="mt-4 max-w-[30rem] font-sans text-[0.95rem] leading-[1.7] text-[var(--color-cream-70)] lg:mt-[1.2rem] lg:max-w-[46rem] lg:text-[1.3rem] lg:leading-[2.1rem]">{data.description}</p>
          <ul aria-label={data.socialLabel} className="mt-4 flex gap-2.5 lg:mt-[1.6rem] lg:gap-[1rem]">
            {data.socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  {...external(link.url)}
                  aria-label={link.label}
                  className="grid size-11 place-items-center rounded-full border border-[var(--color-espresso-line)] text-[var(--color-saffron-light)] transition-[background-color,color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-[var(--color-espresso)] lg:size-[3.8rem] lg:border-[0.0625rem]"
                >
                  <Icon name={link.icon} className="size-5 lg:size-[1.6rem]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {data.linkGroups.map((group) => (
          <nav key={group.id} aria-label={group.title}>
            <h2 className={heading}>{group.title}</h2>
            <ul className="mt-4 flex flex-col gap-2 lg:mt-[1.3rem] lg:gap-[0.7rem]">
              {group.linkIds
                .flatMap((id) => links.filter((link) => link.id === id))
                .map((link) => (
                  <li key={link.id}>
                    <a href={link.url} className={`group inline-flex items-center ${linkClass}`}>
                      <span aria-hidden="true" className="h-px w-0 bg-[var(--color-saffron)] transition-[width,margin] duration-300 group-hover:mr-2 group-hover:w-3 lg:h-[0.0625rem] lg:group-hover:mr-[0.8rem] lg:group-hover:w-[1.4rem]" />
                      {link.label}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 md:col-span-1">
          <h2 className={heading}>{data.contactTitle}</h2>
          <ul className="mt-4 flex flex-col gap-2.5 lg:mt-[1.3rem] lg:gap-[0.9rem]">
            {contactItems.map((item) => {
              const value = item.lines.join("\n");
              const content = (
                <>
                  <Icon name={item.icon} className="mt-0.5 size-5 shrink-0 text-[var(--color-saffron)] lg:mt-[0.2rem] lg:size-[1.8rem]" />
                  <span className="whitespace-pre-line">{value}</span>
                </>
              );
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} aria-label={`${item.title}: ${value}`} className={`flex items-start gap-3 lg:gap-[1.2rem] ${linkClass}`}>
                      {content}
                    </a>
                  ) : (
                    <p className="flex items-start gap-3 font-sans text-[0.95rem] text-[var(--color-cream-70)] lg:gap-[1.2rem] lg:text-[1.3rem]">{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mx-4 border-t border-[var(--color-espresso-line)] py-3.5 sm:mx-6 md:mx-8 lg:mx-[7rem] lg:border-t-[0.0625rem] lg:py-[1.5rem]">
        <p className="text-center font-sans text-[0.85rem] text-[var(--color-cream-70)] lg:text-[1.15rem]">
          {copyrightStart}
          <a
            href={data.poweredBy.url}
            {...external(data.poweredBy.url)}
            className="font-semibold text-[var(--color-cream)] underline-offset-4 transition-colors hover:text-[var(--color-saffron-light)] hover:underline"
          >
            {data.poweredBy.label}
          </a>
          {copyrightEnd}
        </p>
      </div>
    </footer>
  );
};
