import { useState } from "react";
import { getVideoEmbed } from "../lib/video.js";

const IFRAME_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";

// Direct video files play with the browser's own player. Other providers load in an iframe
// when the card nears the screen. YouTube shows a thumbnail until clicked: each of its
// iframes pulls ~1 MB of player JS, so embedding 8 of them up front made the page very heavy.
function VideoPlayer({ video, title }) {
  const [active, setActive] = useState(false);

  if (video.kind === "file") {
    return <video src={video.embedUrl} title={title} controls preload="metadata" playsInline />;
  }

  if (video.provider !== "youtube") {
    return <iframe src={video.embedUrl} title={title} allow={IFRAME_ALLOW} allowFullScreen loading="lazy" />;
  }

  if (active) {
    return <iframe src={`${video.embedUrl}?autoplay=1`} title={title} allow={IFRAME_ALLOW} allowFullScreen />;
  }

  return (
    <button
      type="button"
      className="video-facade"
      onClick={() => setActive(true)}
      aria-label={`Play video: ${title}`}
    >
      <img src={video.thumbnail} alt="" loading="lazy" decoding="async" />
      <span className="video-facade__play" aria-hidden="true">▶</span>
    </button>
  );
}

function CreativeVideoCollection({ videos: videoList, title, mediaClass }) {
  const videos = videoList
    .map((video) => ({ ...video, embed: getVideoEmbed(video.url) }))
    .filter((video) => video.embed);

  if (!videos.length) {
    return null;
  }

  const headingId = `creative-${title.toLowerCase().replaceAll(" ", "-")}-title`;

  return (
    <section className="creative-shorts" aria-labelledby={headingId}>
      <p className="creative-portfolio__eyebrow">VIDEO COLLECTION</p>
      <h3 className="creative-shorts__title" id={headingId}>
        {title}
      </h3>

      <div className="creative-grid creative-shorts__grid">
        {videos.map((video, index) => (
          <article className="creative-card" key={video.slug || `${video.url}-${index}`}>
            <div className="creative-card__index">{String(index + 1).padStart(2, "0")}</div>
            <div className={mediaClass}>
              <VideoPlayer video={video.embed} title={video.title} />
            </div>
            <div className="creative-card__footer">
              <h4 className="creative-card__title">{video.title}</h4>
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="creative-card__button"
              >
                Watch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CreativeShorts({ videos }) {
  return (
    <CreativeVideoCollection
      videos={videos}
      title="Shorts"
      mediaClass="creative-short__media"
    />
  );
}

export function CreativeLongForm({ videos }) {
  return (
    <CreativeVideoCollection
      videos={videos}
      title="Long Form"
      mediaClass="creative-long-form__media"
    />
  );
}

export default function YouTubeEmbed({ videoId }) {
  return (
    <div style={{ aspectRatio: '16/9', width: '100%' }}>
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        style={{ border: 'none' }}
      />
    </div>
  );
}