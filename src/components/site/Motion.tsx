import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

import { inEditor } from "@/lib/content";

/** The blocks of a section, with the cards of a list counted one by one. */
function blocks(section: Element) {
  const box = section.querySelector(":scope > .container-page") ?? section;
  return [...box.children].flatMap((child) =>
    child.matches("ul, ol, .grid") && child.children.length > 1 ? [...child.children] : [child],
  );
}

/**
 * Blocks further down the page rise into place the first time they are scrolled to.
 * Nothing is ever hidden beforehand, so the page is complete without this, and for search engines.
 */
export function ScrollMotion() {
  const path = useRouterState({ select: (state) => state.resolvedLocation?.pathname });

  useEffect(() => {
    if (inEditor() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      const arriving = entries.filter((entry) => entry.isIntersecting);
      arriving.forEach((entry, index) => {
        observer.unobserve(entry.target);
        entry.target.animate(
          [
            { opacity: 0, transform: "translateY(28px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 650,
            delay: Math.min(index, 4) * 80,
            easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
            fill: "backwards",
          },
        );
      });
    });
    for (const section of document.querySelectorAll("main > section")) {
      for (const block of blocks(section)) {
        if (block.getBoundingClientRect().top > innerHeight) observer.observe(block);
      }
    }
    return () => observer.disconnect();
  }, [path]);

  return null;
}
