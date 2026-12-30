"use client";

import Image from "next/image";
import { useState } from "react";
import { ASSET_BASE, MUSIC_BASE } from "@/data/assets";

type CharacterPortraitProps = {
  src: string;
  name: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  loading?: "lazy" | "eager";
  decorative?: boolean;
};

// Si raw.githubusercontent falla (límite de peticiones, corte momentáneo), se
// prueba el mismo archivo en GitHub Pages antes de mostrar "Retrato pendiente".
function portraitSources(src: string) {
  return src.startsWith(ASSET_BASE)
    ? [src, `${MUSIC_BASE}${src.slice(ASSET_BASE.length)}`]
    : [src];
}

export function CharacterPortrait({
  src,
  name,
  width,
  height,
  className,
  priority,
  loading,
  decorative = false
}: CharacterPortraitProps) {
  const [failure, setFailure] = useState({ src, count: 0 });
  const failures = failure.src === src ? failure.count : 0;
  const currentSrc = portraitSources(src)[failures];

  if (!currentSrc) {
    return (
      <div
        className={`character-portrait-fallback${className ? ` ${className}` : ""}`}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : `Retrato pendiente de ${name}`}
        aria-hidden={decorative ? true : undefined}
      >
        <span className="character-portrait-fallback__ornament" aria-hidden="true">
          ✦
        </span>
        <span className="character-portrait-fallback__eyebrow">Crónicas de Caelyndor</span>
        <span className="character-portrait-fallback__name">{name}</span>
        <span className="character-portrait-fallback__note">Retrato pendiente</span>
      </div>
    );
  }

  return (
    <Image
      className={className}
      key={currentSrc}
      src={currentSrc}
      alt={decorative ? "" : `Retrato de ${name}`}
      width={width}
      height={height}
      priority={priority}
      loading={loading}
      unoptimized
      onError={() => setFailure({ src, count: failures + 1 })}
    />
  );
}
