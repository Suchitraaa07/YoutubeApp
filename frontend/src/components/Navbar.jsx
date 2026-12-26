import { Clapperboard, Search, Upload, UserCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { authApi, getApiError } from "../services/api";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [logoutError, setLogoutError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(searchParams.get("search") || "");
  }, [searchParams]);

  function submitSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    navigate({ pathname: "/", search: params.toString() });
  }

  async function handleLogout() {
    setLogoutError("");
    try {
      await authApi.logout();
      signOut();
      navigate("/");
    } catch (error) {
      setLogoutError(getApiError(error));
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0f0f0f]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1800px] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2 font-bold tracking-tight" aria-label="Streamline home">
          <span className="grid size-9 place-items-center rounded-xl bg-red-600"><Clapperboard size={20} /></span>
          <span className="hidden text-lg sm:inline">StreamFace</span>
        </Link>
        <form onSubmit={submitSearch} className="mx-auto flex w-full max-w-xl items-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-900 focus-within:border-sky-500">
          <input
            aria-label="Search videos"
            className="min-w-0 flex-1 bg-transparent px-5 py-2.5 text-sm outline-none placeholder:text-zinc-500"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search videos"
            value={query}
          />
          <button className="grid h-10 w-14 place-items-center border-l border-zinc-700 text-zinc-300 hover:bg-zinc-800" aria-label="Submit search">
            <Search size={19} />
          </button>
        </form>
        <div className="flex shrink-0 items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/upload" className="flex items-center gap-2 rounded-full bg-red-600 px-3 py-2 text-xs font-semibold hover:bg-red-500 sm:px-4 sm:text-sm"><Upload size={16} /><span className="hidden sm:inline">Upload video</span></Link>
              {user.avatar ? <img className="size-8 rounded-full object-cover" src={user.avatar} alt="" /> : <UserCircle2 size={30} />}
              <span className="hidden max-w-28 truncate text-sm md:inline">{user.fullName}</span>
              <button onClick={handleLogout} className="rounded-full border border-zinc-700 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800">Sign out</button>
            </div>
          ) : (
            <Link to="/login" className="rounded-full border border-zinc-700 px-4 py-2 text-sm font-medium hover:bg-zinc-800">Sign in</Link>
          )}
        </div>
      </div>
      {logoutError && <p role="alert" className="border-t border-red-900/50 px-4 py-2 text-center text-xs text-red-200">{logoutError}</p>}
    </header>
  );
}
