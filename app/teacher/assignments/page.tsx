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
}

export default function TeacherAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this assignment?")) return;
    try {
      await fetch(`/api/assignments/${id}`, { method: "DELETE" });
      fetchAssignments(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Assignments</h1>
        <Link
          href="/teacher/assignments/new"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add New
        </Link>
      </div>

      {assignments.length === 0 ? (
        <div className="bg-gray-100 text-gray-700 p-6 rounded text-center">
          No assignments yet. Click "Add New" to create one.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-800">
                <th className="p-3 border-b">Title</th>
                <th className="p-3 border-b">Class</th>
                <th className="p-3 border-b">Subject</th>
                <th className="p-3 border-b">Due Date</th>
                <th className="p-3 border-b">Marks</th>
                <th className="p-3 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((a) => (
                <tr key={a._id} className="border-b hover:bg-gray-50">
                  <td className="p-3 text-black">{a.title}</td>
                  <td className="p-3 text-black">{a.classname}</td>
                  <td className="p-3 text-black">{a.subject}</td>
                  <td className="p-3 text-black">{new Date(a.dueDate).toLocaleDateString()}</td>
                  <td className="p-3 text-black">{a.totalMarks}</td>
                  <td className="p-3 flex gap-2">
                    <Link
                      href={`/teacher/assignments/${a._id}/edit`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(a._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}