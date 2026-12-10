"use client";

import { useEffect, useState } from "react";

export default function AdminClasses() {
  const [classes, setClasses] = useState<any[]>([]);
  const [formData, setFormData] = useState({ classname: "", section: "", academicYear: "2026-2027" });
  const [loading, setLoading] = useState(true);

  const fetchClasses = async () => {
    const res = await fetch("/api/classes");
    const data = await res.json();
    setClasses(data.classes || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setFormData({ classname: "", section: "", academicYear: "2026-2027" });
    fetchClasses();
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Manage Classes</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Add Class Form */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Add New Class</h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Class Name</label>
              <input required type="text" placeholder="e.g. B.Tech A" value={formData.classname} onChange={(e) => setFormData({...formData, classname: e.target.value})} className="w-full border-2 border-slate-200 rounded-xl px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Section</label>
              <input required type="text" placeholder="e.g. A" value={formData.section} onChange={(e) => setFormData({...formData, section: e.target.value})} className="w-full border-2 border-slate-200 rounded-xl px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Academic Year</label>
              <input required type="text" value={formData.academicYear} onChange={(e) => setFormData({...formData, academicYear: e.target.value})} className="w-full border-2 border-slate-200 rounded-xl px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none" />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 mt-2">Add Class</button>
          </form>
        </div>

        {/* Class List */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Existing Classes</h2>
          {loading ? <p className="text-slate-500">Loading...</p> : (
            <ul className="space-y-3">
              {classes.map((c) => (
                <li key={c._id} className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div>
                    <p className="font-bold text-slate-800">{c.classname} - {c.section}</p>
                    <p className="text-xs text-slate-500">Year: {c.academicYear}</p>
                  </div>
                </li>
              ))}
              {classes.length === 0 && <p className="text-slate-500 text-sm">No classes added yet.</p>}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}