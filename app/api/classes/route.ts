import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Class from "@/models/Class";
import { getSessionFromRequest } from "@/lib/auth";

export async function GET() {
  await connectDB();
  const classes = await Class.find();
  return NextResponse.json({ classes });
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const body = await req.json();
  const cls = await Class.create(body);
  return NextResponse.json({ class: cls }, { status: 201 });
}