import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Sidebar from "./components/Sidebar";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import WatchVideo from "./pages/WatchVideo";
import UploadVideo from "./pages/UploadVideo";

function AppLayout() {
  const { sessionError, refreshUser } = useAuth();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-zinc-100">
      <Navbar />
      {sessionError && (
        <div className="mx-4 mt-4 flex items-center justify-between gap-4 rounded-xl border border-amber-900/70 bg-amber-950/40 px-4 py-3 text-sm text-amber-200 md:mx-8">
          <span>{sessionError}</span>
          <button className="font-semibold hover:text-white" onClick={refreshUser}>Retry</button>
        </div>
      )}
      <div className="mx-auto flex max-w-[1800px]">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 pb-12 pt-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home key={location.search} />} />
            <Route path="/watch/:videoId" element={<WatchVideo />} />
            <Route path="/upload" element={<ProtectedRoute><UploadVideo /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/account" element={<ProtectedRoute><Navigate to="/" replace /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
