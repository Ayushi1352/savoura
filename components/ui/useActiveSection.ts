"use client";

import { useEffect, useState } from "react";

/** id of the landing page section a link points to ("#about" → "about") */
export const sectionId = (url: string) => url.replace(/^#/, "");

/**
 * Keeps track of the section being read, so its link is shown as the current one: the last section whose top has
 * passed a line near the top of the screen (40% down, at most 200px, so it sits just under the header). A line in the
 * middle of the screen would be wrong on tall screens such as a tablet held upright, where a section can be shorter
 * than half the screen: after a tap on "About" the next section would already reach the middle. At the very bottom
 * of the page the last section counts, even if it is too short to reach the line.
 * The ids are read from the links on every render (joined into one string, so the effect only restarts when they
 * really change): a renamed section is watched at once, even when the dev server keeps the header's state.
 */
export const useActiveSection = (urls: string[]) => {
  const idList = urls.map(sectionId).join(",");
  const [active, setActive] = useState(() => sectionId(urls[0] ?? ""));

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = idList
        .split(",")
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null)
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      // a page without these sections (the 404 page) marks no link
      if (!sections.length) return setActive("");
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const line = Math.min(window.innerHeight * 0.4, 200);
      let current = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= line) current = section;
      setActive(atBottom ? sections[sections.length - 1].id : current.id);
    };
    const onChange = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [idList]);

  return active;
};
