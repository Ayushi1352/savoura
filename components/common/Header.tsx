"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/buttonStyles";
import { sectionId, useActiveSection } from "@/components/ui/useActiveSection";

/**
 * A full-width bar over the top of the dark hero: clear at first with a faint line under it, then, once the page
 * scrolls, solid espresso with a soft shadow and a little lower. The light logo sits on the left, the links in the middle
 * and the saffron "Book a Table" pill on the right. The current section's link turns light saffron with a small saffron
 * dot under it; on the contact section (which has the button instead of a link) no link is marked and the button gets
 * a ring.
 * Phones and tablets get a round menu button that slides in an espresso drawer from the right: the links large and
 * numbered, the button at its foot. The page behind it is dimmed.
 */
export const Header = ({ data, company }: { data?: HeaderData; company: CompanyData }) => {
  // the button's section is watched too, so reaching it clears the last link's mark instead of keeping it
  const active = useActiveSection(data ? [...data.navLinks.map((link) => link.url), data.buttonUrl] : []);
  const buttonCurrent = data ? sectionId(data.buttonUrl) === active : false;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  /** The logo scrolls back to the top and drops any "#section" from the address bar, without reloading the page */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 mx-auto max-w-[120rem]">
      <div
        className={`flex items-center gap-4 border-b px-4 transition-[height,background-color,box-shadow,border-color] duration-300 sm:px-6 md:px-8 lg:gap-[3rem] lg:border-b-[0.0625rem] lg:px-[7rem] ${
          scrolled
            ? "h-16 border-[var(--color-espresso-line)] bg-[var(--color-espresso)] shadow-[0_1.2rem_2.8rem_-1.6rem_var(--color-shadow-strong)] lg:h-[6.4rem]"
            : "h-[4.5rem] border-[var(--color-cream-12)] bg-transparent lg:h-[8rem]"
        }`}
      >
        <Link href={data.logoUrl} onClick={goHome} aria-label={data.homeLabel} className="shrink-0 transition-opacity duration-300 hover:opacity-80">
          <Logo company={company} className="text-[0.95rem] lg:text-[1.55rem]" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="mx-auto hidden items-center gap-[0.6rem] lg:flex">
          {data.navLinks.map((link) => {
            const current = sectionId(link.url) === active;
            return (
              <a
                key={link.id}
                href={link.url}
                aria-current={current ? "location" : undefined}
                className={`relative whitespace-nowrap px-[1.4rem] py-[1rem] font-sans text-[1.2rem] font-semibold leading-none transition-colors duration-300 after:absolute after:bottom-0 after:left-1/2 after:size-[0.45rem] after:-translate-x-1/2 after:rounded-full after:bg-[var(--color-saffron)] after:transition-[opacity,transform] after:duration-300 ${
                  current
                    ? "text-[var(--color-saffron-light)] after:scale-100 after:opacity-100"
                    : "text-[var(--color-cream-70)] after:scale-0 after:opacity-0 hover:text-[var(--color-cream)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <a
            href={data.buttonUrl}
            aria-current={buttonCurrent ? "location" : undefined}
            className={`${buttonClass} h-11 gap-2 rounded-full px-5 text-[0.9rem] max-sm:hidden lg:h-[4.2rem] lg:gap-[0.7rem] lg:px-[2.2rem] lg:text-[1.2rem] ${
              buttonCurrent
                ? "ring-2 ring-[var(--color-saffron-light)] ring-offset-2 ring-offset-[var(--color-espresso)] lg:ring-[0.15rem] lg:ring-offset-[0.2rem]"
                : ""
            }`}
          >
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={data.openMenuLabel}
            className="grid size-11 place-items-center rounded-full border border-[var(--color-cream-30)] text-[var(--color-cream)] transition-colors hover:border-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-[var(--color-espresso)] lg:hidden"
          >
            <Icon name="PiListBold" className="size-5" />
          </button>
        </div>
      </div>

      {/* the page behind the open menu is dimmed, a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-[var(--color-overlay)] backdrop-blur-sm transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      {/* phones and tablets: an espresso drawer from the right, the full height of the screen */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`fixed inset-y-0 right-0 flex w-[min(24rem,88vw)] flex-col bg-[var(--color-espresso)] shadow-[-1.5rem_0_3rem_-1.5rem_var(--color-shadow-strong)] transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-[var(--color-espresso-line)] px-5">
          <Logo company={company} className="text-[0.85rem]" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={data.closeMenuLabel}
            className="grid size-11 place-items-center rounded-full border border-[var(--color-cream-30)] text-[var(--color-cream)] transition-colors hover:border-[var(--color-saffron)] hover:bg-[var(--color-saffron)] hover:text-[var(--color-espresso)]"
          >
            <Icon name="PiXBold" className="size-5" />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto px-5 py-4">
          {data.navLinks.map((link, index) => {
            const current = sectionId(link.url) === active;
            return (
              <li key={link.id}>
                <a
                  href={link.url}
                  onClick={() => setOpen(false)}
                  aria-current={current ? "location" : undefined}
                  className={`group flex items-baseline gap-4 border-b border-[var(--color-espresso-line)] py-3.5 font-display text-[1.45rem] font-medium transition-colors ${
                    current ? "text-[var(--color-saffron-light)]" : "text-[var(--color-cream)] hover:text-[var(--color-saffron-light)]"
                  }`}
                >
                  <span className="font-sans text-[0.75rem] font-bold tracking-[0.1em] text-[var(--color-saffron)]">{String(index + 1).padStart(2, "0")}</span>
                  {link.label}
                  <Icon name="PiArrowUpRightBold" className="ml-auto size-4 self-center text-[var(--color-saffron)] transition-transform group-hover:rotate-45" />
                </a>
              </li>
            );
          })}
        </ul>
        <div className="shrink-0 border-t border-[var(--color-espresso-line)] p-5">
          <a href={data.buttonUrl} onClick={() => setOpen(false)} className={`${buttonClass} h-12 w-full gap-2 rounded-full text-base`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-5`} />
          </a>
        </div>
      </nav>
    </header>
  );
};
