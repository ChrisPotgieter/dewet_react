// Public-site content, read live from the Firestore collections managed in /admin.
//
// Each hook returns null while loading, then the content (an empty array / null profile
// if nothing has been added in the admin yet, or the read failed).

import { useMemo } from "react";
import { useFirestoreCollection, useFirestoreDoc } from "./useFirestoreCollection";
import { splitAtAmpersand } from "../lib/text";
import type {
  Client,
  FeaturedVideo,
  GalleryVideo,
  ProfileContent,
  ProfileDoc,
  Slide,
  Testimonial,
} from "../types/content";

type WithId<T> = T & { id: string };

/**
 * Documents from a collection, sorted by their `order` field. Documents without an `order`
 * (e.g. blank ones created in the Firebase console) are excluded by the query.
 */
function useOrderedCollection<T>(collectionName: string): WithId<T>[] | null {
  const { data, loading } = useFirestoreCollection<WithId<T>>(collectionName, { orderByField: "order" });
  return loading ? null : data;
}

export const useFeaturedVideos = () => useOrderedCollection<FeaturedVideo>("favourites");
export const useClients = () => useOrderedCollection<Client>("clients");
export const useTestimonials = () => useOrderedCollection<Testimonial>("testimonials");

/** Gallery videos, excluding ones hidden in the admin. */
export function useGalleryVideos(): WithId<GalleryVideo>[] | null {
  const videos = useOrderedCollection<GalleryVideo & { visible?: boolean }>("gallery");
  return useMemo(() => videos?.filter((v) => v.visible !== false) ?? null, [videos]);
}

function useSlides(docId: string): Slide[] | null {
  const { data, loading } = useFirestoreDoc<{ slides?: Slide[] }>("landing", docId);
  return useMemo(() => (loading ? null : (data?.slides?.filter((s) => s.image) ?? [])), [data, loading]);
}

/** Left and right landing sliders (landing/slides1 and landing/slides2). */
export function useLandingSlides(): { left: Slide[]; right: Slide[] } | null {
  const left = useSlides("slides1");
  const right = useSlides("slides2");
  return useMemo(() => (left && right ? { left, right } : null), [left, right]);
}

/** Profile copy from profile/config; null while loading or if the document doesn't exist yet. */
export function useProfileContent(): ProfileContent | null {
  const { data, loading } = useFirestoreDoc<Partial<ProfileDoc>>("profile", "config");

  return useMemo(() => {
    if (loading || !data) return null;
    const [legacyTitle, legacyRed] = splitAtAmpersand(data.jobTitle ?? "");

    return {
      title: data.title ?? legacyTitle,
      titleRed: data.titleRed ?? legacyRed,
      bio: data.bio ?? "",
      portraitUrl: data.portraitUrl ?? "",
    };
  }, [data, loading]);
}