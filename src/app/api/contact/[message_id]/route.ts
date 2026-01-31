import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import { ContactServices } from "@/services/contact.services";
import { ContactMessageStatus } from "@/types/contact.types";

// GET - Get a single contact message by ID (admin only)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ message_id: string }> }
) {
  try {
    const session = await getServerSession(authConfig);

    if (!session?.user || session.user.role_id !== 2) {
      return NextResponse.json(
        { message: "Unauthorized. Admin access required." },
        { status: 403 }
      );
    }

    const { message_id } = await params;

    const message = await ContactServices.getMessageById(message_id);

    if (!message) {
      return NextResponse.json(
        { message: "Message not found" },
        { status: 404 }
      );
    }

    // Mark as read when admin views it
    await ContactServices.markAsRead(message_id);

    return NextResponse.json(message, { status: 200 });
  } catch (error) {
    console.error("Error fetching contact message:", error);
    return NextResponse.json(
      { message: "Failed to fetch message" },
      { status: 500 }
    );
  }
}

// PATCH - Update contact message status or admin notes (admin only)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ message_id: string }> }
) {
  try {
    const session = await getServerSession(authConfig);

    if (!session?.user || session.user.role_id !== 2) {
      return NextResponse.json(
        { message: "Unauthorized. Admin access required." },
        { status: 403 }
      );
    }

    const { message_id } = await params;
    const body = await request.json();

    const { status, admin_notes } = body;

    // Validate status if provided
    const validStatuses: ContactMessageStatus[] = [
      "unread",
      "read",
      "replied",
      "resolved",
      "archived",
    ];

    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid status value" },
        { status: 400 }
      );
    }

    const updatedMessage = await ContactServices.updateMessage(message_id, {
      status,
      admin_notes,
    });

    if (!updatedMessage) {
      return NextResponse.json(
        { message: "Message not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedMessage, { status: 200 });
  } catch (error) {
    console.error("Error updating contact message:", error);
    return NextResponse.json(
      { message: "Failed to update message" },
      { status: 500 }
    );
  }
}

// DELETE - Delete a contact message (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ message_id: string }> }
) {
  try {
    const session = await getServerSession(authConfig);

    if (!session?.user || session.user.role_id !== 2) {
      return NextResponse.json(
        { message: "Unauthorized. Admin access required." },
        { status: 403 }
      );
    }

    const { message_id } = await params;

    const deleted = await ContactServices.deleteMessage(message_id);

    if (!deleted) {
      return NextResponse.json(
        { message: "Message not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Message deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting contact message:", error);
    return NextResponse.json(
      { message: "Failed to delete message" },
      { status: 500 }
    );
  }
}
