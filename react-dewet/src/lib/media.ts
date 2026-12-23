/** True for URLs pointing at a video file (including Firebase Storage URLs with query strings). */
export function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov|ogg)(\?|$)/i.test(url);
}
