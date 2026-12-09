"use client";
import { useState } from "react";

// Shows a pink placeholder if the image is missing or fails to load.
export default function SafeImg({
  src,
  alt,
  className = "",
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  if (!src || failedSrc === src)
    return (
      <div
        className={`bg-brand-100 ${className}`}
        role="img"
        aria-label={alt}
      />
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
