"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AssignmentDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [assignment, setAssignment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Submission state
  const [answer, setAnswer] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submissionData, setSubmissionData] = useState<any>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`/api/assignments/${params.id}`);
        const data = await res.json();
        setAssignment(data.assignment);

        const subRes = await fetch(`/api/submissions?assignmentId=${params.id}`);
        const subData = await subRes.json();
        
        if (subData.submissions && subData.submissions.length > 0) {
          setHasSubmitted(true);
          setSubmissionData(subData.submissions[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId: params.id, answer }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");

      router.refresh();
      setHasSubmitted(true);
      setSubmissionData(data.submission);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-slate-500">Loading...</p>;
  if (!assignment) return <p className="text-slate-500">Assignment not found</p>;

  const isOverdue = new Date(assignment.dueDate) < new Date();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => router.back()} 
        className="text-sm font-semibold text-purple-600 hover:text-purple-800 transition-colors flex items-center gap-1"
      >
        &larr; Back to Assignments
      </button>

      {/* Main Details Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 p-8 text-white">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full mb-3">
                {assignment.subject}
              </span>
              <h1 className="text-3xl font-bold mb-2">{assignment.title}</h1>
              <p className="text-slate-300">By {assignment.teacherId?.name || "Teacher"}</p>
            </div>
            <div className="text-right whitespace-nowrap">
              <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-1">Total Marks</p>
              <p className="text-3xl font-bold text-white">{assignment.totalMarks}</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center gap-2 mb-6 pb-6 border-b border-slate-100">
            <span className="text-slate-500">Due Date:</span>
            <span className={`font-bold ${isOverdue ? "text-red-600" : "text-green-600"}`}>
              {new Date(assignment.dueDate).toLocaleString()}
            </span>
            {isOverdue && <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded ml-2">Overdue</span>}
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-bold text-slate-800 mb-3">Assignment Instructions</h2>
            <p className="text-slate-600 whitespace-pre-wrap leading-relaxed">{assignment.description}</p>
          </div>

          <hr className="border-slate-100 mb-8" />

          {/* Submission Section */}
          {hasSubmitted ? (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 p-6 rounded-2xl">
                <h2 className="text-xl font-bold text-green-800 mb-2 flex items-center gap-2">
                  <span>✅</span> You have submitted this assignment
                </h2>
                <p className="text-sm text-green-700">
                  Submitted on: {new Date(submissionData.submittedAt).toLocaleString()}
                </p>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Your Answer:</p>
                <p className="text-slate-800 whitespace-pre-wrap">{submissionData.answer}</p>
              </div>

              {submissionData.status === "evaluated" ? (
                <div className="bg-purple-50 p-6 rounded-2xl border border-purple-200">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-purple-900">Teacher Evaluation</h3>
                    <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-purple-100">
                      <span className="text-sm text-slate-500 mr-2">Score:</span>
                      <span className="text-xl font-bold text-purple-700">{submissionData.marksObtained}</span>
                      <span className="text-sm text-slate-500"> / {assignment.totalMarks}</span>
                    </div>
                  </div>
                  <p className="text-purple-900 italic">"{submissionData.teacherFeedback || "No feedback provided."}"</p>
                </div>
              ) : (
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl text-center">
                  <p className="text-yellow-800 font-medium">⏳ Waiting for teacher to evaluate your submission.</p>
                </div>
              )}
            </div>
          ) : isOverdue ? (
            <div className="bg-red-50 border border-red-200 p-8 rounded-2xl text-center">
              <p className="text-4xl mb-3">⏰</p>
              <h2 className="text-xl font-bold text-red-800 mb-2">Deadline Passed</h2>
              <p className="text-red-600">You can no longer submit this assignment.</p>
            </div>
          ) : (
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4">Submit Your Answer</h2>
              {error && <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-4 font-medium border border-red-200">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  required
                  rows={8}
                  placeholder="Type your answer here..."
                  className="w-full border-2 border-slate-200 rounded-2xl p-5 mb-4 text-slate-900 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all resize-y"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-2xl font-bold text-lg shadow-sm transition-all disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Assignment"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}