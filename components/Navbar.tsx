"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface NavbarProps {
  user: { name: string; role: string } | null;
}

export default function Navbar({ user }: NavbarProps) {
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const dashboardHref =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "teacher"
      ? "/teacher/dashboard"
      : "/student/dashboard";

  return (
    <nav className="sticky top-0 z-40 w-full bg-slate-900/80 backdrop-blur-lg border-b border-slate-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl group-hover:scale-110 transition-transform">📚</span>
              <span className="font-extrabold text-xl text-white tracking-wide">
                Assignment <span className="text-blue-400">Tracker</span>
              </span>
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link 
                  href={dashboardHref} 
                  className="text-slate-300 hover:text-white font-medium transition-colors hidden sm:block"
                >
                  Dashboard
                </Link>
                
                <div className="hidden md:flex items-center gap-3 bg-slate-800/50 py-1.5 px-3 rounded-full border border-slate-700">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-inner">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white leading-tight">
                      {user.name.split('@')[0]}
                    </span>
                    <span className="text-xs text-blue-400 capitalize leading-tight">
                      {user.role}
                    </span>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white px-4 py-2 rounded-xl text-sm font-bold transition-all border border-slate-700 hover:border-red-500 shadow-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-slate-300 hover:text-white font-medium transition-colors">
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}