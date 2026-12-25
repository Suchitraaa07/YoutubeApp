import { Clapperboard } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authApi, getApiError } from "../services/api";

export default function Register() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", username: "", password: "" });
  const [avatar, setAvatar] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (!avatar) {
      setError("Choose an avatar image to create your account.");
      return;
    }
    setLoading(true);
    setError("");
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    data.append("avatar", avatar);
    if (coverImage) data.append("coverImage", coverImage);
    try {
      await authApi.register(data);
      try {
        const login = await authApi.login({ username: form.username, password: form.password });
        signIn(login.data.data.user);
      } catch {
        navigate("/login", { replace: true, state: { registered: true } });
        return;
      }
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto my-6 w-full max-w-lg rounded-3xl border border-white/10 bg-zinc-900/70 p-6 shadow-2xl shadow-black/20 sm:p-9">
      <div className="mb-7 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-2xl bg-red-600"><Clapperboard size={23} /></span>
        <div><p className="text-xs font-semibold uppercase tracking-widest text-red-400">Join the community</p><h1 className="text-2xl font-bold">Create account</h1></div>
      </div>
      <p className="mb-6 text-sm text-zinc-400">Your avatar is required by the existing registration API. Cover image is optional.</p>
      <form className="grid gap-4 sm:grid-cols-2" onSubmit={submit}>
        <label className="text-sm font-medium sm:col-span-2">Full name
          <input autoComplete="name" className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none focus:border-sky-500" name="fullName" onChange={update} required value={form.fullName} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Email
          <input autoComplete="email" className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none focus:border-sky-500" name="email" onChange={update} required type="email" value={form.email} />
        </label>
        <label className="text-sm font-medium">Username
          <input autoComplete="username" className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none focus:border-sky-500" name="username" onChange={update} required value={form.username} />
        </label>
        <label className="text-sm font-medium">Password
          <input autoComplete="new-password" className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none focus:border-sky-500" name="password" onChange={update} required type="password" value={form.password} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Avatar image <span className="text-red-400">*</span>
          <input accept="image/*" className="mt-2 block w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-800 file:px-3 file:py-2 file:text-zinc-100" onChange={(event) => setAvatar(event.target.files?.[0] || null)} required type="file" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Cover image <span className="text-zinc-500">(optional)</span>
          <input accept="image/*" className="mt-2 block w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-800 file:px-3 file:py-2 file:text-zinc-100" onChange={(event) => setCoverImage(event.target.files?.[0] || null)} type="file" />
        </label>
        {error && <p role="alert" className="rounded-lg border border-red-900 bg-red-950/60 px-3 py-2 text-sm text-red-200 sm:col-span-2">{error}</p>}
        <button disabled={loading} className="rounded-xl bg-red-600 px-4 py-3 font-semibold transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2">{loading ? "Creating account…" : "Create account"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-400">Already have an account? <Link to="/login" className="font-semibold text-zinc-100 hover:text-red-300">Sign in</Link></p>
    </section>
  );
}
