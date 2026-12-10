"use client";

import { useRouter } from "next/navigation";
import AssignmentForm from "@/components/AssignmentForm";
import { z } from "zod";
import { assignmentSchema } from "@/lib/validation";

type FormData = z.infer<typeof assignmentSchema>;

export default function NewAssignment() {
  const router = useRouter();

  const handleCreate = async (data: FormData) => {
    const res = await fetch("/api/assignments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || "Failed to create assignment");
    }

    router.push("/teacher/assignments");
    router.refresh();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Create New Assignment</h1>
      <div className="bg-white p-6 rounded shadow border">
        <AssignmentForm onSubmit={handleCreate} />
      </div>
    </div>
  );
}