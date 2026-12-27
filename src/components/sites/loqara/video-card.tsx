import Image from "next/image";
import { MoreVertical, Play } from "lucide-react";
import { formatAge, formatViews, type Video } from "./data";

/** One video tile: shared thumbnail image, duration/live badge, and meta row. */
const THUMBNAIL_SRC = "/sites/loqara/thumbnail.jpg";

export function VideoCard({ video }: { video: Video }) {
  const [h1, h2] = video.hues;
  return (
    <article className="group flex flex-col gap-3">
      <a
        href="#"
        className="relative block aspect-video overflow-hidden rounded-2xl bg-lq-surface ring-1 ring-lq-line"
      >
        {/* Source is 640x480 letterboxed; object-cover at 16:9 crops the black bars. */}
        <Image
          src={THUMBNAIL_SRC}
          alt=""
          fill
          sizes="(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 grid place-items-center opacity-0 transition-opacity group-hover:opacity-100">
          <span className="grid size-12 place-items-center rounded-full bg-black/45 backdrop-blur">
            <Play className="size-5 translate-x-0.5 fill-white text-white" />
          </span>
        </span>
        <span
          className={`absolute bottom-2 right-2 rounded-md px-1.5 py-0.5 text-xs font-semibold ${video.live ? "bg-lq-warm text-lq-bg" : "bg-black/70 text-white"}`}
        >
          {video.live ? "● LIVE" : video.duration}
        </span>
      </a>
      <div className="flex gap-3">
        <span
          className="mt-0.5 size-9 shrink-0 rounded-full"
          style={{ background: `linear-gradient(135deg, oklch(0.75 0.13 ${h1}), oklch(0.5 0.12 ${h2}))` }}
        />
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15px] font-medium leading-snug text-lq-ink">
            <a href="#">{video.title}</a>
          </h3>
          <p className="mt-1 text-sm text-lq-muted">{video.channel}</p>
          <p className="text-sm text-lq-muted">
            {video.live ? `${formatViews(video.views)} watching` : `${formatViews(video.views)} views · ${formatAge(video.postedDaysAgo)}`}
          </p>
        </div>
        <button type="button" aria-label="More actions" className="lq-icon-btn size-8 opacity-0 group-hover:opacity-100 focus-visible:opacity-100">
          <MoreVertical className="size-4" />
        </button>
      </div>
    </article>
  );
}
