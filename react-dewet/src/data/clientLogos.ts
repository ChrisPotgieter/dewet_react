// Local copies of the client logos. Third-party hotlinks break (404s, blocked
// thumbnail sizes, referrer checks), so known clients fall back to these files.

const LOCAL_CLIENT_LOGOS: Record<string, string> = {
  ViaTV: "/clients/viatv.svg",
  KykNet: "/clients/kyknet.jpg",
  Showmax: "/clients/showmax.png",
  "Lizette Strydom Films": "/clients/lizette-strydom.png",
  "Saliwe Productions": "/clients/saliwe.png",
  "Showtime Management": "/clients/showtime.webp",
  "South African Tourism": "/clients/south-african-tourism.svg",
  POP24: "/clients/media24.webp",
  Projucer: "/clients/projucer.png",
  "Food Trail South Africa": "/clients/food-trail.png",
  Forum: "/clients/forum-group.png",
  RSI: "/clients/rsi.png",
  NamSnails: "/clients/namsnails.jpg",
};

const ADMIN_HOSTED_RE = /^(?:\/|https?:\/\/(?:firebasestorage\.googleapis\.com|storage\.googleapis\.com))/i;

export function localClientLogo(title: string): string | undefined {
  return LOCAL_CLIENT_LOGOS[title];
}

/** Prefer an admin-uploaded / site-hosted image; otherwise use the local logo copy. */
export function resolveClientLogo(title: string, image: string | undefined): string {
  const trimmed = image?.trim() ?? "";
  if (trimmed && ADMIN_HOSTED_RE.test(trimmed)) return trimmed;
  return localClientLogo(title) || trimmed;
}
