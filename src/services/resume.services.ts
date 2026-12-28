import { db } from "@/lib/db";
import { ServiceError } from "@/lib/errors";
import { ApplicantProfile } from "@/types/applicant_profile.types";
import { RowDataPacket } from "mysql2";
import { deleteUpload, MAX_UPLOAD_BYTES, saveUpload, userOwner } from "@/lib/uploads";

export const ResumeService = {
  upload_local: async (request: Request, user_id: number) => {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      throw new ServiceError("Invalid content-type", 400);
    }

    const formData = await request.formData();
    const entry = formData.get("resume");
    if (!entry) {
      throw new ServiceError("No file provided", 400);
    }

    const fileObj = entry as unknown as {
      name?: string;
      type?: string;
      arrayBuffer?: () => Promise<ArrayBuffer>;
    };

    const fileType = fileObj.type || "";
    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    if (!allowed.includes(fileType)) {
      throw new ServiceError("Invalid file type", 400);
    }

    const arrayBuffer = await fileObj.arrayBuffer!();
    const buffer = Buffer.from(arrayBuffer);
    if (buffer.length > MAX_UPLOAD_BYTES) {
      throw new ServiceError("File too large", 413);
    }

    return saveUpload(
      "resumes",
      { name: fileObj.name, type: fileType, data: buffer },
      userOwner(user_id)
    );
  },
  upload_path_to_db: async (user_id: number, path: string) => {
    try {
      await db.query(
        "UPDATE applicant_profile SET resume_path = ? WHERE user_id = ?",
        [path, user_id]
      );
      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  },
  delete_resume: async (user_id: number) => {
    // get current resume path from DB
    const [rows] = await db.query<(ApplicantProfile & RowDataPacket)[]>(
      "SELECT resume_path FROM applicant_profile WHERE user_id = ?",
      [user_id]
    );

    const resumePath = rows[0]?.resume_path;
    if (!resumePath) return true;

    // companies that already received it with an application keep their copy
    const [sent] = await db.query<RowDataPacket[]>(
      "SELECT 1 FROM applications WHERE resume_path = ? LIMIT 1",
      [resumePath]
    );
    if (sent.length === 0) await deleteUpload(resumePath, userOwner(user_id));

    try {
      await db.query("UPDATE applicant_profile SET resume_path = NULL WHERE user_id = ?", [user_id]);
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  },
  // this function saves the file and puts its address on the profile
  upload_both: async (request: Request, user_id: number) => {
    const publicPath = await ResumeService.upload_local(request, user_id);
    const uploadSuccess = await ResumeService.upload_path_to_db(
      user_id,
      publicPath
    );

    if (!uploadSuccess) {
      throw new ServiceError("Failed to update database", 500);
    }
    return publicPath;
  },
};

export default ResumeService;
