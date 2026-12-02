import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/api/client";
import { defaultSiteContent, mergeSiteContent, SiteContent, SITE_CONTENT_KEYS } from "@/lib/siteContent";

/** Published site content (header, logo, footer, contact). Falls back to defaults if the DB is unreachable. */
export const useSiteContent = (): SiteContent => {
  const { data } = useQuery({
    queryKey: ["site-content"],
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.from("site_content").select("key, content");
      if (error) throw error;
      const rows: Record<string, unknown> = {};
      for (const row of data ?? []) {
        if ((SITE_CONTENT_KEYS as string[]).includes(row.key)) rows[row.key] = row.content;
      }
      return mergeSiteContent(rows);
    },
    placeholderData: defaultSiteContent,
    retry: 1,
  });
  return data ?? defaultSiteContent;
};
