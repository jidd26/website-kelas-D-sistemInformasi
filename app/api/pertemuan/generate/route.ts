import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { matkulId } = await req.json();

  // cek sudah ada belum
  const exist = await prisma.pertemuan.findFirst({
    where: { matkulId },
  });

  if (exist) {
    return Response.json({ message: "Pertemuan sudah ada" });
  }

  // generate 1–16
  const data = [];

  for (let i = 1; i <= 16; i++) {
    data.push({
      pertemuan: i,
      matkulId,
    });
  }

  await prisma.pertemuan.createMany({
    data,
  });

  return Response.json({
    message: "16 pertemuan berhasil dibuat",
  });
}