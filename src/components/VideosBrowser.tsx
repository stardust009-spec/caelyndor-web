"use client";

/* eslint-disable @next/next/no-img-element -- miniaturas ya optimizadas por YouTube */
import { useRef, useState } from "react";
import { useMusicPlayer } from "@/components/MusicPlayerContext";
import { videoCategories, type VideoCategory, type VideoItem } from "@/data/videos";
import { formatDuration } from "@/lib/videos";

const dateFormat = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Santiago"
});

const labelOf = (category: VideoCategory) =>
  videoCategories.find((item) => item.value === category)?.label;

export function VideosBrowser({ videos }: { videos: VideoItem[] }) {
  const { isPlaying, togglePlay } = useMusicPlayer();
  const [category, setCategory] = useState<VideoCategory | null>(null);
  const [selected, setSelected] = useState(videos[0]);
  // El iframe se carga recién al dar play: antes de eso YouTube sólo sirve la miniatura.
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const visible = category ? videos.filter((video) => video.category === category) : videos;

  function play(video: VideoItem) {
    if (isPlaying) togglePlay();
    setSelected(video);
    setPlaying(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    playerRef.current?.focus({ preventScroll: true });
    playerRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="videos">
      <div
        ref={playerRef}
        className="videos-player"
        tabIndex={-1}
        role="region"
        aria-label="Reproductor de video"
      >
        <div
          className={`videos-player__frame${selected.category === "shorts" ? " videos-player__frame--short" : ""}`}
        >
          {playing ? (
            <iframe
              key={selected.id}
              src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&rel=0&playsinline=1&hl=es`}
              title={selected.title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button type="button" onClick={() => play(selected)} aria-label={`Reproducir ${selected.title}`}>
              <img
                src={`https://i.ytimg.com/vi/${selected.id}/maxresdefault.jpg`}
                alt=""
                onError={(event) => {
                  const fallback = `https://i.ytimg.com/vi/${selected.id}/hqdefault.jpg`;
                  if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback;
                }}
              />
              <span className="videos-play" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="videos-player__info">
          <h3>{selected.title}</h3>
          <p>
            {labelOf(selected.category)} ·{" "}
            <time dateTime={selected.published}>{dateFormat.format(new Date(selected.published))}</time>
          </p>
        </div>
      </div>

      <div className="download-filter-row" role="group" aria-label="Filtrar videos por categoría">
        {[{ value: null, label: "Todos" }, ...videoCategories].map((filter) => (
          <button
            key={filter.label}
            type="button"
            className={`download-filter${category === filter.value ? " download-filter--active" : ""}`}
            aria-pressed={category === filter.value}
            onClick={() => setCategory(filter.value)}
          >
            {filter.label}
          </button>
        ))}
        <p className="download-filters__count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "video" : "videos"}
        </p>
      </div>

      <ul className="videos-grid">
        {visible.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              className="videos-card"
              aria-current={video.id === selected.id ? "true" : undefined}
              onClick={() => play(video)}
            >
              <span className="videos-card__thumb">
                <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
                {video.seconds ? (
                  <span className="videos-card__time">{formatDuration(video.seconds)}</span>
                ) : null}
              </span>
              <span className="videos-card__title">{video.title}</span>
              <span className="videos-card__meta">{labelOf(video.category)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
