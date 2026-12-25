import { RefreshCw, VideoOff } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import VideoCard, { VideoCardSkeleton } from "../components/VideoCard";
import { getApiError, videosApi } from "../services/api";

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  const loadVideos = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await videosApi.list();
      setVideos(Array.isArray(data.videos) ? data.videos : []);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadVideos(); }, [loadVideos]);

  const filteredVideos = useMemo(() => {
    const query = searchParams.get("search")?.trim().toLowerCase();
    if (!query) return videos;
    return videos.filter((video) => `${video.title || ""} ${video.description || ""}`.toLowerCase().includes(query));
  }, [videos, searchParams]);

  return (
    <section>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-400">Your next watch</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{searchParams.get("search") ? "Search results" : "Explore videos"}</h1>
        </div>
        {!loading && !error && <span className="text-sm text-zinc-500">{filteredVideos.length} {filteredVideos.length === 1 ? "video" : "videos"}</span>}
      </div>
      {loading ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => <VideoCardSkeleton key={index} />)}
        </div>
      ) : error ? (
        <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-red-900/60 bg-red-950/20 px-6 py-12 text-center">
          <p className="font-semibold">We couldn’t load the videos</p>
          <p className="mt-2 text-sm text-zinc-400">{error}</p>
          <button onClick={loadVideos} className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-900 hover:bg-white"><RefreshCw size={15} /> Try again</button>
        </div>
      ) : filteredVideos.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-zinc-900/50 px-6 py-16 text-center">
          <VideoOff size={35} className="text-zinc-500" />
          <h2 className="mt-4 text-lg font-semibold">{videos.length ? "No videos match your search" : "No videos yet"}</h2>
          <p className="mt-2 max-w-md text-sm text-zinc-400">{videos.length ? "Try another title or phrase." : "Videos published to your backend will appear here."}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {filteredVideos.map((video) => <VideoCard key={video._id} video={video} />)}
        </div>
      )}
    </section>
  );
}