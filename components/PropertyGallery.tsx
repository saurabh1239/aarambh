"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

type PropertyGalleryProps = {
  images: string[];
  title: string;
};

function uniqueImages(images: string[]) {
  return Array.from(new Set(images.filter(Boolean)));
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const gallery = useMemo(() => uniqueImages(images), [images]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullScreen, setFullScreen] = useState(false);
  const activeImage = gallery[activeIndex] ?? gallery[0];
  const previewSlots = Array.from(
    { length: 4 },
    (_, index) => gallery[index + 1] ?? null
  );
  const hiddenPhotoCount = Math.max(0, gallery.length - 5);

  useEffect(() => {
    if (!fullScreen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setFullScreen(false);
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === 0 ? gallery.length - 1 : current - 1
        );
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === gallery.length - 1 ? 0 : current + 1
        );
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [fullScreen, gallery.length]);

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? gallery.length - 1 : current - 1
    );
  }

  function showNext() {
    setActiveIndex((current) =>
      current === gallery.length - 1 ? 0 : current + 1
    );
  }

  if (!activeImage) {
    return (
      <div className="flex aspect-[16/10] items-center justify-center rounded-lg border border-line bg-ivory text-sm font-semibold text-muted">
        Photos will appear here
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-line bg-white p-3 shadow-card">
      <div className="grid gap-3">
        <button
          type="button"
          onClick={() => setFullScreen(true)}
          className="group relative overflow-hidden rounded-lg bg-ivory text-left"
        >
          <Image
            src={activeImage}
            alt={title}
            width={1400}
            height={875}
            priority
            className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white shadow-lg">
            <Maximize2 size={17} aria-hidden="true" />
            View all {gallery.length} photos
          </span>
        </button>

        <div className="grid grid-cols-4 gap-3">
          {previewSlots.map((image, index) => {
            const imageIndex = index + 1;
            const showMoreOverlay = index === 3 && hiddenPhotoCount > 0;

            if (!image) {
              return (
                <div
                  key={`empty-${index}`}
                  className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-line bg-ivory text-center text-xs font-semibold text-muted"
                >
                  Photo pending
                </div>
              );
            }

            return (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => {
                  if (showMoreOverlay) {
                    setFullScreen(true);
                    return;
                  }

                  setActiveIndex(imageIndex);
                }}
                className={
                  activeIndex === imageIndex
                    ? "relative overflow-hidden rounded-lg border-2 border-emerald-700 bg-ivory"
                    : "relative overflow-hidden rounded-lg border border-line bg-ivory transition hover:border-emerald-200"
                }
              >
                <Image
                  src={image}
                  alt={`${title} photo ${imageIndex + 1}`}
                  width={320}
                  height={240}
                  className="aspect-[4/3] w-full object-cover"
                />
                {showMoreOverlay ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/72 text-sm font-semibold text-white">
                    +{hiddenPhotoCount} more
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {fullScreen ? (
        <div className="fixed inset-0 z-50 bg-[#050806] p-4 text-white sm:p-6">
          <div className="mx-auto flex h-full max-w-7xl flex-col rounded-lg border border-white/10 bg-[#09110f] p-3 shadow-[0_24px_90px_rgba(0,0,0,0.55)] sm:p-5">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm font-semibold text-white/65">
                  {activeIndex + 1} / {gallery.length}
                </p>
                <p className="mt-1 text-base font-semibold">{title}</p>
              </div>
              <button
                type="button"
                onClick={() => setFullScreen(false)}
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-ink transition hover:bg-brass-100"
                aria-label="Close gallery"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="relative mt-5 min-h-0 flex-1 overflow-hidden rounded-lg bg-black">
              <Image
                src={activeImage}
                alt={`${title} enlarged photo ${activeIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
              {gallery.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    className="focus-ring absolute left-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-white text-ink shadow-lg transition hover:bg-brass-100"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={26} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="focus-ring absolute right-3 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-white text-ink shadow-lg transition hover:bg-brass-100"
                    aria-label="Next photo"
                  >
                    <ChevronRight size={26} aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="mt-5 flex gap-3 overflow-x-auto pb-1">
              {gallery.map((image, index) => (
                <button
                  key={`fullscreen-${image}-${index}`}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={
                    activeIndex === index
                      ? "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 border-brass-100"
                      : "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-white/18 opacity-70 transition hover:opacity-100"
                  }
                >
                  <Image
                    src={image}
                    alt={`${title} thumbnail ${index + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
