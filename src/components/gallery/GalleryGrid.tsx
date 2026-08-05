"use client";

import React from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { GalleryImage } from "@/types/gallery";

export interface GalleryGridProps {
  images: GalleryImage[];
}

/**
 * GalleryGrid renders a responsive photo grid with a click-to-expand lightbox.
 */
export default function GalleryGrid({ images }: GalleryGridProps) {
  const [activeImage, setActiveImage] = React.useState<GalleryImage | null>(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveImage(image)}
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-wecare-600/10 bg-slate-100 text-left shadow-sm transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            {image.category ? (
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-caption font-semibold uppercase tracking-wide text-brand-primary shadow-sm">
                {image.category}
              </span>
            ) : null}
            <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-brand-primary opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
              <Expand className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-small font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {image.caption}
            </p>
          </button>
        ))}
      </div>

      <Dialog
        open={activeImage !== null}
        onOpenChange={(open) => {
          if (!open) setActiveImage(null);
        }}
      >
        <DialogContent className="max-w-3xl sm:max-w-3xl p-0 overflow-hidden bg-transparent ring-0">
          {activeImage ? (
            <div className="relative w-full overflow-hidden rounded-xl bg-black">
              <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  className="object-contain"
                  sizes="(min-width: 640px) 768px, 100vw"
                />
              </div>
              <div className="bg-black/80 p-4">
                <DialogTitle className="text-white">{activeImage.caption}</DialogTitle>
                {activeImage.category ? (
                  <DialogDescription className="text-slate-300">
                    {activeImage.category}
                  </DialogDescription>
                ) : null}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
