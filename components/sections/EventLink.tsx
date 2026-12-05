"use client";

import { Icon } from "@/components/ui/Icon";
import { chooseOccasion } from "@/components/ui/occasionEvents";

/** An event card's link ("Plan this event"): it leads to the booking form and picks the event there as the occasion */
export const EventLink = ({ text, url, event }: { text: string; url: string; event: string }) => (
  <a
    href={url}
    onClick={() => chooseOccasion(event)}
    className="group/link inline-flex items-center gap-1.5 font-sans text-[0.9rem] font-bold text-[var(--color-saffron-light)] transition-colors hover:text-[var(--color-cream)] lg:gap-[0.6rem] lg:text-[1.25rem]"
  >
    {text}
    <span className="sr-only">: {event}</span>
    <Icon name="PiArrowUpRightBold" className="size-4 transition-transform duration-300 group-hover/link:rotate-45 lg:size-[1.4rem]" />
  </a>
);
