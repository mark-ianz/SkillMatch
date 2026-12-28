import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import { ContactServices } from "@/services/contact.services";
import { contactFormSchema } from "@/schema/contact.schema";

// POST - Create a new contact message (public)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate with Zod schema
    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone_number, subject, message, user_type, honeypot } =
      validationResult.data;

    // Check honeypot - if filled, silently reject (don't save) but return success to fool bots
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json(
        {
          message: "Your message has been sent successfully. We'll get back to you soon!",
        },
        { status: 201 }
      );
    }

    // Get session to attach user_id or company_id if logged in
    const session = await getServerSession(authConfig);

    const contactMessage = await ContactServices.createMessage({
      name,
      email,
      phone_number,
      subject,
      message,
      user_type: user_type || "guest",
      user_id: session?.user?.user_id?.toString() || undefined,
      company_id: session?.user?.company_id || undefined,
    });

    return NextResponse.json(
      {
        message: "Your message has been sent successfully. We'll get back to you soon!",
        message_id: contactMessage.message_id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating contact message:", error);
    return NextResponse.json(
      { message: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}

// GET - Get all contact messages (admin only)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authConfig);

    // Check if user is admin (role_id === 2)
    if (!session?.user || session.user.role_id !== 2) {
      return NextResponse.json(
        { message: "Unauthorized. Admin access required." },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") as "unread" | "read" | "replied" | "resolved" | "archived" | "all" | null;
    const user_type = searchParams.get("user_type") as "guest" | "applicant" | "company" | "all" | null;
    // NOTE: `include_spam` was previously read here but the service never
    // filtered on it; dropped so the call type-checks (no behaviour change).

    const messages = await ContactServices.getAllMessages({
      status: status || "all",
      user_type: user_type || "all",
    });

    return NextResponse.json(messages, { status: 200 });
  } catch (error) {
    console.error("Error fetching contact messages:", error);
    return NextResponse.json(
      { message: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}
