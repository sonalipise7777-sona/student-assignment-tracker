
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Submission {
  _id: string;
  studentId: { name: string; email: string };
  assignmentId: { title: string; totalMarks: number };
  marksObtained: number;
  status: string;
}

export default function TeacherDashboard() {
  const [stats, setStats] = useState({ assignments: 0, submissions: 0 });
  const [topPerformers, setTopPerformers] = useState<Submission[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [assignRes, subRes] = await Promise.all([
          fetch("/api/assignments"),
          fetch("/api/submissions"),
        ]);
        const assignData = await assignRes.json();
        const subData = await subRes.json();
        
        setStats({
          assignments: assignData.assignments?.length || 0,
          submissions: subData.submissions?.length || 0,
        });

        // Filter only evaluated submissions and sort by highest marks
        if (subData.submissions) {
          const evaluated = subData.submissions.filter((sub: Submission) => sub.status === "evaluated");
          
          // Sort descending by marks
          const sorted = evaluated.sort((a: Submission, b: Submission) => {
            return (b.marksObtained || 0) - (a.marksObtained || 0);
          });

          // Take the top 5
          setTopPerformers(sorted.slice(0, 5));
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Welcome back, Teacher!</h1>
        <p className="text-slate-500 mt-1">Here is what's happening with your classes today.</p>
      </div>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-2xl">
            📚
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Total Assignments</p>
            <p className="text-4xl font-bold text-slate-800">{stats.assignments}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 text-2xl">
            📥
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-500">Submissions to Grade</p>
            <p className="text-4xl font-bold text-slate-800">{stats.submissions}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div>
        <h2 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link 
            href="/teacher/assignments/new" 
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 font-semibold shadow-sm transition-all flex items-center gap-2"
          >
            <span>+</span> Create New Assignment
          </Link>
          <Link 
            href="/teacher/submissions" 
            className="bg-white text-slate-700 border border-slate-300 px-6 py-3 rounded-xl hover:bg-slate-50 font-semibold shadow-sm transition-all flex items-center gap-2"
          >
            Review Submissions
          </Link>
        </div>
      </div>

      {/* Top Performers Table */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Top Performers</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {topPerformers.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No graded submissions yet. Grade some assignments to see the leaderboard!
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th className="p-4 font-bold w-16">S.No.</th>
                  <th className="p-4 font-bold">Student Name</th>
                  <th className="p-4 font-bold">Assignment</th>
                  <th className="p-4 font-bold text-center">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topPerformers.map((sub, index) => (
                  <tr key={sub._id} className="hover:bg-slate-50 transition-colors">
                    {/* Serial Number */}
                    <td className="p-4 font-bold text-slate-400">
                      {index + 1}.
                    </td>
                    
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{sub.studentId?.name}</p>
                      <p className="text-xs text-slate-500">{sub.studentId?.email}</p>
                    </td>
                    
                    <td className="p-4 text-sm text-slate-600 font-medium">
                      {sub.assignmentId?.title}
                    </td>
                    
                    <td className="p-4 text-center">
                      <div className="inline-flex items-baseline gap-1 bg-green-50 px-3 py-1 rounded-lg border border-green-200">
                        <span className="text-lg font-bold text-green-700">
                          {sub.marksObtained}
                        </span>
                        <span className="text-xs text-green-600 font-medium">
                          / {sub.assignmentId?.totalMarks}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}