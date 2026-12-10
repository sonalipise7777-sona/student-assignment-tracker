"use client";

import { useEffect, useState } from "react";

interface User {
  _id: string;
  name: string;
  email: string;
  isActive: boolean;
}

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTeachers = async () => {
    try {
      const res = await fetch("/api/users?role=teacher");
      const data = await res.json();
      setTeachers(data.users || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const toggleActive = async (id: string, currentStatus: boolean) => {
    try {
      await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !currentStatus }),
      });
      fetchTeachers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this teacher?")) return;
    try {
      await fetch(`/api/users/${id}`, { method: "DELETE" });
      fetchTeachers();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="text-slate-500">Loading teachers...</p>;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 bg-slate-50">
        <h1 className="text-2xl font-bold text-slate-800">Manage Teachers</h1>
        <p className="text-slate-500 mt-1">View, activate, or delete teacher accounts.</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white text-slate-400 text-xs uppercase tracking-wider border-b border-slate-200">
              <th className="p-4 font-bold">Name</th>
              <th className="p-4 font-bold">Email</th>
              <th className="p-4 font-bold">Status</th>
              <th className="p-4 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {teachers.map((teacher) => (
              <tr key={teacher._id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 font-bold text-slate-800">{teacher.name}</td>
                <td className="p-4 text-slate-600">{teacher.email}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${teacher.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {teacher.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-4 flex gap-3">
                  <button 
                    onClick={() => toggleActive(teacher._id, teacher.isActive)}
                    className="text-blue-600 hover:text-blue-800 font-semibold text-sm"
                  >
                    {teacher.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  <button 
                    onClick={() => handleDelete(teacher._id)}
                    className="text-red-600 hover:text-red-800 font-semibold text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}