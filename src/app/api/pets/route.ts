import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getUser } from "@/src/lib/get-user";

export async function POST(req: NextRequest) {
  const user = await getUser(req);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, type, age } = await req.json();

  if (!name || !type || age === undefined) {
    return NextResponse.json(
      { error: "name, type and age are required" },
      { status: 400 }
    );
  }

  const pet = await prisma.pet.create({
    data: {
      name,
      type,
      age,
      ownerId: user.id,
    },
  });

  return NextResponse.json(pet, { status: 201 });
}
