import { ServiceError } from "@/lib/errors";
import { companyOwner, MAX_UPLOAD_BYTES, saveUpload } from "@/lib/uploads";

const ALLOWED = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

async function upload_local(request: Request, company_id: string) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    throw new ServiceError("Invalid content-type", 400);
  }

  const formData = await request.formData();
  const entry = formData.get("file");
  if (!entry) throw new ServiceError("No file provided", 400);

  const fileObj = entry as unknown as {
    name?: string;
    type?: string;
    arrayBuffer?: () => Promise<ArrayBuffer>;
  };

  const fileType = fileObj.type || "";
  if (!ALLOWED.includes(fileType)) {
    throw new ServiceError("Invalid file type. Only images are allowed (JPEG, PNG, WebP)", 400);
  }

  const arrayBuffer = await fileObj.arrayBuffer!();
  const buffer = Buffer.from(arrayBuffer);
  if (buffer.length > MAX_UPLOAD_BYTES) throw new ServiceError("File too large. Maximum size is 4MB", 413);

  return saveUpload(
    "company/cover-image",
    { name: fileObj.name, type: fileType, data: buffer },
    companyOwner(company_id)
  );
}

const CompanyImageService = {
  upload_local,
};

export default CompanyImageService;
