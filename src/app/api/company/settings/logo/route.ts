import { companyOwner, MAX_UPLOAD_BYTES, saveUpload } from "@/lib/uploads";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import { CompanySettingsServices } from "@/services/company-settings.services";
import { ServiceError } from "@/lib/errors";

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authConfig);

    if (!session?.user?.company_id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("logo") as File;

    if (!file) {
      return NextResponse.json(
        { message: "No logo file provided" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { message: "Invalid file type. Only JPEG, PNG, and WebP are allowed" },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { message: "File size too large. Maximum 4MB allowed" },
        { status: 400 }
      );
    }

    const publicUrl = await saveUpload(
      "company/logos",
      { name: file.name, type: file.type, data: Buffer.from(await file.arrayBuffer()) },
      companyOwner(session.user.company_id)
    );

    // Update database
    const result = await CompanySettingsServices.updateCompanyLogo(
      session.user.company_id,
      publicUrl
    );

    return NextResponse.json(result, { status: 200 });
  } catch (error: ServiceError | unknown) {
    console.error("Error uploading company logo:", error);
    return NextResponse.json(
      { message: error instanceof ServiceError ? error.message : "Failed to upload company logo" },
      { status: error instanceof ServiceError ? error.status : 500 }
    );
  }
}
