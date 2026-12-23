import { useEffect, useState } from "react";

/** Vimeo oEmbed returns a small thumbnail; swapping the size suffix gives a 1280px version. */
async function fetchThumbnail(videoId: string): Promise<string | null> {
  try {
    const res = await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${videoId}`);
    if (!res.ok) return null;
    const data: { thumbnail_url?: string } = await res.json();
    return data.thumbnail_url?.replace("_295x166", "_1280") ?? null;
  } catch {
    return null;
  }
}

/**
 * Fetches high-res thumbnail URLs for a list of Vimeo video IDs.
 * Returns a map of `videoId -> thumbnail URL`; failed lookups are omitted.
 */
export function useVimeoThumbnails(videoIds: string[]) {
  const [thumbnails, setThumbnails] = useState<Record<string, string>>({});
  // Join so callers can pass a fresh array each render without refetching.
  const idsKey = videoIds.join(",");

  useEffect(() => {
    let cancelled = false;
    const ids = idsKey ? idsKey.split(",") : [];

    Promise.all(ids.map(async (id) => [id, await fetchThumbnail(id)] as const)).then((entries) => {
      if (cancelled) return;
      const result: Record<string, string> = {};
      for (const [id, url] of entries) if (url) result[id] = url;
      setThumbnails(result);
    });

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  return thumbnails;
}
