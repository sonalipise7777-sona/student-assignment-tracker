import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Assignment from "@/models/Assignment";
import User from "@/models/User";
import { getSessionFromRequest } from "@/lib/auth";
import { assignmentSchema } from "@/lib/validation";

export async function GET(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const filter: any = {};
  const q = req.nextUrl.searchParams.get("q") || "";
  const subject = req.nextUrl.searchParams.get("subject");
  const classname = req.nextUrl.searchParams.get("classname");

  if (session.role === "teacher") {
    filter.teacherId = session.id;
  }

  if (session.role === "student") {
    const me = await User.findById(session.id);
    filter.classname = me?.classname;
  }

  if (subject) filter.subject = subject;
  if (classname) filter.classname = classname;
  if (q) filter.title = { $regex: q, $options: "i" };

  const assignments = await Assignment.find(filter)
    .populate("teacherId", "name email")
    .sort({ createdAt: -1 });

  return NextResponse.json({ assignments });
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session || (session.role !== "teacher" && session.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const body = await req.json();

  const parsed = assignmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 }
    );
  }

  const data = {
    ...parsed.data,
    teacherId: session.id,
    dueDate: new Date(parsed.data.dueDate),
  };

  const assignment = await Assignment.create(data);
  return NextResponse.json({ assignment }, { status: 201 });
}