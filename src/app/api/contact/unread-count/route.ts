import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import { ContactServices } from "@/services/contact.services";

// GET - Get unread contact message count (admin only)
export async function GET() {
  try {
    const session = await getServerSession(authConfig);

    if (!session?.user || session.user.role_id !== 2) {
      return NextResponse.json(
        { message: "Unauthorized. Admin access required." },
        { status: 403 }
      );
    }

    const count = await ContactServices.getUnreadCount();

    return NextResponse.json({ count }, { status: 200 });
  } catch (error) {
    console.error("Error fetching unread count:", error);
    return NextResponse.json(
      { message: "Failed to fetch unread count" },
      { status: 500 }
    );
  }
}
