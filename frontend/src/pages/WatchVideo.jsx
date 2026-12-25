import { ArrowLeft, Eye, Heart, RefreshCw, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatViews } from "../components/VideoCard";
import { useAuth } from "../context/AuthContext";
import { commentsApi, getApiError, likesApi, subscriptionsApi, videosApi } from "../services/api";

export default function WatchVideo() {
  const { videoId } = useParams();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [comments, setComments] = useState([]);
  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [comment, setComment] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    videosApi.get(videoId)
      .then(({ data }) => { if (active) setVideo(data.video); })
      .catch((requestError) => { if (active) setError(getApiError(requestError)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [videoId]);

  const loadEngagement = useCallback(async () => {
    try {
      const [commentResult, likeResult, likedResult] = await Promise.all([
        commentsApi.list(videoId),
        likesApi.count(videoId),
        user ? likesApi.likedVideos() : Promise.resolve(null),
      ]);
      setComments(commentResult.data.data || []);
      setLikeCount(likeResult.data.data || 0);
      setLiked(Boolean(user && likedResult?.data.data?.some((item) => item.video?._id === videoId)));
    } catch (requestError) {
      setActionError(getApiError(requestError));
    }
  }, [user, videoId]);

  useEffect(() => { loadEngagement(); }, [loadEngagement]);

  useEffect(() => {
    if (!user || !video?.owner) return;
    subscriptionsApi.list(video.owner).then(({ data }) => {
      setSubscribed((data.data || []).some((subscriber) => subscriber._id === user._id));
    }).catch((requestError) => setActionError(getApiError(requestError)));
  }, [user, video?.owner]);

  async function toggleLike() {
    if (!user) {
      setActionError("Sign in to like this video.");
      return;
    }
    setActionLoading(true);
    setActionError("");
    try {
      if (liked) {
        await likesApi.unlike(videoId);
        setLiked(false);
        setLikeCount((count) => Math.max(0, count - 1));
      } else {
        await likesApi.like(videoId);
        setLiked(true);
        setLikeCount((count) => count + 1);
      }
    } catch (requestError) {
      setActionError(getApiError(requestError));
    } finally {
      setActionLoading(false);
    }
  }

  async function subscribe() {
    if (!user) {
      setActionError("Sign in to subscribe to this channel.");
      return;
    }
    setActionLoading(true);
    setActionError("");
    try {
      await subscriptionsApi.subscribe(video.owner);
      setSubscribed(true);
    } catch (requestError) {
      setActionError(getApiError(requestError));
    } finally {
      setActionLoading(false);
    }
  }

  async function submitComment(event) {
    event.preventDefault();
    if (!user) {
      setActionError("Sign in to comment.");
      return;
    }
    const text = comment.trim();
    if (!text) return;
    setActionLoading(true);
    setActionError("");
    try {
      await commentsApi.add(videoId, text);
      setComment("");
      await loadEngagement();
    } catch (requestError) {
      setActionError(getApiError(requestError));
    } finally {
      setActionLoading(false);
    }
  }

  async function removeComment(commentId) {
    setActionLoading(true);
    setActionError("");
    try {
      await commentsApi.remove(commentId);
      setComments((items) => items.filter((item) => item._id !== commentId));
    } catch (requestError) {
      setActionError(getApiError(requestError));
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-5xl animate-pulse"><div className="aspect-video rounded-2xl bg-zinc-800" /><div className="mt-6 h-6 w-2/3 rounded bg-zinc-800" /><div className="mt-3 h-4 w-1/3 rounded bg-zinc-800" /></div>;
  }
  if (error || !video) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center py-16 text-center">
        <h1 className="text-xl font-bold">{error ? "Video unavailable" : "Video not found"}</h1>
        <p className="mt-2 text-sm text-zinc-400">{error || "This video may have been removed."}</p>
        {error && <button onClick={() => window.location.reload()} className="mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-900"><RefreshCw size={15} /> Try again</button>}
        <Link to="/" className="mt-5 inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"><ArrowLeft size={16} /> Back to videos</Link>
      </div>
    );
  }

  const date = video.createdAt
    ? new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(new Date(video.createdAt))
    : null;

  return (
    <article className="mx-auto max-w-5xl">
      <Link to="/" className="mb-4 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft size={16} /> Back to videos</Link>
      <div className="overflow-hidden rounded-2xl bg-black">
        <video className="aspect-video w-full" controls playsInline poster={video.thumbnail} src={video.videoFile}>
          Your browser does not support video playback.
        </video>
      </div>
      <h1 className="mt-5 text-xl font-bold leading-snug sm:text-2xl">{video.title}</h1>
      {video.owner && video.owner !== user?._id && <button disabled={actionLoading || subscribed} onClick={subscribe} className="mt-3 rounded-full bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-900 disabled:opacity-60">{subscribed ? "Subscribed" : "Subscribe"}</button>}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
        <span className="inline-flex items-center gap-2"><Eye size={16} />{formatViews(video.views)}</span>
        <button disabled={actionLoading} onClick={toggleLike} className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 transition ${liked ? "border-red-500/50 bg-red-500/10 text-red-300" : "border-zinc-700 hover:bg-zinc-800"}`}><Heart size={16} fill={liked ? "currentColor" : "none"} />{likeCount}</button>
        {date && <span>{date}</span>}
      </div>
      {video.description && (
        <div className="mt-5 whitespace-pre-wrap rounded-2xl bg-zinc-900 p-4 text-sm leading-6 text-zinc-300 sm:p-5">{video.description}</div>
      )}
      <section className="mt-8">
        <h2 className="text-lg font-bold">Comments <span className="text-sm font-normal text-zinc-500">({comments.length})</span></h2>
        {actionError && <p role="alert" className="mt-3 rounded-lg border border-red-900 bg-red-950/50 px-3 py-2 text-sm text-red-200">{actionError}</p>}
        <form onSubmit={submitComment} className="mt-4 flex gap-3">
          <input value={comment} onChange={(event) => setComment(event.target.value)} maxLength={1000} placeholder={user ? "Add a comment" : "Sign in to comment"} className="min-w-0 flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm outline-none focus:border-sky-500" />
          <button disabled={actionLoading || !comment.trim()} className="rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold disabled:opacity-50">Post</button>
        </form>
        <div className="mt-5 space-y-3">
          {comments.map((item) => (
            <article key={item._id} className="rounded-xl border border-white/5 bg-zinc-900/70 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><p className="text-sm font-semibold">{item.user?.fullName || item.user?.username || "User"}</p><p className="mt-2 whitespace-pre-wrap text-sm text-zinc-300">{item.comment}</p></div>
                {user?._id === item.user?._id && <button aria-label="Delete comment" disabled={actionLoading} onClick={() => removeComment(item._id)} className="text-zinc-500 hover:text-red-300"><Trash2 size={16} /></button>}
              </div>
            </article>
          ))}
          {!comments.length && <p className="py-5 text-sm text-zinc-500">No comments yet.</p>}
        </div>
      </section>
    </article>
  );
}
