"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AssignmentForm from "@/components/AssignmentForm";
import { z } from "zod";
import { assignmentSchema } from "@/lib/validation";

type FormData = z.infer<typeof assignmentSchema>;

export default function EditAssignment({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [defaultValues, setDefaultValues] = useState<Partial<FormData> | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const res = await fetch(`/api/assignments/${params.id}`);
        if (!res.ok) throw new Error("Failed to load assignment");
        const data = await res.json();
        
        if (data.assignment) {
          // Format date for the datetime-local input (YYYY-MM-DDThh:mm)
          const dateObj = new Date(data.assignment.dueDate);
          const localIso = new Date(dateObj.getTime() - dateObj.getTimezoneOffset() * 60000)
            .toISOString()
            .slice(0, 16);

          setDefaultValues({
            title: data.assignment.title,
            description: data.assignment.description,
            subject: data.assignment.subject,
            classname: data.assignment.classname,
            dueDate: localIso,
            totalMarks: data.assignment.totalMarks,
          });
        }
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchAssignment();
  }, [params.id]);

  const handleUpdate = async (data: FormData) => {
    const res = await fetch(`/api/assignments/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || "Failed to update assignment");
    }

    router.push("/teacher/assignments");
    router.refresh();
  };

  if (error) return <p className="text-red-500 font-bold p-6">Error: {error}</p>;
  if (!defaultValues) return <p className="text-slate-500 p-6">Loading assignment details...</p>;

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Edit Assignment</h1>
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-black">
        <AssignmentForm defaultValues={defaultValues} onSubmit={handleUpdate} isEdit />
      </div>
    </div>
  );
}