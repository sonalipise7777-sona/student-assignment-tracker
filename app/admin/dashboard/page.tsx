"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ students: 0, teachers: 0, assignments: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [studentsRes, teachersRes, assignRes] = await Promise.all([
          fetch("/api/users?role=student"),
          fetch("/api/users?role=teacher"),
          fetch("/api/assignments"),
        ]);
        const studentsData = await studentsRes.json();
        const teachersData = await teachersRes.json();
        const assignData = await assignRes.json();
        
        setStats({
          students: studentsData.users?.length || 0,
          teachers: teachersData.users?.length || 0,
          assignments: assignData.assignments?.length || 0,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Admin Control Center ⚡</h1>
        <p className="text-slate-300 text-lg">Manage your institution's users and assignments.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 text-2xl">🎓</div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Students</p>
            <p className="text-3xl font-bold text-slate-800">{stats.students}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 text-2xl">👩‍🏫</div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Total Teachers</p>
            <p className="text-3xl font-bold text-slate-800">{stats.teachers}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 text-2xl">📝</div>
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Assignments</p>
            <p className="text-3xl font-bold text-slate-800">{stats.assignments}</p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-4">Quick Management</h2>
        <div className="flex flex-wrap gap-4">
          <Link href="/admin/students" className="bg-slate-900 text-white px-6 py-3 rounded-xl hover:bg-slate-800 font-semibold shadow-sm transition-all flex items-center gap-2">
            Manage Students
          </Link>
          <Link href="/admin/teachers" className="bg-white text-slate-700 border border-slate-300 px-6 py-3 rounded-xl hover:bg-slate-50 font-semibold shadow-sm transition-all flex items-center gap-2">
            Manage Teachers
          </Link>
        </div>
      </div>
    </div>
  );
}