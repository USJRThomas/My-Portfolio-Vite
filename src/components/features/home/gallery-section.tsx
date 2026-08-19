import { useState } from "react";
import galleryPhoto1 from "@/assets/gallery/gallery-1.jpg";
import galleryPhoto2 from "@/assets/gallery/gallery-2.jpg";

const photos = [
  {
    src: galleryPhoto1,
    alt: "Thomas with friends on a bridge road trip",
  },
  {
    src: galleryPhoto2,
    alt: "Thomas with friends on a bridge road trip",
  },
];

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const hasMultiple = photos.length > 1;

  const goPrev = () =>
    setActiveIndex((i) => (i === 0 ? photos.length - 1 : i - 1));
  const goNext = () =>
    setActiveIndex((i) => (i === photos.length - 1 ? 0 : i + 1));

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
          Gallery
        </h2>
        <p className="mt-2 text-[var(--color-text-secondary)]">
          A glimpse of my journey — trips, friends, and everyday moments.
        </p>

        {/* Slideshow */}
        <div className="group relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] md:aspect-[16/9]">
          <img
            src={photos[activeIndex].src}
            alt={photos[activeIndex].alt}
            className="h-full w-full object-cover"
          />

          {/* Bottom gradient for legibility */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />

          {hasMultiple && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={goPrev}
                className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-xl font-bold text-white transition hover:bg-black/80"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={goNext}
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-xl font-bold text-white transition hover:bg-black/80"
              >
                ›
              </button>
            </>
          )}

          {/* View full size */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute bottom-3 right-3 rounded bg-black/50 px-2.5 py-1 text-xs text-white transition hover:bg-black/80"
          >
            View
          </button>

          {/* Counter */}
          <div className="absolute bottom-3 left-3 rounded bg-black/50 px-2 py-1 text-xs text-white">
            {activeIndex + 1} / {photos.length}
          </div>
        </div>

        {/* Dot indicators */}
        {hasMultiple && (
          <div className="mt-4 flex justify-center gap-1.5">
            {photos.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`Go to photo ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex ? "w-6 bg-white" : "w-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative flex h-full w-full items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-4 top-4 z-10 text-2xl text-white transition hover:text-gray-300"
            >
              ×
            </button>

            <img
              src={photos[activeIndex].src}
              alt={photos[activeIndex].alt}
              className="max-h-[80vh] w-full max-w-5xl object-contain"
            />

            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-400">
              {activeIndex + 1} / {photos.length}
            </p>

            {hasMultiple && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={goPrev}
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-600 bg-white/10 text-2xl font-bold text-white transition hover:border-blue-500 hover:text-blue-400"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={goNext}
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-600 bg-white/10 text-2xl font-bold text-white transition hover:border-blue-500 hover:text-blue-400"
                >
                  ›
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}