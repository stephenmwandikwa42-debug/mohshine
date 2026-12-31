import { createServerFn } from "@tanstack/react-start";

import { publicClient } from "@/integrations/supabase/public-client";
import { emptyContent, readContent } from "@/lib/site-content";

/** Edited content for every page. If it cannot be read, the site shows its original content. */
export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { data, error } = await publicClient()
      .from("site_content")
      .select("kind, key, value")
      .abortSignal(AbortSignal.timeout(4000));
    if (error) throw new Error(error.message);
    return readContent(data);
  } catch (error) {
    console.error("Site content could not be read; showing the original content.", error);
    return emptyContent;
  }
});
