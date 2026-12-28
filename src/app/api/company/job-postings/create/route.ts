import { NextResponse } from "next/server";
import { getSessionCompanyId } from "@/lib/session";
import { JobPostingServices } from "@/services/job-posting.services";
import { jobPostingSchema } from "@/schema/job-posting.schema";
import { formatZodError } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { data, error, success } = jobPostingSchema.safeParse(body);
    if (!success) {
      return NextResponse.json(
        { error: formatZodError(error) },
        { status: 422 }
      );
    }

    const company_id = await getSessionCompanyId();
    if (!company_id) {
      return NextResponse.json(
        { error: "Please sign in as a company first" },
        { status: 401 }
      );
    }

    try {
      const created = await JobPostingServices.createJobPost(data, company_id);
      return NextResponse.json({ job_post: created }, { status: 201 });
    } catch (err) {
      console.error("Failed to create job post", err);
      return NextResponse.json(
        { error: "Failed to create job post" },
        { status: 500 }
      );
    }
  } catch (err) {
    console.error("Invalid request to create job post", err);
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
