import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

type TokenPayload = {
  sub: string;
};

export function getUser(req: NextRequest) {
  const authHeader = req.headers.get("authorization");

  if (!authHeader) return null;

  const [, token] = authHeader.split(" ");

  if (!token) return null;

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as TokenPayload;

    return { id: decoded.sub };
  } catch {
    return null;
  }
}
