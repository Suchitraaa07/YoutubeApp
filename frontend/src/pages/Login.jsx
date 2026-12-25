import { Clapperboard, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiError, authApi } from "../services/api";

export default function Login() {
  const { user, signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await authApi.login({ username: username.trim(), password });
      signIn(data.data.user);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto my-6 w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900/70 p-6 shadow-2xl shadow-black/20 sm:p-9">
      <div className="mb-7 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-2xl bg-red-600"><Clapperboard size={23} /></span>
        <div><p className="text-xs font-semibold uppercase tracking-widest text-red-400">Welcome back</p><h1 className="text-2xl font-bold">Sign in</h1></div>
      </div>
      <p className="mb-6 text-sm text-zinc-400">Sign in with your username or email and password.</p>
      <form className="space-y-5" onSubmit={submit}>
        <label className="block text-sm font-medium">Username or email
          <input autoComplete="username" className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-sky-500" onChange={(event) => setUsername(event.target.value)} required value={username} />
        </label>
        <label className="block text-sm font-medium">Password
          <span className="relative mt-2 block">
            <input autoComplete="current-password" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 pr-12 outline-none transition focus:border-sky-500" onChange={(event) => setPassword(event.target.value)} required type={showPassword ? "text" : "password"} value={password} />
            <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-3 text-zinc-400 hover:text-white" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </span>
        </label>
        {error && <p role="alert" className="rounded-lg border border-red-900 bg-red-950/60 px-3 py-2 text-sm text-red-200">{error}</p>}
        <button disabled={loading} className="w-full rounded-xl bg-red-600 px-4 py-3 font-semibold transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Signing in…" : "Sign in"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-400">New here? <Link to="/register" className="font-semibold text-zinc-100 hover:text-red-300">Create an account</Link></p>
    </section>
  );
}