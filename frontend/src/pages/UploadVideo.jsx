import { ArrowLeft, CheckCircle2, Clapperboard, Upload } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getApiError, videosApi } from "../services/api";

export default function UploadVideo() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("description", description.trim());
    formData.append("video", video);
    formData.append("thumbnail", thumbnail);
    try {
      const { data } = await videosApi.publish(formData);
      navigate(`/watch/${data.video._id}`, { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-3xl">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft size={17} /> Back to videos</Link>
      <div className="mb-7 flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-red-600"><Clapperboard size={24} /></span>
        <div><p className="text-xs font-semibold uppercase tracking-widest text-red-400">Creator studio</p><h1 className="text-2xl font-bold sm:text-3xl">Upload a video</h1></div>
      </div>
      <form onSubmit={submit} className="space-y-6 rounded-3xl border border-white/10 bg-zinc-900/70 p-5 shadow-2xl shadow-black/20 sm:p-8">
        <label className="block text-sm font-medium">Video title
          <input maxLength={120} required value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Give your video a title" className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition placeholder:text-zinc-600 focus:border-sky-500" />
        </label>
        <label className="block text-sm font-medium">Description
          <textarea required rows={5} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Tell viewers what your video is about" className="mt-2 w-full resize-y rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition placeholder:text-zinc-600 focus:border-sky-500" />
        </label>
        <label className="block text-sm font-medium">Video file
          <span className="mt-2 flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-zinc-700 bg-zinc-950/70 px-4 py-7 text-center hover:border-zinc-500">
            {video ? <CheckCircle2 className="text-emerald-400" size={25} /> : <Upload className="text-zinc-400" size={25} />}
            <span className="font-medium">{video?.name || "Choose a video to upload"}</span>
            <span className="text-xs text-zinc-500">MP4, MOV, or other supported video format</span>
            <input className="sr-only" type="file" accept="video/*" required onChange={(event) => setVideo(event.target.files?.[0] || null)} />
          </span>
        </label>
        <label className="block text-sm font-medium">Thumbnail image
          <span className="mt-2 flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-dashed border-zinc-700 bg-zinc-950/70 px-4 py-7 text-center hover:border-zinc-500">
            {thumbnail ? <CheckCircle2 className="text-emerald-400" size={25} /> : <Clapperboard className="text-zinc-400" size={25} />}
            <span className="font-medium">{thumbnail?.name || "Choose a thumbnail image"}</span>
            <span className="text-xs text-zinc-500">JPG, PNG, or WebP</span>
            <input className="sr-only" type="file" accept="image/*" required onChange={(event) => setThumbnail(event.target.files?.[0] || null)} />
          </span>
        </label>
        {error && <p role="alert" className="rounded-xl border border-red-900 bg-red-950/60 px-4 py-3 text-sm text-red-200">{error}</p>}
        <div className="flex justify-end border-t border-white/10 pt-5">
          <button disabled={loading} className="rounded-xl bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-500 disabled:cursor-wait disabled:opacity-60">{loading ? "Uploading…" : "Publish video"}</button>
        </div>
      </form>
    </section>
  );
}
