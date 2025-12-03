import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decrypt} from "../../../../lib/utils/src/helpers/session"; 
import type { User } from "@utils/types";

export async function getSessionUser(): Promise<User> {
  const sessionCookie = (await cookies()).get("session")?.value;

  if (!sessionCookie) {
    redirect("/auth/sign-in"); 
  }

  const skey = process.env.SESSION_SECRET;
  if (!skey) {
    console.error("SESSION_SECRET is not set in environment variables.");
    redirect("/auth/sign-in");
  }

  try {
   
    const decryptedPayload = await decrypt(sessionCookie as string, skey as string);

    return decryptedPayload as User;
  } catch (error) {

    console.error("Failed to validate session:", error);
    redirect("/auth/sign-in");
  }
}