"use client";

import { ImageOff } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

// Staff type image URLs by hand, from any host. next/image needs a fixed list
// of hosts, so a plain <img> is used, and a broken URL is expected.
export function ProductImage({ src, alt, className, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <div className={cn("grid place-items-center", className)}>
        <ImageOff aria-hidden="true" className="size-8 opacity-40" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className={cn("object-contain", className)}
      {...props}
    />
  );
}
