'use client';

import { useEffect, useState } from 'react';

export default function ProjectGallery({
  images,
  title,
}: {
  images: [string, string, string];
  title: string;
}) {
  const [unavailable, setUnavailable] = useState<number[]>([]);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  useEffect(() => {
    if (previewIndex === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewIndex(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [previewIndex]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => {
          const isUnavailable = !image || unavailable.includes(index);

          return (
            <figure
              className="overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[color:var(--muted-surface)]"
              key={index}>
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden">
                {isUnavailable ? (
                  <div className="px-4 text-center text-sm text-[color:var(--muted)]">
                    Image {index + 2} unavailable
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-label={`Preview project image ${index + 2}`}
                    onClick={() => setPreviewIndex(index)}
                    className="group relative h-full w-full cursor-zoom-in overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={`${title} — image ${index + 2}`}
                      loading="lazy"
                      onError={() => setUnavailable((current) => [...current, index])}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-black/55 px-3 py-2 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100">
                      Click to preview
                    </span>
                  </button>
                )}
              </div>
              <figcaption className="border-t border-[color:var(--line)] px-4 py-2.5 text-sm text-[color:var(--muted)]">
                Image {index + 2}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {previewIndex !== null && !unavailable.includes(previewIndex) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview of project image ${previewIndex + 2}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setPreviewIndex(null)}>
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setPreviewIndex(null)}
            className="absolute top-4 right-4 rounded-full bg-white/15 px-4 py-2 text-2xl text-white hover:bg-white/25">
            ×
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[previewIndex]}
            alt={`${title} — image ${previewIndex + 2} preview`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain"
          />
        </div>
      )}
    </>
  );
}
