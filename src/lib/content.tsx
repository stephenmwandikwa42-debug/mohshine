import { createContext, useContext, useMemo, type ComponentProps, type ReactNode } from "react";

import { buildSite, emptyContent, type SiteContent } from "@/lib/site-content";

const ContentContext = createContext<SiteContent>(emptyContent);

export function ContentProvider({
  content,
  children,
}: {
  content: SiteContent;
  children: ReactNode;
}) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

/** The page is open inside the admin editor (the frame carries this name). */
export const EDITOR_FRAME = "mohshine-editor";
export const inEditor = () => typeof window !== "undefined" && window.name === EDITOR_FRAME;

/** In the editor only: what is shown on screen, and the original text it belongs to. */
export const shownTexts = new Map<string, string>();

/**
 * Text that can be edited in the admin area. Write the default in the code:
 * tx("Our Products"). Changing that default later drops any edit made to it.
 */
export function useText() {
  const { texts } = useContext(ContentContext);
  return (original: string) => {
    const value = Object.hasOwn(texts, original) ? texts[original]! : original;
    if (inEditor()) shownTexts.set(value.trim(), original);
    return value;
  };
}

/** Company contact details, with any changes made in the admin area. */
export function useSite() {
  const { settings } = useContext(ContentContext);
  return useMemo(() => {
    const site = buildSite(settings);
    return {
      site,
      whatsappLink: (message: string) => `${site.whatsappHref}?text=${encodeURIComponent(message)}`,
    };
  }, [settings]);
}

/** Reviews, job photos, areas, prices and offers entered in the admin area. */
export const useExtras = () => useContext(ContentContext).extras;

const assets = import.meta.glob<string>("../assets/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
});
const imageKeys = new Map(
  Object.entries(assets).map(([path, url]) => [
    url,
    path
      .split("/")
      .pop()!
      .replace(/\.\w+$/, ""),
  ]),
);

/** Same as <img>, but the photo can be replaced in the admin area. */
export function Img({ src, alt, ...props }: ComponentProps<"img">) {
  const { images } = useContext(ContentContext);
  const key = src ? imageKeys.get(src) : undefined;
  const edited = key ? images[key] : undefined;
  return (
    <img
      {...props}
      src={edited?.url ?? src}
      alt={alt === "" ? "" : (edited?.alt ?? alt)}
      data-photo={key}
    />
  );
}
