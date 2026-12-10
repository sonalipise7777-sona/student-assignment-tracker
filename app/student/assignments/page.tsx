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

  const filtered = assignments.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.subject.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-slate-500">Loading assignments...</p>;

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Assignments</h1>
          <p className="text-slate-500 mt-1">View and submit your pending work.</p>
        </div>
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

      {filtered.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
          <p className="text-4xl mb-3">🎉</p>
          <h3 className="text-lg font-bold text-slate-800">You're all caught up!</h3>
          <p className="text-slate-500">No assignments found for your class.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a) => {
            const isOverdue = new Date(a.dueDate) < new Date();
            return (
              <div key={a._id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-block px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-full">
                    {a.subject}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    Class: {a.classname}
                  </span>
                </div>
                
                <h2 className="text-xl font-bold text-slate-800 mb-2 line-clamp-2">{a.title}</h2>
                <p className="text-sm text-slate-500 mb-4 flex-1">
                  By {a.teacherId?.name || "Unknown Teacher"}
                </p>
                
                <div className="space-y-2 text-sm text-slate-600 mb-6 bg-slate-50 p-3 rounded-lg">
                  <div className="flex justify-between">
                    <span>Due Date:</span>
                    <span className={`font-semibold ${isOverdue ? "text-red-600" : "text-slate-800"}`}>
                      {new Date(a.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Marks:</span>
                    <span className="font-semibold text-slate-800">{a.totalMarks}</span>
                  </div>
                </div>

                <Link
                  href={`/student/assignments/${a._id}`}
                  className="w-full text-center bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl font-medium transition-colors"
                >
                  View Details & Submit
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}