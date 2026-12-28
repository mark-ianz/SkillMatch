import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import { canOpenUpload, getUpload, isPrivateUpload } from "@/lib/uploads";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const filePath = `/uploads/${(await params).path.join("/")}`;
  const file = await getUpload(filePath);
  if (!file) return new Response("Not found", { status: 404 });

  const isPrivate = isPrivateUpload(filePath);
  if (isPrivate) {
    const session = await getServerSession(authConfig);
    // the same answer as a missing file, so nobody can find out which ones exist
    if (!(await canOpenUpload(session, filePath, file.owner))) {
      return new Response("Not found", { status: 404 });
    }
  }

  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.content_type,
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": isPrivate ? "private, no-store" : "public, max-age=31536000, immutable",
    },
  });
}
