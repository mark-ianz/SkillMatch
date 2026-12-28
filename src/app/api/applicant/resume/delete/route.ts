import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/session";
import ResumeService from "@/services/resume.services";

export async function POST() {
  try {
    const user_id = await getSessionUserId();
    if (!user_id) {
      return NextResponse.json({ error: "Please sign in first" }, { status: 401 });
    }

    const ok = await ResumeService.delete_resume(user_id);
    if (!ok) {
      return NextResponse.json({ error: "Failed to delete resume" }, { status: 500 });
    }
    return NextResponse.json({ status: 204 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
