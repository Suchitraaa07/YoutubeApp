import { Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

export function formatDuration(value) {
  const seconds = Number(value);
  if (!Number.isFinite(seconds) || seconds < 0) return "";
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const remaining = total % 60;
  return hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`
    : `${minutes}:${String(remaining).padStart(2, "0")}`;
}

export function formatViews(value) {
  const count = Number(value);
  if (!Number.isFinite(count)) return "0 views";
  return `${new Intl.NumberFormat(undefined, { notation: count >= 1000 ? "compact" : "standard", maximumFractionDigits: 1 }).format(count)} views`;
}

export default function VideoCard({ video }) {
  const uploaded = video.createdAt
    ? new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(video.createdAt))
    : "";
  const duration = formatDuration(video.duration);

  return (
    <article className="group min-w-0">
      <Link to={`/watch/${video._id}`} className="relative block aspect-video overflow-hidden rounded-2xl bg-zinc-800">
        {video.thumbnail && (
          <img className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]" src={video.thumbnail} alt="" loading="lazy" />
        )}
        {duration && <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium">{duration}</span>}
      </Link>
      <div className="mt-3 flex gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-red-500 to-orange-400 font-bold text-white">
          {(video.title || "V").trim().charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <Link to={`/watch/${video._id}`} className="line-clamp-2 font-semibold leading-5 text-zinc-100 hover:text-white">{video.title}</Link>
          <p className="mt-1 truncate text-sm text-zinc-400">{formatViews(video.views)}{uploaded ? ` · ${uploaded}` : ""}</p>
        </div>
      </div>
    </article>
  );
}

export function VideoCardSkeleton() {
  return (
    <div>
      <div className="video-skeleton aspect-video rounded-2xl" />
      <div className="mt-3 flex gap-3">
        <div className="video-skeleton size-10 rounded-full" />
        <div className="flex-1 space-y-2 pt-1"><div className="video-skeleton h-4 w-4/5 rounded" /><div className="video-skeleton h-3 w-2/5 rounded" /></div>
      </div>
    </div>
  );
}