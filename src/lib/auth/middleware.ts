import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
import type { JwtPayload } from "@/types";

export async function authenticateRequest(): Promise<JwtPayload> {
  const cookieStore = await cookies();
  const tokenCookie = cookieStore.get("token");

  if (!tokenCookie?.value) {
    throw new Error("Authentication required");
  }

  try {
    const payload = verifyToken(tokenCookie.value);
    return payload;
  } catch {
    throw new Error("Invalid or expired token");
  }
}
