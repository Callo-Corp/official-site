"use client";

import { useRef, useState } from "react";
import { LuPlay } from "react-icons/lu";

interface VideoPlayerProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
}

export default function VideoPlayer({
  src,
  poster,
  label,
  className,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl shadow-black/40 ${className ?? ""}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={label}
        className="size-full object-cover"
        onPlay={(event) =>
          document.querySelectorAll("video").forEach((video) => {
            if (video !== event.currentTarget) {
              video.pause();
            }
          })
        }
      />
      {!started && (
        <button
          type="button"
          aria-label={label}
          className="absolute inset-0 flex items-center justify-center bg-background/20 transition-colors hover:bg-background/5"
          onClick={() => {
            setStarted(true);
            videoRef.current?.play();
          }}
        >
          <span className="relative flex size-20 items-center justify-center rounded-full bg-accent text-on-accent shadow-xl shadow-accent/30 transition-transform group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-30" />
            <LuPlay className="relative ml-1 size-8 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}
