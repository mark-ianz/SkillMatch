import { MAX_UPLOAD_BYTES, saveUpload, userOwner } from "@/lib/uploads";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import {
  updateProfilePicture,
  getUserSettings,
} from "@/services/user-settings.services";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authConfig);

    if (!session?.user?.user_id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user settings to find applicant_id
    const settings = await getUserSettings(session.user.user_id);
    if (!settings?.applicant_id) {
      return NextResponse.json(
        { error: "Applicant profile not found" },
        { status: 404 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPEG, PNG, and WEBP are allowed." },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "File size too large. Maximum size is 4MB." },
        { status: 400 }
      );
    }

    const imagePath = await saveUpload(
      "profile",
      { name: file.name, type: file.type, data: Buffer.from(await file.arrayBuffer()) },
      userOwner(session.user.user_id)
    );
    await updateProfilePicture(settings.applicant_id, imagePath);

    const updatedSettings = await getUserSettings(session.user.user_id);

    return NextResponse.json({
      message: "Profile picture updated successfully",
      data: updatedSettings,
    });
  } catch (error) {
    console.error("Error updating profile picture:", error);
    return NextResponse.json(
      { error: "Failed to update profile picture" },
      { status: 500 }
    );
  }
}
