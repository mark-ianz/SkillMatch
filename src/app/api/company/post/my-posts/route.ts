import { NextResponse } from "next/server";
import { getSessionCompanyId } from "@/lib/session";
import { CompanyPostServices } from "@/services/company-post.services";

export async function GET() {
  try {
    const company_id = await getSessionCompanyId();

    if (!company_id) {
      return NextResponse.json(
        { error: "Please sign in as a company first" },
        { status: 401 }
      );
    }

    const posts = await CompanyPostServices.getCompanyOwnPosts(company_id);
    return NextResponse.json({ posts }, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch company posts", error);
    return NextResponse.json(
      { error: "Failed to fetch company posts" },
      { status: 500 }
    );
  }
}
