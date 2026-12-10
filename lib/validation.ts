import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "teacher", "student"]),
  classname: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export const assignmentSchema = z.object({
  title: z.string().min(3, "Title required"),
  description: z.string().min(5, "Description required"),
  subject: z.string().min(1, "Subject required"),
  classname: z.string().min(1, "Class required"),
  dueDate: z.string().min(1, "Due date required"),
  totalMarks: z.coerce.number().min(1, "Total marks must be > 0"),
});

export const submissionSchema = z.object({
  assignmentId: z.string().min(1),
  answer: z.string().min(1, "Answer required"),
});

export const evaluationSchema = z.object({
  marksObtained: z.coerce.number().min(0),
  teacherFeedback: z.string().optional(),
});