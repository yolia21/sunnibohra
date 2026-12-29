"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";

interface ArchivalPhotoProps {
  src?: string;
  alt: string;
  caption?: string;
  credit?: string;
  license?: string;
  monogram?: string;
  subtitle?: string;
  aspectClass?: string;
  objectPosition?: string;
  showCaptionBar?: boolean;
  priority?: boolean;
}

export function ArchivalPhoto({
  src,
  alt,
  caption,
  credit = "Wikimedia Commons",
  license = "Public Domain / CC",
  monogram = "SB",
  subtitle,
  aspectClass = "aspect-[16/10]",
  objectPosition = "object-center",
  showCaptionBar = true,
  priority = false,
}: ArchivalPhotoProps) {
  const [failed, setFailed] = useState(false);

  const hasValidSrc = Boolean(src) && !failed;
  const isDataUrl = Boolean(src?.startsWith("data:"));

  return (
    <figure className="overflow-hidden bg-sand/70">
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        {hasValidSrc && src ? (
          isDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              onError={() => setFailed(true)}
              className={`h-full w-full object-cover ${objectPosition}`}
            />
          ) : (
            <Image
              src={src}
              alt={alt}
              fill
              unoptimized
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              onError={() => setFailed(true)}
              className={`object-cover ${objectPosition}`}
            />
          )
        ) : (
          /* Clean archival monogram/document fallback ONLY when no photo exists or fails */
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F2E9D8] via-[#EBE0CA] to-[#DFD0B4] p-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-brass/50 bg-indigo-ink font-serif text-2xl font-bold text-brass-bright shadow-sm">
              {monogram}
            </div>
            <p className="mt-3 max-w-xs font-serif text-sm font-semibold text-indigo-ink">
              {alt}
            </p>
            {subtitle && (
              <p className="mt-1 text-[11px] text-muted">{subtitle}</p>
            )}
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-indigo-ink/10" />
      </div>

      {showCaptionBar && (
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-archival-border bg-parchment/90 px-3 py-1.5 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Camera className="h-3 w-3 shrink-0 text-brass" />
            <span className="truncate">
              {hasValidSrc
                ? caption
                  ? caption
                  : `Source: ${credit}`
                : `${alt} · Biographical Archive Record`}
            </span>
          </span>
          <span className="shrink-0 rounded bg-sand px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-ink">
            {hasValidSrc ? license : "Archival Record"}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
