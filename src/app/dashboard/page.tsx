import { getServerSession } from "next-auth";
import { prisma } from "@/libs/prisma";
import PetshopDashboard from "./PetshopDashboard"
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession();
  if (!session) redirect("/");

  const pets = await prisma.animal.findMany({
    include: { user: true },
    orderBy: { createdAt: 'desc' }
  });

  const safePets = JSON.parse(JSON.stringify(pets));

  return <PetshopDashboard initialPets={safePets} />;
}