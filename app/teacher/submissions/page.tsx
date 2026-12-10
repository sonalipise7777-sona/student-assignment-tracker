"use client";

import { useEffect, useState } from "react";

interface Submission {
  _id: string;
  studentId: { _id: string; name: string; email: string; classname?: string };
  assignmentId: { _id: string; title: string; totalMarks: number; classname?: string };
  answer: string;
  submittedAt: string;
  status: string;
  marksObtained: number;
  teacherFeedback: string;
}

export default function TeacherSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterClass, setFilterClass] = useState("All");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSub, setSelectedSub] = useState<Submission | null>(null);
  const [marks, setMarks] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchSubmissions = async () => {
    try {
      const res = await fetch("/api/submissions");
      const data = await res.json();
      setSubmissions(data.submissions || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const openModal = (sub: Submission) => {
    setSelectedSub(sub);
    setMarks(sub.marksObtained ? sub.marksObtained.toString() : "");
    setFeedback(sub.teacherFeedback || "");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSub(null);
    setMarks("");
    setFeedback("");
  };

  const handleSaveGrade = async () => {
    if (!selectedSub) return;
    
    const maxMarks = selectedSub.assignmentId?.totalMarks;
    const numericMarks = Number(marks);

    if (isNaN(numericMarks) || numericMarks < 0 || numericMarks > maxMarks) {
      alert(`Please enter a valid number between 0 and ${maxMarks}`);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/submissions/${selectedSub._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          marksObtained: numericMarks, 
          teacherFeedback: feedback 
        }),
      });

      if (!res.ok) throw new Error("Failed to grade");
      
      await fetchSubmissions(); // Refresh list
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Something went wrong while saving the grade.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 1. FILTER BY SEARCH & CLASS
  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch = 
      sub.studentId?.name.toLowerCase().includes(search.toLowerCase()) ||
      sub.studentId?.email.toLowerCase().includes(search.toLowerCase()) ||
      sub.assignmentId?.title.toLowerCase().includes(search.toLowerCase());
    
    const matchesClass = filterClass === "All" || sub.studentId?.classname === filterClass;
    
    return matchesSearch && matchesClass;
  });

  // 2. GROUP BY ASSIGNMENT
  const groupedSubmissions = filteredSubmissions.reduce((acc, sub) => {
    const assignmentTitle = sub.assignmentId?.title || "Unknown Assignment";
    if (!acc[assignmentTitle]) {
      acc[assignmentTitle] = [];
    }
    acc[assignmentTitle].push(sub);
    return acc;
  }, {} as Record<string, Submission[]>);

  // Get unique classes for the filter dropdown
  const uniqueClasses = Array.from(new Set(submissions.map(s => s.studentId?.classname).filter(Boolean)));

  if (loading) return <p className="text-slate-500">Loading submissions...</p>;

  return (
    <div className="max-w-6xl mx-auto">
      
      {/* Header, Search & Filter */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Student Submissions</h1>
          <p className="text-slate-500 mt-1">Review answers grouped by assignment.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {/* Class Filter */}
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          >
            <option value="All">All Divisions</option>
            {uniqueClasses.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Search Bar */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 shadow-sm transition-all"
            />
            <span className="absolute left-3 top-3 text-slate-400">🔍</span>
          </div>
        </div>
      </div>

      {Object.keys(groupedSubmissions).length === 0 ? (
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
          <p className="text-4xl mb-3">📭</p>
          <h3 className="text-lg font-bold text-slate-800">No submissions found</h3>
          <p className="text-slate-500">Try changing your search or class filter.</p>
        </div>
      ) : (
        <div className="space-y-10">
          {Object.entries(groupedSubmissions).map(([assignmentTitle, subs]) => (
            <div key={assignmentTitle} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              
              {/* Assignment Group Header */}
              <div className="bg-slate-900 px-6 py-4 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>📝</span> {assignmentTitle}
                  </h2>
                  <p className="text-slate-400 text-sm mt-1">
                    {subs.length} Submission{subs.length > 1 ? 's' : ''} | Target Class: <span className="text-blue-400 font-bold">{subs[0].assignmentId?.classname}</span>
                  </p>
                </div>
              </div>

              {/* Submissions List inside the group */}
              <div className="divide-y divide-slate-100">
                {subs.map((sub) => (
                  <div key={sub._id} className="p-6 hover:bg-slate-50 transition-colors">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="font-bold text-lg text-slate-800">{sub.studentId?.name}</h3>
                          {/* THE DIVISION BADGE */}
                          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-md border border-blue-200">
                            {sub.studentId?.classname || "No Class"}
                          </span>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">{sub.studentId?.email}</p>
                        <p className="text-xs text-slate-400 mt-1">
                          Submitted: {new Date(sub.submittedAt).toLocaleString()}
                        </p>
                      </div>
                      
                      {sub.status === "evaluated" ? (
                        <div className="bg-green-100 text-green-800 px-3 py-1.5 rounded-lg flex items-center gap-2 font-bold text-sm">
                          <span>✅</span> Score: {sub.marksObtained} / {sub.assignmentId?.totalMarks}
                        </div>
                      ) : (
                        <button
                          onClick={() => openModal(sub)}
                          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 font-bold shadow-sm transition-all flex items-center gap-2 text-sm"
                        >
                          <span>⭐</span> Grade Now
                        </button>
                      )}
                    </div>

                    <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 text-sm font-mono text-slate-700 whitespace-pre-wrap">
                      {sub.answer}
                    </div>

                    {sub.status === "evaluated" && (
                      <div className="mt-4 bg-purple-50 p-4 rounded-xl border border-purple-100 flex justify-between items-center">
                        <p className="text-sm text-purple-900">
                          <span className="font-bold">Feedback:</span> {sub.teacherFeedback || "No feedback provided."}
                        </p>
                        <button 
                          onClick={() => openModal(sub)} 
                          className="text-purple-600 hover:text-purple-800 text-sm font-bold underline"
                        >
                          Update Grade
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL DIALOG */}
      {isModalOpen && selectedSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-slate-900 px-6 py-4 flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Grade Assignment</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-white transition-colors">✕</button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <p className="text-sm text-slate-500 mb-1">Grading submission for:</p>
                <p className="font-bold text-slate-800 text-lg flex items-center gap-2">
                  {selectedSub.studentId?.name}
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded border border-blue-200">
                    {selectedSub.studentId?.classname}
                  </span>
                </p>
                <p className="text-sm text-slate-600">{selectedSub.assignmentId?.title}</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Marks Obtained (out of {selectedSub.assignmentId?.totalMarks})
                </label>
                <input
                  type="number"
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  min="0"
                  max={selectedSub.assignmentId?.totalMarks}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                  placeholder={`e.g. ${selectedSub.assignmentId?.totalMarks}`}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Teacher Feedback (Optional)</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={3}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all resize-none"
                  placeholder="Good job! Next time, try to..."
                />
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 flex justify-end gap-3 border-t border-slate-200">
              <button
                onClick={closeModal}
                className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveGrade}
                disabled={isSubmitting}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting ? "Saving..." : "Save Grade"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}