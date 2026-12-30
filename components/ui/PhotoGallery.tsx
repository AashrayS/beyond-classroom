"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "./Reveal";

type Photo = { src: string; alt: string; w: number; h: number };

const control = "grid size-12 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-sun";

/**
 * Photo grid with a larger view. One native <dialog> for all photos: it gives us Esc,
 * a focus trap and an inert page. Arrow keys and the buttons move between photos.
 */
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];

  // Lock page scroll while the larger view is open.
  const isOpen = index !== null;
  useEffect(() => {
    if (!isOpen) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));
  // Runs however the dialog closes (button, Esc or a click outside): focus goes to the photo you ended on.
  const onClose = () => {
    if (index !== null) thumbs.current[index]?.focus();
    setIndex(null);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") move(1);
    else if (e.key === "ArrowLeft") move(-1);
    else return;
    e.preventDefault();
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {photos.map((p, i) => (
          <Reveal key={p.src} delay={0.05 * (i % 4)}>
            <button
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              aria-haspopup="dialog"
              aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`}
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-white"
            >
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 18rem, 45vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-teal/50 via-teal/5 to-transparent mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0" />
            </button>
          </Reveal>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo gallery"
        onClose={onClose}
        onKeyDown={onKeyDown}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-ink/75"
      >
        {photo && index !== null && (
          <div
            className="flex min-h-full flex-col items-center justify-center gap-5 p-4 sm:p-8"
            onMouseDown={(e) => e.target === e.currentTarget && dialog.current?.close()}
          >
            <div
              key={photo.src}
              className="relative bg-ink"
              style={{ aspectRatio: `${photo.w} / ${photo.h}`, width: `min(100%, 60rem, calc((100dvh - 10rem) * ${photo.w / photo.h}))` }}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 60rem, 92vw" className="object-cover" />
            </div>
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={control}>
                <ChevronLeft aria-hidden className="size-6" />
              </button>
              <p aria-live="polite" className="min-w-16 text-center font-semibold text-white">
                <span aria-hidden>
                  {index + 1} / {photos.length}
                </span>
                <span className="sr-only">
                  Photo {index + 1} of {photos.length}: {photo.alt}
                </span>
              </p>
              <button type="button" autoFocus onClick={() => move(1)} aria-label="Next photo" className={control}>
                <ChevronRight aria-hidden className="size-6" />
              </button>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close photos" className={`${control} ml-4`}>
                <X aria-hidden className="size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
