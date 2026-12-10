"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { assignmentSchema } from "@/lib/validation";
import { z } from "zod";
import { useState } from "react";

type FormData = z.infer<typeof assignmentSchema>;

interface AssignmentFormProps {
  defaultValues?: Partial<FormData>;
  onSubmit: (data: FormData) => Promise<void>;
  isEdit?: boolean;
}

export default function AssignmentForm({
  defaultValues,
  onSubmit,
  isEdit = false,
}: AssignmentFormProps) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(assignmentSchema),
    defaultValues: defaultValues as any,
  });

  const submit = async (data: FormData) => {
    setServerError("");
    try {
      await onSubmit(data);
    } catch (err: any) {
      setServerError(err.message || "Something went wrong");
    }
  };

  // USING INLINE STYLES TO FORCE HIGH CONTRAST
  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    border: "2px solid #9ca3af", // Clear gray border
    borderRadius: "8px",
    backgroundColor: "#ffffff", // Pure white background
    color: "#000000",           // PURE BLACK TEXT
    fontSize: "16px",           // Slightly larger text
    fontWeight: "500",          // Medium weight so it pops
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontSize: "14px",
    fontWeight: "700",          // Bold labels
    color: "#111827",           // Very dark gray/black labels
    marginBottom: "6px",
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5 max-w-xl">
      {serverError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded font-bold">
          {serverError}
        </div>
      )}

      <div>
        <label style={labelStyle}>Title</label>
        <input
          {...register("title")}
          style={inputStyle}
          placeholder="e.g. Algebra Worksheet"
          onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
          onBlur={(e) => (e.target.style.borderColor = "#9ca3af")}
        />
        {errors.title && (
          <p className="text-red-600 font-bold text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label style={labelStyle}>Description</label>
        <textarea
          {...register("description")}
          rows={4}
          style={inputStyle}
          placeholder="Describe the assignment..."
          onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
          onBlur={(e) => (e.target.style.borderColor = "#9ca3af")}
        />
        {errors.description && (
          <p className="text-red-600 font-bold text-sm mt-1">{errors.description.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label style={labelStyle}>Subject</label>
          <input
            {...register("subject")}
            style={inputStyle}
            placeholder="e.g. Math"
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#9ca3af")}
          />
          {errors.subject && (
            <p className="text-red-600 font-bold text-sm mt-1">{errors.subject.message}</p>
          )}
        </div>
                <div>
          <label style={labelStyle}>Class</label>
          <select
            {...register("classname")}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#9ca3af")}
          >
            <option value="">Select a class...</option>
            <option value="10A">10A</option>
            <option value="10B">10B</option>
            <option value="B.Tech A">B.Tech A</option>
            <option value="B.Tech B">B.Tech B</option>
            <option value="MCA">MCA</option>
          </select>
          {errors.classname && (
            <p className="text-red-600 font-bold text-sm mt-1">{errors.classname.message}</p>
          )}
        </div>

        
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label style={labelStyle}>Due Date & Time</label>
          <input
            type="datetime-local"
            {...register("dueDate")}
            style={inputStyle}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#9ca3af")}
          />
          {errors.dueDate && (
            <p className="text-red-600 font-bold text-sm mt-1">{errors.dueDate.message}</p>
          )}
        </div>

        <div>
          <label style={labelStyle}>Total Marks</label>
          <input
            type="number"
            {...register("totalMarks")}
            style={inputStyle}
            placeholder="100"
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#9ca3af")}
          />
          {errors.totalMarks && (
            <p className="text-red-600 font-bold text-sm mt-1">{errors.totalMarks.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold shadow-md transition-colors disabled:opacity-60"
      >
        {isSubmitting
          ? "Saving..."
          : isEdit
          ? "Update Assignment"
          : "Create Assignment"}
      </button>
    </form>
  );
}