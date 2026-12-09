import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useEffect, useState } from "react";

// Instagram-profile style grid of a project's photos. Clicking a tile enlarges it.
export default function PhotoGallery({ project, onClose }) {
  const [selected, setSelected] = useState(null); // index into photos
  const photos = [project.hero?.image, ...(project.images || [])].filter(Boolean);
  const isEnlarged = selected !== null;

  // Wraps around at both ends.
  const step = (offset) =>
    setSelected((index) => (index + offset + photos.length) % photos.length);

  useEffect(() => {
    if (!isEnlarged) return;

    const handleKey = (event) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  // Escape or a backdrop click steps back to the grid first, then closes.
  const handleClose = () => (isEnlarged ? setSelected(null) : onClose());

  return (
    <Dialog open onClose={handleClose} className="photo-gallery">
      <div className="photo-gallery__backdrop" aria-hidden="true" />

      <div className="photo-gallery__container">
        <DialogPanel className="photo-gallery__panel">
          <header className="photo-gallery__header">
            <DialogTitle className="photo-gallery__title">{project.title}</DialogTitle>
            <button
              type="button"
              className="photo-gallery__control"
              onClick={handleClose}
              aria-label={isEnlarged ? "Back to all photos" : "Close gallery"}
            >
              {isEnlarged ? "←" : "✕"}
            </button>
          </header>

          {isEnlarged ? (
            <div className="photo-gallery__viewer">
              <button
                type="button"
                className="photo-gallery__arrow photo-gallery__arrow--prev"
                onClick={() => step(-1)}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <img
                src={photos[selected]}
                alt={`${project.title} photo ${selected + 1} of ${photos.length}`}
                className="photo-gallery__full"
              />
              <button
                type="button"
                className="photo-gallery__arrow photo-gallery__arrow--next"
                onClick={() => step(1)}
                aria-label="Next photo"
              >
                ›
              </button>
            </div>
          ) : (
            <div className="photo-gallery__grid">
              {photos.map((photo, index) => (
                <button
                  type="button"
                  key={`${photo}-${index}`}
                  className="photo-gallery__tile"
                  onClick={() => setSelected(index)}
                  aria-label={`Enlarge photo ${index + 1}`}
                >
                  <img src={photo} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
        </DialogPanel>
      </div>
    </Dialog>
  );
}
