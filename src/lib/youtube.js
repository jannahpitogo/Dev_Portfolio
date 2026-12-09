// Shared by the public site, the admin UI and the Pages Functions.

const YOUTUBE_HOSTS = new Set(["youtu.be", "youtube.com", "www.youtube.com", "m.youtube.com"]);

export function isYouTubeHost(hostname) {
  return YOUTUBE_HOSTS.has(hostname);
}

// Returns the 11-character video id, or null if the URL is not a YouTube video link.
export function getYouTubeVideoId(videoUrl) {
  try {
    const url = new URL(videoUrl);
    if (url.protocol !== "https:" || !isYouTubeHost(url.hostname)) {
      return null;
    }

    const pathMatch = url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)$/);
    const videoId =
      url.hostname === "youtu.be"
        ? url.pathname.slice(1)
        : url.pathname === "/watch"
          ? url.searchParams.get("v")
          : pathMatch?.[1];

    return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}
