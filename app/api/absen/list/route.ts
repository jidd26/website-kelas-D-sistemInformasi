import { prisma } from "@/lib/prisma";

export async function GET() {
  const data = await prisma.absen.findMany({
    include: {
      mahasiswa: true,
      pertemuan: true,
    },
    orderBy: { waktu: "desc" },
  });

  

  return Response.json(data);
}