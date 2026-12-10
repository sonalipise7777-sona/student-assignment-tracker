export type Role = "admin" | "teacher" | "student";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  role: Role;
  classname?: string;
  isActive: boolean;
  createdAt: string;
}

export interface IAssignment {
  _id: string;
  title: string;
  description: string;
  subject: string;
  classname: string;
  teacherId: string;
  dueDate: string;
  totalMarks: number;
  createdAt: string;
}

export interface ISubmission {
  _id: string;
  assignmentId: string | IAssignment;
  studentId: string | IUser;
  answer: string;
  submittedAt: string;
  status: "submitted" | "evaluated";
  marksObtained?: number;
  teacherFeedback?: string;
}

export interface IClass {
  _id: string;
  classname: string;
  section: string;
  academicYear: string;
}