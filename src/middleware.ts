import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

/**
 * These routes have the person's or the company's id in the address.
 * Only that person or company may use them.
 */
const OWNED: { pattern: RegExp; owner: ("user_id" | "company_id")[] }[] = [
  { pattern: /^\/api\/user\/(\d+)$/, owner: ["user_id"] },
  { pattern: /^\/api\/applicant\/(?:resume|skills)\/(\d+)$/, owner: ["user_id"] },
  { pattern: /^\/api\/company\/(?:documents|image)\/([^/]+)$/, owner: ["company_id"] },
  { pattern: /^\/api\/onboarding\/(?!company$)([^/]+)(?:\/submit\/.+)?$/, owner: ["user_id", "company_id"] },
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = await getToken({ req: request });

  if (!token) {
    return NextResponse.json({ error: "Please sign in first" }, { status: 401 });
  }

  for (const { pattern, owner } of OWNED) {
    const id = pathname.match(pattern)?.[1];
    if (id && !owner.some((key) => token[key] != null && String(token[key]) === decodeURIComponent(id))) {
      return NextResponse.json({ error: "This isn't yours to open" }, { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/user/:path*",
    "/api/applicant/:path*",
    "/api/onboarding/:path*",
    "/api/company/documents/:path*",
    "/api/company/image/:path*",
    "/api/company/post/:path*",
    "/api/company/job-postings/create",
  ],
};
