import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";

// Instagram-profile style grid of a project's photos. Clicking a tile enlarges it.
export default function PhotoGallery({ project, onClose }) {
  const [selected, setSelected] = useState(null);
  const photos = [project.hero?.image, ...(project.images || [])].filter(Boolean);

  // Escape or a backdrop click steps back to the grid first, then closes.
  const handleClose = () => (selected ? setSelected(null) : onClose());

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
              aria-label={selected ? "Back to all photos" : "Close gallery"}
            >
              {selected ? "←" : "✕"}
            </button>
          </header>

          {selected ? (
            <img src={selected} alt={project.title} className="photo-gallery__full" />
          ) : (
            <div className="photo-gallery__grid">
              {photos.map((photo, index) => (
                <button
                  type="button"
                  key={`${photo}-${index}`}
                  className="photo-gallery__tile"
                  onClick={() => setSelected(photo)}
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
