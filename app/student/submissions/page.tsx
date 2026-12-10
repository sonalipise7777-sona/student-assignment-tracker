"use client";

import { useEffect, useState } from "react";

interface Submission {
  _id: string;
  assignmentId: { _id: string; title: string; totalMarks: number };
  submittedAt: string;
  status: string;
  marksObtained?: number;
  teacherFeedback?: string;
}

export default function StudentSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const res = await fetch("/api/submissions");
        const data = await res.json();
        
        // Sort: Highest marks first (evaluated ones only), then pending ones
        const sortedData = (data.submissions || []).sort((a: Submission, b: Submission) => {
          if (a.status === "evaluated" && b.status === "evaluated") {
            return (b.marksObtained || 0) - (a.marksObtained || 0); // Descending
          }
          if (a.status === "evaluated") return -1;
          if (b.status === "evaluated") return 1;
          return 0;
        });
        
        setSubmissions(sortedData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubmissions();
  }, []);

  if (loading) return <p className="text-slate-500">Loading your results...</p>;

  // Calculate overall percentage
  const evaluatedSubs = submissions.filter(s => s.status === "evaluated");
  const totalMaxMarks = evaluatedSubs.reduce((sum, s) => sum + (s.assignmentId?.totalMarks || 0), 0);
  const totalObtained = evaluatedSubs.reduce((sum, s) => sum + (s.marksObtained || 0), 0);
  const overallPercentage = totalMaxMarks > 0 ? Math.round((totalObtained / totalMaxMarks) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">My Grades & Performance</h1>
          <p className="text-slate-500 mt-1">Sorted by highest scores.</p>
        </div>
        
        {/* Overall Stats Card */}
        <div className="bg-purple-50 border border-purple-100 px-6 py-3 rounded-2xl flex items-center gap-4">
          <div>
            <p className="text-xs font-bold text-purple-600 uppercase tracking-wider">Overall Average</p>
            <p className="text-2xl font-bold text-purple-800">{overallPercentage}%</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-purple-200 flex items-center justify-center text-xl">
            🏆
          </div>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
          <p className="text-4xl mb-3">📭</p>
          <h3 className="text-lg font-bold text-slate-800">No submissions yet</h3>
          <p className="text-slate-500">You haven't submitted any assignments so far.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <th className="p-4 font-bold">Assignment</th>
                  <th className="p-4 font-bold">Submitted On</th>
                  <th className="p-4 font-bold">Status</th>
                  <th className="p-4 font-bold text-center">Score</th>
                  <th className="p-4 font-bold">Feedback</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {submissions.map((sub) => (
                  <tr key={sub._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{sub.assignmentId?.title}</p>
                    </td>
                    <td className="p-4 text-sm text-slate-600">
                      {new Date(sub.submittedAt).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      {sub.status === "evaluated" ? (
                        <span className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                          Evaluated
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-full animate-pulse">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-center">
                      {sub.status === "evaluated" ? (
                        <div className="inline-flex items-baseline gap-1 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                          <span className={`text-xl font-bold ${
                            (sub.marksObtained || 0) >= (sub.assignmentId?.totalMarks || 1) * 0.8 ? 'text-green-600' : 
                            (sub.marksObtained || 0) >= (sub.assignmentId?.totalMarks || 1) * 0.5 ? 'text-blue-600' : 'text-red-600'
                          }`}>
                            {sub.marksObtained}
                          </span>
                          <span className="text-xs text-slate-400">/ {sub.assignmentId?.totalMarks}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </td>
                    <td className="p-4 text-sm text-slate-600 max-w-xs truncate" title={sub.teacherFeedback}>
                      {sub.teacherFeedback || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}