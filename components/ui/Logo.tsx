import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

/**
 * The Savoura logo image (templates.json → company.logo): a saffron disc with a cream flame over a short line, like a
 * flame on a hearth, beside "Savoura" in cream serif letters and the small spaced words KITCHEN & BAR, on transparent.
 * It always sits on espresso (the header, the phone menu and the footer), so it has only this light version. It is sized
 * in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, className }: { company: CompanyData; className: string }) => (
  <Image
    src={company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.6em] w-auto ${className}`}
  />
);
