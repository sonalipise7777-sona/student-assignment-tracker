"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Assignment {
  _id: string;
  title: string;
  subject: string;
  classname: string;
  dueDate: string;
  totalMarks: number;
  teacherId: { name: string };
}

export default function StudentAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState("All");

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await fetch("/api/assignments");
        const data = await res.json();
        setAssignments(data.assignments || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAssignments();
  }, []);

  // Extract unique subjects for the filter dropdown
  const uniqueSubjects = Array.from(new Set(assignments.map((a) => a.subject)));

  // Apply both search and subject filter
  const filtered = assignments.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.subject.toLowerCase().includes(search.toLowerCase());
    
    const matchesSubject = filterSubject === "All" || a.subject === filterSubject;

    return matchesSearch && matchesSubject;
  });

  if (loading) return <p className="text-slate-500">Loading assignments...</p>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Assignments</h1>
          <p className="text-slate-500 mt-1">View and submit your pending work.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {/* Subject Filter Dropdown */}
          <select
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
          >
            <option value="All">All Subjects</option>
            {uniqueSubjects.map((sub) => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>

          {/* Search Bar */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search assignments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-slate-800 shadow-sm transition-all"
            />
            <span className="absolute left-3 top-3 text-slate-400">🔍</span>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
          <p className="text-4xl mb-3">🎉</p>
          <h3 className="text-lg font-bold text-slate-800">You're all caught up!</h3>
          <p className="text-slate-500">No assignments found matching your search or filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a) => {
            const isOverdue = new Date(a.dueDate) < new Date();
            
            return (
              <div key={a._id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-full border border-purple-100">
                    {a.subject}
                  </span>
                  {isOverdue ? (
                    <span className="inline-block px-2.5 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-full border border-red-100">
                      Overdue
                    </span>
                  ) : (
                    <span className="inline-block px-2.5 py-1 bg-green-50 text-green-600 text-xs font-bold rounded-full border border-green-100">
                      Active
                    </span>
                  )}
                </div>
                
                <h2 className="text-xl font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                  {a.title}
                </h2>
                <p className="text-sm text-slate-500 mb-4 flex-1">
                  By {a.teacherId?.name || "Unknown Teacher"}
                </p>
                
                <div className="space-y-3 text-sm text-slate-600 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Class:</span>
                    <span className="font-semibold text-slate-800">{a.classname}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Due Date:</span>
                    <span className={`font-semibold ${isOverdue ? "text-red-600" : "text-slate-800"}`}>
                      {new Date(a.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Total Marks:</span>
                    <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded shadow-sm border border-slate-200">
                      {a.totalMarks}
                    </span>
                  </div>
                </div>

                <Link
                  href={`/student/assignments/${a._id}`}
                  className="w-full text-center bg-slate-900 hover:bg-purple-600 text-white px-4 py-3 rounded-xl font-bold transition-all flex justify-center items-center gap-2"
                >
                  {isOverdue ? "View Details" : "View & Submit"}
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}