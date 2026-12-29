"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { ProductImage } from "./ProductImage";

export function ProductGallery({ images, title, tone }) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-3">
      <div
        style={{ backgroundColor: tone }}
        className="relative overflow-hidden rounded-3xl"
      >
        <div aria-hidden="true" className="awning" />
        <ProductImage
          key={active}
          src={images[active]}
          alt={title}
          fetchPriority="high"
          className="animate-rise aspect-square max-h-[60vh] w-full p-6 sm:p-10"
        />
      </div>

      {images.length > 1 && (
        <ul className="flex flex-wrap gap-3">
          {images.map((src, index) => (
            <li key={src}>
              <button
                type="button"
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={cn(
                  "bg-surface block size-18 cursor-pointer rounded-2xl border-2 p-1.5 transition sm:size-20",
                  index === active
                    ? "border-brand"
                    : "hover:border-ink/30 border-transparent",
                )}
              >
                <ProductImage src={src} alt="" className="size-full" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
