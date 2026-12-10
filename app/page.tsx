import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full bg-slate-900 overflow-hidden flex items-center justify-center">
      
      {/* Animated Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[40%] left-[60%] w-[20vw] h-[20vw] bg-pink-500 rounded-full mix-blend-screen filter blur-[100px] opacity-30"></div>

      {/* Main Content Container (Glassmorphism) */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold mb-8 border border-blue-500/30">
          <span>✨</span> Next-Gen Learning Platform
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
          Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Assignments</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          A seamless, modern platform for administrators to manage, teachers to evaluate, and students to excel. All in one unified workspace.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-blue-600 rounded-full hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600 focus:ring-offset-slate-900"
          >
            Get Started
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
          
          <Link
            href="/register"
            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 backdrop-blur-md"
          >
            Create an Account
          </Link>
        </div>

        {/* Feature Badges */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-6 text-sm text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span> Role-based Access
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span> Real-time Grading
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span> Secure Auth
          </div>
        </div>
      </div>
    </div>
  );
}