import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-secret-key";

export type TokenPayload = {
  id: number;
  name: string;
  email: string;
};

export async function getCurrentUser(): Promise<TokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    const user = jwt.verify(token, JWT_SECRET) as TokenPayload;
    return user;
  } catch {
    return null;
  }
}
