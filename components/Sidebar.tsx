"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  role: "admin" | "teacher" | "student";
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();

  const adminLinks = [
    { href: "/admin/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/admin/students", label: "Students", icon: "🎓" },
    { href: "/admin/teachers", label: "Teachers", icon: "👩‍🏫" },
    { href: "/admin/classes", label: "Classes", icon: "🏫" },
  ];

  const teacherLinks = [
    { href: "/teacher/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/teacher/assignments", label: "Assignments", icon: "📝" },
    { href: "/teacher/assignments/new", label: "Create New", icon: "➕" },
    { href: "/teacher/submissions", label: "Submissions", icon: "📥" },
  ];

  const studentLinks = [
    { href: "/student/dashboard", label: "Dashboard", icon: "📊" },
    { href: "/student/assignments", label: "Available Work", icon: "📚" },
    { href: "/student/submissions", label: "My Grades", icon: "🏆" },
  ];

  const links =
    role === "admin" ? adminLinks : role === "teacher" ? teacherLinks : studentLinks;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col border-r border-slate-800 shadow-xl z-20">
      
      {/* Sidebar Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <p className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">
          Main Menu
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-3 space-y-2">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-blue-600/10 text-blue-400 border border-blue-500/20"
                  : "hover:bg-slate-800/50 hover:text-white border border-transparent"
              }`}
            >
              <span className={`text-lg transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                {link.icon}
              </span>
              <span className={`font-semibold text-sm ${isActive ? 'text-blue-400' : ''}`}>
                {link.label}
              </span>
              
              {/* Active Indicator Dot */}
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <p className="text-xs text-slate-400 font-medium">Logged in as</p>
          <p className="text-sm text-white font-bold capitalize mt-1">{role}</p>
        </div>
      </div>
    </aside>
  );
}