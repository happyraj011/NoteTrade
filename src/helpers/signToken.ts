import { SignJWT } from "jose";

export async function signToken(payload: { id: string; username: string; email: string }) {
  const secret = new TextEncoder().encode(process.env.TOKEN_SECRET);
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(secret);
}
