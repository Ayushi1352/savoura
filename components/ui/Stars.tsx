import { Icon } from "@/components/ui/Icon";

/** A row of saffron stars, read out as one label ("5 out of 5 stars") */
export const Stars = ({ count, label, className }: { count: number; label: string; className: string }) => (
  <span role="img" aria-label={label} className="flex gap-0.5 text-[var(--color-saffron)] lg:gap-[0.3rem]">
    {Array.from({ length: count }, (_, n) => (
      <Icon key={n} name="PiStarFill" className={className} />
    ))}
  </span>
);
