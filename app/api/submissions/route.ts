import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Submission from "@/models/Submission";
import Assignment from "@/models/Assignment";
import { getSessionFromRequest } from "@/lib/auth";
import { submissionSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const filter: any = {};

  const assignmentId = req.nextUrl.searchParams.get("assignmentId");
  if (assignmentId) filter.assignmentId = assignmentId;

  if (session.role === "student") {
    filter.studentId = session.id;
  }

  if (session.role === "teacher") {
    const myAssignments = await Assignment.find({
      teacherId: session.id,
    }).select("_id");
    filter.assignmentId = { $in: myAssignments.map((a) => a._id) };
  }
const submissions = await Submission.find(filter)
  .populate("studentId", "name email classname") // <-- Added classname
  .populate("assignmentId", "title subject totalMarks classname") // <-- Added classname here too
  .sort({ submittedAt: -1 });

  return NextResponse.json({ submissions });
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session || session.role !== "student") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const body = await req.json();

  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 }
    );
  }

  const assignment = await Assignment.findById(parsed.data.assignmentId);
  if (!assignment) {
    return NextResponse.json({ error: "Assignment not found" }, { status: 404 });
  }

  if (new Date() > new Date(assignment.dueDate)) {
    return NextResponse.json({ error: "Deadline passed" }, { status: 400 });
  }

  const existing = await Submission.findOne({
    assignmentId: parsed.data.assignmentId,
    studentId: session.id,
  });

  if (existing) {
    return NextResponse.json(
      { error: "Already submitted" },
      { status: 409 }
    );
  }

  const submission = await Submission.create({
    assignmentId: parsed.data.assignmentId,
    studentId: session.id,
    answer: parsed.data.answer,
  });

  return NextResponse.json({ submission }, { status: 201 });
}