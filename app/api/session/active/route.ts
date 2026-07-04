import { prisma } from "@/lib/prisma";
import jadwal from "@/app/data/jadwal.json";

export async function GET() {
  const matkul = await prisma.matkul.findFirst();
  if (!matkul) {
    return Response.json({ activeClass: null });
  }

  const start = new Date(matkul.tanggalMulai);
  const now = new Date();
  const diffTime = now.getTime() - start.getTime();
  const diffWeek = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7)) + 1;
  const pertemuan = Math.min(diffWeek, 16);

  // Cari jadwal hari ini yang cocok dengan nama matkul
  const hariIni = now.toLocaleDateString("en-US", { weekday: "long" });
  const jadwalHariIni = jadwal.find((d) => d.day === hariIni);
  const sesiHariIni = jadwalHariIni?.schedule.find(
    (s) => s.subject.toLowerCase().includes(matkul.nama.toLowerCase()) ||
           matkul.nama.toLowerCase().includes(s.subject.toLowerCase())
  );

  return Response.json({
    activeClass: {
      matkulId: matkul.id,
      nama: matkul.nama,
      pertemuan,
      time: sesiHariIni?.time || null,
      room: sesiHariIni?.room || null,
      lecturer: sesiHariIni?.lecturer || null,
    },
  });
}