import { prisma } from "@/lib/prisma";

// ==============================
// 🔥 FUNGSI HITUNG JARAK (GPS)
// ==============================
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) *
      Math.cos(φ2) *
      Math.sin(Δλ / 2) *
      Math.sin(Δλ / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

export async function POST(req: Request) {
  try {
    let body: any;

    // ==============================
    // 🔥 AMANIN JSON PARSE
    // ==============================
    try {
      body = await req.json();
    } catch {
      return Response.json(
        { message: "Request tidak valid" },
        { status: 400 }
      );
    }

    const now = Date.now();

    // ==============================
    // 🔥 VALIDASI FIELD WAJIB
    // ==============================
    if (
      !body.mahasiswaId ||
      !body.sessionId ||
      !body.expiredAt
    ) {
      return Response.json(
        { message: "Data tidak lengkap" },
        { status: 400 }
      );
    }

    // ==============================
    // 🔥 VALIDASI EXPIRE QR
    // ==============================
    if (now > body.expiredAt) {
      return Response.json(
        { message: "QR sudah kadaluarsa" },
        { status: 400 }
      );
    }

    // ==============================
    // 🔥 VALIDASI GPS
    // ==============================
    if (!body.latitude || !body.longitude) {
      return Response.json(
        { message: "Lokasi tidak ditemukan" },
        { status: 400 }
      );
    }

    // 🔥 GANTI DENGAN KOORDINAT KAMPUS KAMU
    const CAMPUS_LAT = -1.6064595279808758;
    const CAMPUS_LNG = 103.50868104828861;
    const MAX_DISTANCE = 400; // meter

    const distance = getDistance(
      body.latitude,
      body.longitude,
      CAMPUS_LAT,
      CAMPUS_LNG
    );

    console.log("Jarak user:", distance);

    if (distance > MAX_DISTANCE) {
      return Response.json(
        { message: "Diluar area kampus" },
        { status: 400 }
      );
    }

    // ==============================
    // 🔥 CEK DUPLIKAT (ANTI SPAM)
    // ==============================
    const existing = await prisma.absen.findFirst({
      where: {
        mahasiswaId: body.mahasiswaId,
        sessionId: body.sessionId,
      },
    });

    if (existing) {
      return Response.json(
        { message: "Sudah absen di sesi ini" },
        { status: 400 }
      );
    }

    // ==============================
    // 🔥 SIMPAN ABSEN
    // ==============================
    const absen = await prisma.absen.create({
      data: {
        mahasiswaId: body.mahasiswaId,
        dosenId: body.dosenId || null,
        sessionId: body.sessionId,
        status: "hadir",
      },
    });

    return Response.json({
      message: "Absensi berhasil",
      data: absen,
    });
  } catch (err) {
    console.error(err);

    return Response.json(
      { message: "Terjadi error server" },
      { status: 500 }
    );
  }
}