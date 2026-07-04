import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { nim, password } = await req.json();

  const user = await prisma.mahasiswa.findUnique({
    where: { nim },
  });

  if (!user) {
    return Response.json(
      { message: "NIM tidak ditemukan" },
      { status: 404 }
    );
  }

  if (user.password !== password) {
    return Response.json(
      { message: "Password salah" },
      { status: 401 }
    );
  }

  return Response.json({
    message: "Login sukses",
    user: {
      id: user.id,
      nama: user.nama,
      nim: user.nim,
    },
  });
}