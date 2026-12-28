import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth";

/** The company that is signed in, or null. Never trust a company_id sent by the browser. */
export async function getSessionCompanyId(): Promise<string | null> {
  const session = await getServerSession(authConfig);
  return session?.user.role_id === 4 ? session.user.company_id ?? null : null;
}

export async function getSessionUserId(): Promise<number | null> {
  const session = await getServerSession(authConfig);
  return session?.user.user_id ?? null;
}
