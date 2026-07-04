import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { nid, password } = await req.json();

    // 🔍 cari dosen berdasarkan NID
    const dosen = await prisma.dosen.findUnique({
      where: { nid },
    });

    // ❌ kalau tidak ketemu
    if (!dosen) {
      return Response.json(
        { message: "NID tidak ditemukan" },
        { status: 404 }
      );
    }

    // ❌ cek password
    if (dosen.password !== password) {
      return Response.json(
        { message: "Password salah" },
        { status: 401 }
      );
    }

    // ✅ sukses login
    return Response.json({
      message: "Login sukses",
      dosen: {
        id: dosen.id,
        nama: dosen.nama,
        nid: dosen.nid,
        matkul: dosen.matkul,
      },
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}