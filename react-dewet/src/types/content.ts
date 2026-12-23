// Content shapes shared by the public site (src/data) and the admin editors (Firestore).

export type NavLink = {
  label: string;
  href: string;
};

/** One image slide in the landing hero sliders. */
export type Slide = {
  title: string;
  /** Short phrase shown beneath the title in red brush-script lettering (optional). */
  accent?: string;
  image: string;
  alt: string;
};

/** A Vimeo video in the "personal favourites" hero carousel. */
export type FeaturedVideo = {
  title: string;
  /** Last word(s) of the title to show in red, e.g. "S2" in "Food Trail SA S2" (optional). */
  accent?: string;
  /** Small label above the title; defaults to "Our Work". Empty hides it. */
  eyebrow?: string;
  /** Meta line shown in the details modal, e.g. "Dewet Uys • Romance • 01:07". */
  sideTitle: string;
  videoId: string;
  description: string;
};

/** A Vimeo video in the project gallery grid. */
export type GalleryVideo = {
  title: string;
  videoId: string;
};

/** A client logo in the infinite logo slider. */
export type Client = {
  title: string;
  image: string;
  url: string;
  bgColor: string;
  /** Logo width/height in pixels. */
  size: number;
};

export type Testimonial = {
  text: string;
  author: string;
  role: string;
};

/** Profile ("Our Services") section as rendered on the site. */
export type ProfileContent = {
  title: string;
  titleRed: string;
  bio: string;
  portraitUrl: string;
};

/** Profile section as stored in Firestore (profile/config). */
export type ProfileDoc = {
  /** White first line of the title, e.g. "Cinematographer &". */
  title: string;
  /** Red second line of the title, e.g. "Camera Operator". */
  titleRed: string;
  /** Full biography, shown in the "Learn More" popup. */
  bio: string;
  portraitUrl: string;
  /** Older one-line title; split at "&" when title/titleRed haven't been saved yet. */
  jobTitle?: string;
};