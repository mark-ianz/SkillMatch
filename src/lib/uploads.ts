import path from "path";
import { nanoid } from "nanoid";
import { Session } from "next-auth";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import { db } from "@/lib/db";

// Vercel accepts requests of up to 4.5 MB, so files stop a little before that.
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

type Folder =
  | "company/documents"
  | "company/cover-image"
  | "company/logos"
  | "profile"
  | "resumes";

// Resumes and business papers are only for the people involved.
const PRIVATE_FOLDERS = ["/uploads/resumes/", "/uploads/company/documents/"];

export const userOwner = (user_id: number | string) => `user:${user_id}`;
export const companyOwner = (company_id: string) => `company:${company_id}`;

/** Keeps the file in the database (the live site has no disk) and returns its address. */
export async function saveUpload(
  folder: Folder,
  file: { name?: string; type: string; data: Buffer },
  owner: string
): Promise<string> {
  const safeName = path.basename(file.name || "file").replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
  const filePath = `/uploads/${folder}/${nanoid(12)}-${safeName}`;

  await db.query<ResultSetHeader>(
    "INSERT INTO uploaded_file (path, owner, content_type, data) VALUES (?, ?, ?, ?)",
    [filePath, owner, file.type, file.data]
  );

  return filePath;
}

export async function deleteUpload(filePath: string, owner: string): Promise<void> {
  await db.query("DELETE FROM uploaded_file WHERE path = ? AND owner = ?", [filePath, owner]);
}

export async function getUpload(filePath: string) {
  const [rows] = await db.query<
    (RowDataPacket & { owner: string; content_type: string; data: Buffer })[]
  >("SELECT owner, content_type, data FROM uploaded_file WHERE path = ?", [filePath]);

  return rows[0] ?? null;
}

export const isPrivateUpload = (filePath: string) =>
  PRIVATE_FOLDERS.some((folder) => filePath.startsWith(folder));

/** The owner, an admin, or a company that received the resume with an application. */
export async function canOpenUpload(session: Session | null, filePath: string, owner: string) {
  const user = session?.user;
  if (!user) return false;
  if (user.isAdmin || user.role_id === 2) return true;
  if (user.user_id && owner === userOwner(user.user_id)) return true;
  if (!user.company_id) return false;
  if (owner === companyOwner(user.company_id)) return true;

  const [rows] = await db.query<RowDataPacket[]>(
    `SELECT 1 FROM applications a
     JOIN job_posts jp ON jp.job_post_id = a.job_post_id
     WHERE a.resume_path = ? AND jp.company_id = ? LIMIT 1`,
    [filePath, user.company_id]
  );
  return rows.length > 0;
}
