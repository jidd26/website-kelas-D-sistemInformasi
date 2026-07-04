import { NextResponse } from "next/server";

const EXPIRE_SECONDS = 30;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const dosenId = searchParams.get("dosenId");
    const matkulId = searchParams.get("matkulId");
    const pertemuan = searchParams.get("pertemuan");

    // Validasi dosenId wajib ada & harus angka
    if (!dosenId || isNaN(Number(dosenId))) {
      return NextResponse.json(
        { message: "dosenId tidak valid" },
        { status: 400 }
      );
    }

    const now = Date.now(); // ← fix: bukan [Date.now](http://...)

    const payload = {
      matkulId: matkulId ? Number(matkulId) : 1,
      pertemuan: pertemuan ? Number(pertemuan) : 1,
      dosenId: Number(dosenId),
      createdAt: now,
      expiredAt: now + EXPIRE_SECONDS * 1000,
      sessionId: crypto.randomUUID(), // ← wajib ada, scan page validasi ini
    };

    return NextResponse.json({
      qrData: JSON.stringify(payload),
      expiredAt: payload.expiredAt, // ← expose ke client biar bisa countdown
    });

  } catch (e) {
    console.error("generate-qr error:", e);

    // ← fix: catch juga harus punya sessionId
    const now = Date.now();
    return NextResponse.json(
      {
        message: "Terjadi kesalahan server",
      },
      { status: 500 }
    );
  }
}