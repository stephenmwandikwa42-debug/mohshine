import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";

import { buildSite, emptyContent, type SiteContent } from "@/lib/site-content";

const ContentContext = createContext<SiteContent>(emptyContent);

type Language = "en" | "sw";
const LANGUAGE_KEY = "mohshine.language";

const LanguageContext = createContext<{
  language: Language;
  words: Record<string, string>;
  setLanguage: (language: Language) => void;
}>({ language: "en", words: {}, setLanguage: () => undefined });

export const useLanguage = () => useContext(LanguageContext);

/** The Kiswahili wording is only downloaded by visitors who choose it. The editor always shows English. */
function LanguageProvider({ children }: { children: ReactNode }) {
  const [words, setWords] = useState<Record<string, string> | null>(null);

  const value = useMemo(() => {
    const setLanguage = (language: Language) => {
      try {
        localStorage.setItem(LANGUAGE_KEY, language);
      } catch {
        // The choice still works on this page.
      }
      if (language === "en") setWords(null);
      else void import("@/lib/swahili").then(({ swahili }) => setWords(swahili));
    };
    return { language: words ? ("sw" as const) : ("en" as const), words: words ?? {}, setLanguage };
  }, [words]);

  useEffect(() => {
    if (inEditor()) return;
    try {
      if (localStorage.getItem(LANGUAGE_KEY) !== "sw") return;
    } catch {
      return;
    }
    void import("@/lib/swahili").then(({ swahili }) => setWords(swahili));
  }, []);

  useEffect(() => {
    document.documentElement.lang = words ? "sw" : "en-KE";
  }, [words]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function ContentProvider({
  content,
  children,
}: {
  content: SiteContent;
  children: ReactNode;
}) {
  return (
    <ContentContext.Provider value={content}>
      <LanguageProvider>{children}</LanguageProvider>
    </ContentContext.Provider>
  );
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
  const { words } = useLanguage();
  return (original: string) => {
    // Text changed by the owner wins: the translation would still say the old thing.
    const value = Object.hasOwn(texts, original)
      ? texts[original]!
      : Object.hasOwn(words, original)
        ? words[original]!
        : original;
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
