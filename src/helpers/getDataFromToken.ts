import { NextRequest } from "next/server";
import { jwtVerify, errors } from "jose";

export async function getDataFromToken(request: NextRequest) {
  const token = request.cookies.get("token")?.value || "";
  if (!token) {
    throw new Error("No token found");
  }

  try {
    const secret = new TextEncoder().encode(process.env.TOKEN_SECRET);
    const { payload } = await jwtVerify(token, secret);
    return payload.id as string;
  } catch (error: any) {
    if (error instanceof errors.JWTExpired) {
      throw new Error("Token has expired");
    }
    throw new Error("Invalid token");
  }
}
