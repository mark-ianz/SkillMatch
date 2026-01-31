import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";
import { db } from "@/lib/db";
import { RowDataPacket } from "mysql2";
import { ContactUserType } from "@/types/contact.types";

interface PrefillData {
  name: string;
  email: string;
  phone_number: string;
  user_type: ContactUserType;
}

// GET - Fetch user data for contact form prefill
export async function GET() {
  try {
    const session = await getServerSession(authConfig);

    if (!session?.user) {
      // Return guest data for unauthenticated users
      return NextResponse.json({
        name: "",
        email: "",
        phone_number: "",
        user_type: "guest" as ContactUserType,
      } satisfies PrefillData);
    }

    const { user_id, company_id, role_id } = session.user;

    // role_id 3 = Applicant, role_id 4 = Company
    if (role_id === 3 && user_id) {
      // Fetch applicant data
      const [rows] = await db.query<RowDataPacket[]>(
        `SELECT 
          CONCAT(u.first_name, ' ', u.last_name) as name,
          a.email,
          u.phone_number
        FROM user u
        INNER JOIN account a ON u.user_id = a.user_id
        WHERE u.user_id = ?`,
        [user_id]
      );

      if (rows.length > 0) {
        return NextResponse.json({
          name: rows[0].name || "",
          email: rows[0].email || "",
          phone_number: rows[0].phone_number || "",
          user_type: "applicant" as ContactUserType,
        } satisfies PrefillData);
      }
    } else if (role_id === 4 && company_id) {
      // Fetch company data
      const [rows] = await db.query<RowDataPacket[]>(
        `SELECT 
          c.company_name as name,
          c.company_email as email,
          c.phone_number
        FROM company c
        WHERE c.company_id = ?`,
        [company_id]
      );

      if (rows.length > 0) {
        return NextResponse.json({
          name: rows[0].name || "",
          email: rows[0].email || "",
          phone_number: rows[0].phone_number || "",
          user_type: "company" as ContactUserType,
        } satisfies PrefillData);
      }
    }

    // Fallback for authenticated users without profile data
    return NextResponse.json({
      name: session.user.name || "",
      email: "",
      phone_number: "",
      user_type: "guest" as ContactUserType,
    } satisfies PrefillData);
  } catch (error) {
    console.error("Error fetching contact prefill data:", error);
    return NextResponse.json(
      { message: "Failed to fetch prefill data" },
      { status: 500 }
    );
  }
}
