import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import rawData from "@/data/templates.json";
import type { SavouraTemplateData } from "@/types/templates.types";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import "./globals.css";

// Fraunces (a warm, soft-edged serif with a lively italic) sets the titles, Plus Jakarta Sans everything else.
// Both are variable fonts, so they carry every weight; Fraunces also loads its italic for the highlighted title words.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], fallback: ["Arial", "sans-serif"], variable: "--font-jakarta" });
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], fallback: ["Georgia", "serif"], variable: "--font-fraunces" });

const templateData: SavouraTemplateData = rawData;
const sectionData = templateData.categories.Restaurant.sections;
const commonData = templateData.common;
const headerData = sectionData.Header?.variants?.RestaurantHeader1;
// The footer lists the header menu's links and its "Book a Table" button (whose id is the button's link, "#contact").
const footerLinks = headerData ? [...headerData.navLinks, { id: headerData.buttonUrl, label: headerData.buttonText, url: headerData.buttonUrl }] : [];

const fontVariables = {
  "--font-primary": commonData.theme.fonts.primary,
  "--font-display": commonData.theme.fonts.display,
} as CSSProperties;

export const metadata: Metadata = {
  title: commonData.metadata.title,
  description: commonData.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={commonData.metadata.lang}
      style={fontVariables}
      data-scroll-behavior="smooth"
      // Root font size: 16px, and from 1024px up it follows a 1920px canvas (1rem = 1/120 of the screen, at most 16px),
      // so 1920px, 1440px and 1024px screens show exactly the same layout, only scaled.
      // Every size on the page is in rem, so it all scales together. Menu links scroll smoothly to their section.
      className={`${jakarta.variable} ${fraunces.variable} h-full text-[16px] lg:text-[length:min(16px,calc(100vw/120))] scroll-smooth antialiased [&_:where(a[href],button:not(:disabled),select,summary,[role=button])]:cursor-pointer motion-reduce:scroll-auto motion-reduce:[&_*]:!duration-[0.01ms] motion-reduce:[&_*]:![animation-play-state:paused]`}
    >
      <body className="min-h-full bg-[var(--color-bg-backdrop)] font-sans text-[var(--color-text)] selection:bg-[var(--color-saffron)] selection:text-[var(--color-espresso)]">
        {/*
          The whole site sits in one frame, at most 1920px wide and centred. Up to 1920px it fills the screen, so
          nothing changes; on wider screens or when the browser is zoomed out the page stays in the middle with
          equal space on both sides instead of stretching.
          --section-gap is the one space above and below every section (the hero's bottom too): 56px on every screen,
          phones, tablets, 1024px and 1440px alike. From 1024px up it is set in px, not rem, so it does not scale with the page.
        */}
        <div className="mx-auto flex min-h-screen w-full max-w-[120rem] flex-col overflow-x-clip bg-[var(--color-bg-main)] [--section-gap:3.5rem] lg:[--section-gap:56px]">
          <Header data={headerData} company={commonData.company} />
          {children}
          <ScrollReveal />
          <Footer data={commonData.Footer} company={commonData.company} links={footerLinks} />
        </div>
      </body>
    </html>
  );
}
