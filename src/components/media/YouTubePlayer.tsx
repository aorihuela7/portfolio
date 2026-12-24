"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";
import type { YouTubeVideo } from "@/data/types";

/**
 * Click-to-load YouTube embed: only the local poster loads with the page, and
 * nothing is requested from YouTube until the visitor presses play.
 */
export function YouTubePlayer({ video }: { video: YouTubeVideo }) {
  const [active, setActive] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black">
      {active ? (
        <iframe
          // The play button unmounts on click, so hand keyboard focus to the player.
          ref={(el) => el?.focus()}
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
          title={video.label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={`Play video: ${video.label}`}
          className="group/play absolute inset-0 size-full cursor-pointer"
        >
          <Image
            src={video.poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 1000px, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-black/15 transition group-hover/play:bg-black/30"
          />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur transition group-hover/play:scale-105 sm:size-20"
          >
            <Play className="ml-1 size-6 fill-current sm:size-7" />
          </span>
        </button>
      )}
    </div>
  );
}
