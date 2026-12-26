import { Clapperboard, Home, Menu, Upload } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();
  const homeActive = pathname === "/";

  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-20 shrink-0 flex-col items-center gap-2 border-r border-white/5 px-2 py-5 md:flex lg:w-56 lg:items-stretch lg:px-3">
      <Link to="/" className={`flex items-center gap-4 rounded-xl px-3 py-3 text-sm ${homeActive ? "bg-zinc-800 font-semibold" : "text-zinc-300 hover:bg-zinc-900"}`}>
        <Home size={21} /><span className="hidden lg:inline">Home</span>
      </Link>
      <Link to="/upload" className={`flex items-center gap-4 rounded-xl px-3 py-3 text-sm ${pathname === "/upload" ? "bg-zinc-800 font-semibold" : "text-zinc-300 hover:bg-zinc-900"}`}>
        <Upload size={21} /><span className="hidden lg:inline">Upload video</span>
      </Link>
      <div className="mx-3 my-2 hidden border-t border-white/10 lg:block" />
      <div className="flex items-center gap-4 rounded-xl px-3 py-3 text-sm text-zinc-400">
        <Clapperboard size={21} /><span className="hidden lg:inline">Your videos</span>
      </div>
      <div className="mt-auto hidden items-center gap-2 px-3 pb-3 text-xs text-zinc-600 lg:flex">
        <Menu size={14} /> Discover
      </div>
    </aside>
  );
}
