// Turns a pasted video link into something the site can embed.
// Shared by the public site, the admin UI and the Pages Functions.
import { getYouTubeVideoId } from "./youtube.js";

const hostIs = (host, ...names) => names.some((n) => host === n || host === `www.${n}`);
const VIDEO_FILE = /\.(mp4|webm|ogg|mov|m4v)$/i;

// Returns { provider, id, kind, embedUrl, thumbnail } or null when the link is not a supported video.
//   kind "iframe": show embedUrl in an iframe. kind "file": play embedUrl with a <video> tag.
export function getVideoEmbed(videoUrl) {
  let url;
  try {
    url = new URL(videoUrl);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;

  const host = url.hostname.toLowerCase();
  const path = url.pathname;
  const found = (provider, id, embedUrl, extra = {}) => ({ provider, id, kind: "iframe", embedUrl, thumbnail: null, ...extra });

  const youtubeId = getYouTubeVideoId(videoUrl);
  if (youtubeId) {
    return found("youtube", youtubeId, `https://www.youtube-nocookie.com/embed/${youtubeId}`, {
      thumbnail: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
    });
  }

  if (hostIs(host, "vimeo.com") || host === "player.vimeo.com") {
    const m = path.match(/^\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?\/?$/i);
    if (m) {
      const hash = m[2] || url.searchParams.get("h");
      return found("vimeo", m[1], `https://player.vimeo.com/video/${m[1]}${hash ? `?h=${hash}` : ""}`);
    }
  }

  if (hostIs(host, "dailymotion.com") || host === "dai.ly") {
    const id = host === "dai.ly" ? path.slice(1) : path.match(/^\/video\/([a-z0-9]+)/i)?.[1];
    if (id && /^[a-z0-9]+$/i.test(id)) return found("dailymotion", id, `https://www.dailymotion.com/embed/video/${id}`);
  }

  if (hostIs(host, "tiktok.com")) {
    const id = path.match(/^\/@[\w.-]+\/video\/(\d+)/)?.[1];
    if (id) return found("tiktok", id, `https://www.tiktok.com/embed/v2/${id}`);
  }

  if (hostIs(host, "instagram.com")) {
    const m = path.match(/^\/(reel|reels|p|tv)\/([\w-]+)/);
    if (m) return found("instagram", m[2], `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed`);
  }

  if (hostIs(host, "facebook.com", "fb.watch") || host === "m.facebook.com" || host === "web.facebook.com") {
    const isVideo =
      host === "fb.watch" ||
      /\/(videos|reel|watch)\b/.test(path) ||
      (path === "/video.php" && url.searchParams.has("v"));
    if (isVideo) {
      const id = path.match(/\/(?:videos|reel)\/(\d+)/)?.[1] || url.searchParams.get("v") || path.slice(1);
      const href = encodeURIComponent(url.href);
      return found("facebook", id, `https://www.facebook.com/plugins/video.php?href=${href}&show_text=false`);
    }
  }

  if (hostIs(host, "loom.com")) {
    const id = path.match(/^\/(?:share|embed)\/([a-f0-9]{32})/i)?.[1];
    if (id) return found("loom", id, `https://www.loom.com/embed/${id}`);
  }

  if (host === "drive.google.com") {
    const id = path.match(/^\/file\/d\/([\w-]+)/)?.[1];
    if (id) return found("drive", id, `https://drive.google.com/file/d/${id}/preview`);
  }

  if (VIDEO_FILE.test(path)) {
    return { provider: "file", id: null, kind: "file", embedUrl: url.href, thumbnail: null };
  }

  return null;
}

export const SUPPORTED_VIDEOS =
  "YouTube, Vimeo, Facebook, Instagram, TikTok, Dailymotion, Loom, Google Drive, or a direct .mp4/.webm file";
