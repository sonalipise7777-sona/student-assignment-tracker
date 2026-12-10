import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import Submission from "@/models/Submission";
import { getSessionFromRequest } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!mongoose.Types.ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  await connectDB();
  const submission = await Submission.findById(params.id)
    .populate("studentId", "name email")
    .populate("assignmentId", "title totalMarks");

  if (!submission) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ownerId = (submission.studentId as any)._id.toString();
  if (session.role === "student" && ownerId !== session.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({ submission });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getSessionFromRequest(req);
  if (!session || session.role !== "teacher") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!mongoose.Types.ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  await connectDB();
  const body = await req.json();

  const submission = await Submission.findById(params.id).populate(
    "assignmentId"
  );

  if (!submission) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const assignment = submission.assignmentId as any;
  if (body.marksObtained > assignment.totalMarks) {
    return NextResponse.json(
      { error: "Marks exceed total marks" },
      { status: 400 }
    );
  }

  submission.marksObtained = body.marksObtained;
  submission.teacherFeedback = body.teacherFeedback || "";
  submission.status = "evaluated";
  await submission.save();

  return NextResponse.json({ submission });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getSessionFromRequest(req);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  await Submission.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Deleted" });
}