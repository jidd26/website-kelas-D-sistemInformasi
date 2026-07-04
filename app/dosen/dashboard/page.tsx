"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import QRCode from "react-qr-code";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { FiBell, FiClock, FiMapPin, FiRefreshCw, FiDownload, FiLogOut } from "react-icons/fi";


const EXPIRE_SECONDS = 30;
const TOTAL_PERTEMUAN = 16;


export default function DashboardDosen() {
  const router = useRouter();
  const pathname = usePathname();
  const [qr, setQr] = useState("");
  const [countdown, setCountdown] = useState(EXPIRE_SECONDS);
  const [info, setInfo] = useState<any>(null);
  const [list, setList] = useState<any[]>([]);
  const [dosen, setDosen] = useState<any>(null);
  const [loadingQR, setLoadingQR] = useState(false);
  const [error, setError] = useState("");

  const countdownRef = useRef<NodeJS.Timeout | null>(null);
  const autoRefreshRef = useRef<NodeJS.Timeout | null>(null);

  // ==============================
  // INIT DOSEN
  // ==============================
  useEffect(() => {
    try {
      const saved = localStorage.getItem("dosen");
      if (!saved) {
        router.push("/auth");
        return;
      }
      const parsed = JSON.parse(saved);
      if (!parsed?.id) {
        router.push("/auth");
        return;
      }
      setDosen(parsed);
    } catch {
      router.push("/auth");
    }
  }, []);

  // ==============================
  // LOAD QR
  // ==============================
  const loadQR = async (dosenData = dosen) => {
    if (!dosenData) return;

    clearInterval(countdownRef.current!);
    clearTimeout(autoRefreshRef.current!);

    setLoadingQR(true);
    setError("");

    try {
      const res = await fetch(`/api/qr/generate?dosenId=${dosenData.id}`, {
        cache: "no-store",
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message ?? "Gagal generate QR");
        return;
      }

      const data = await res.json();

      if (!data?.qrData) {
        setError("Response QR tidak valid");
        return;
      }

      const parsed = JSON.parse(data.qrData);
      if (!parsed.sessionId) {
        setError("QR tidak punya sessionId");
        return;
      }

      setQr(data.qrData);
      setCountdown(EXPIRE_SECONDS);

      countdownRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      autoRefreshRef.current = setTimeout(() => {
        loadQR(dosenData);
      }, EXPIRE_SECONDS * 1000);

    } catch (err) {
      console.error("QR ERROR:", err);
      setError("Gagal generate QR, cek koneksi");
    } finally {
      setLoadingQR(false);
    }
  };

  // ==============================
  // LOAD SESSION
  // ==============================
  const loadSession = async () => {
    try {
      const res = await fetch("/api/session/active", { cache: "no-store" });
      const data = await res.json();
      setInfo(data.activeClass || null);
    } catch (e) {
      console.error("SESSION ERROR:", e);
    }
  };

  // ==============================
  // LOAD ABSEN
  // ==============================
  const loadList = async (dosenData = dosen) => {
    if (!dosenData) return;
    try {
      const res = await fetch(`/api/absen/list?dosenId=${dosenData.id}`, {
        cache: "no-store",
      });
      const data = await res.json();
      setList(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("LIST ERROR:", e);
      setList([]);
    }
  };

  // ==============================
  // AUTO LOAD
  // ==============================
  useEffect(() => {
    if (!dosen) return;

    loadQR(dosen);
    loadSession();
    loadList(dosen);

    const interval = setInterval(() => {
      loadSession();
      loadList(dosen);
    }, 30000);

    return () => {
      clearInterval(interval);
      clearInterval(countdownRef.current!);
      clearTimeout(autoRefreshRef.current!);
    };
  }, [dosen]);

  // ==============================
  // GROUP DATA
  // ==============================
  const grouped: Record<string, number> = {};
  list.forEach((item) => {
    const nama = item.mahasiswa?.nama || "Unknown";
    grouped[nama] = (grouped[nama] || 0) + 1;
  });

  const chartData = Object.keys(grouped).map((nama) => ({
    nama,
    hadir: grouped[nama],
  }));

  const nilaiData = Object.keys(grouped).map((nama) => {
    const hadir = grouped[nama];
    const persen = Math.round((hadir / TOTAL_PERTEMUAN) * 100);
    const status = persen >= 75 ? "LULUS" : persen >= 50 ? "REMEDIAL" : "GAGAL";
    return { nama, hadir, persen, status };
  });

  // ==============================
  // EXPORT PDF
  // ==============================
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text("Laporan Absensi Mahasiswa", 14, 15);
    doc.setFontSize(10);
    doc.text(`Dosen: ${dosen?.nama ?? "-"}`, 14, 22);
    doc.text(`Matkul: ${dosen?.matkul ?? "-"}`, 14, 28);

    autoTable(doc, {
      startY: 35,
      head: [["Nama", "Hadir", "Persentase", "Status"]],
      body: nilaiData.map((item) => [
        item.nama,
        `${item.hadir} / ${TOTAL_PERTEMUAN}`,
        `${item.persen}%`,
        item.status,
      ]),
      styles: { fontSize: 10 },
      headStyles: { fillColor: [30, 30, 30] },
    });

    doc.save(`absensi_${dosen?.nama ?? "dosen"}.pdf`);
  };

  // ==============================
  // LOGOUT
  // ==============================
  const handleLogout = () => {
    localStorage.removeItem("dosen");
    router.push("/api/auth");
  };

  // Helper inisial avatar
  const getInitials = (nama: string) =>
    nama?.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase() || "D";

  const scannedCount = list.length;
  const capacity = 29; 
  const capacityPersen = Math.round((scannedCount / capacity) * 100);

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      <div className="max-w-md mx-auto px-5 pt-10 pb-28 space-y-5">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1a1a2e] flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {getInitials(dosen?.nama || "")}
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-[#1a1a2e]">{dosen?.nama || "Dosen"}</p>
              <p className="text-xs text-gray-400">{dosen?.nid || ""}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm">
              <FiBell className="text-[#1a1a2e] text-base" />
            </button>
            <button
              onClick={handleLogout}
              className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm"
            >
              <FiLogOut className="text-red-400 text-base" />
            </button>
          </div>
        </div>

        {/* TITLE */}
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a2e]">Dasbor Dosen</h1>
          <p className="text-sm text-gray-400">Welcome back, {dosen?.nama}</p>
          <p className="text-xs text-gray-400">{dosen?.matkul}</p>
        </div>

        {/* CARD KEHADIRAN KELAS SAAT INI */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-[#1a1a2e]">Kehadiran Kelas Saat Ini</p>
            <span className="flex items-center gap-1 text-[10px] font-bold bg-[#e8f5e9] text-[#2e7d32] px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32] animate-pulse inline-block" />
              LIVE
            </span>
          </div>

          {info ? (
            <p className="text-xs text-gray-400">
              Sesi: {info.pertemuan} | {info.time}
            </p>
          ) : (
            <p className="text-xs text-gray-400">Tidak ada sesi aktif</p>
          )}

          {/* BIG NUMBER */}
          <div>
            <p className="text-5xl font-extrabold text-[#1a1a2e]">{scannedCount}</p>
            <p className="text-xs text-gray-400 mt-1">Mahasiswa sudah scan QR</p>
          </div>

          {/* PROGRESS BAR */}
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Capacity ({capacity})</span>
              <span>{capacityPersen}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className="bg-[#c6ef45] h-2 rounded-full transition-all duration-500"
                style={{ width: `${capacityPersen}%` }}
              />
            </div>
          </div>

          {/* GRID INFO */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Radius GPS", value: "15 Meter" },
              { label: "Waktu Tersisa", value: `${countdown}s` },
              { label: "Terlambat", value: "04" },
              { label: "Verifikasi Manual", value: "2" },
            ].map((item) => (
              <div key={item.label} className="bg-[#F4F6F9] rounded-xl p-3">
                <p className="text-[10px] text-gray-400 uppercase tracking-wide">{item.label}</p>
                <p className="text-sm font-bold text-[#1a1a2e] mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CARD QR CODE */}
        <div className="bg-[#1a1a2e] rounded-2xl p-5 space-y-4">
          <p className="text-sm font-bold text-white text-center">Buat Kode QR Kelas</p>

          <div className="flex justify-center">
            <div className="bg-white rounded-2xl p-4">
              {loadingQR ? (
                <div className="w-[160px] h-[160px] flex items-center justify-center">
                  <p className="text-xs text-gray-400">Loading...</p>
                </div>
              ) : qr ? (
                <QRCode value={qr} size={160} />
              ) : (
                <div className="w-[160px] h-[160px] flex items-center justify-center">
                  <p className="text-xs text-gray-400 text-center">QR belum digenerate</p>
                </div>
              )}
            </div>
          </div>

          {/* COUNTDOWN BAR */}
          {qr && (
            <div>
              <div className="w-full bg-white/10 rounded-full h-1.5">
                <div
                  className="h-1.5 rounded-full transition-all duration-1000"
                  style={{
                    width: `${(countdown / EXPIRE_SECONDS) * 100}%`,
                    background: countdown > 10 ? "#c6ef45" : "#ef4444",
                  }}
                />
              </div>
              <p className="text-xs text-center mt-2 text-gray-400">
                Expire dalam{" "}
                <span className={countdown <= 10 ? "text-red-400 font-bold" : "text-[#c6ef45] font-bold"}>
                  {countdown}s
                </span>
              </p>
            </div>
          )}

          {error && (
            <p className="text-xs text-red-400 text-center">{error}</p>
          )}

          <p className="text-xs text-gray-400 text-center">
            Siswa memindai kode ini untuk menandai kehadiran melalui verifikasi GPS.
          </p>

          <button
            onClick={() => loadQR()}
            disabled={loadingQR}
            className="w-full flex items-center justify-center gap-2 bg-[#c6ef45] hover:bg-[#d4f55a] text-[#1a1a2e] font-bold text-sm py-3 rounded-xl transition active:scale-95 disabled:opacity-60"
          >
            <FiRefreshCw className={`text-base ${loadingQR ? "animate-spin" : ""}`} />
            {loadingQR ? "Loading..." : "Refresh Code"}
          </button>
        </div>

        {/* CARD KINERJA ABSEN SISWA */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-[#1a1a2e]">Kinerja Absen Siswa</p>
            <button className="text-gray-400 text-lg">···</button>
          </div>

          {nilaiData.length === 0 ? (
            <p className="text-xs text-gray-400">Belum ada data absen</p>
          ) : (
            <div className="space-y-2">
              {nilaiData.slice(0, 5).map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F4F6F9] transition">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${
                    item.status === "LULUS" ? "bg-[#1a1a2e]" :
                    item.status === "REMEDIAL" ? "bg-orange-400" : "bg-red-400"
                  }`}>
                    {getInitials(item.nama)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#1a1a2e]">{item.nama}</p>
                    <p className="text-xs text-gray-400">Kehadiran • {item.persen}%</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.status === "LULUS" ? "bg-[#e8f5e9] text-[#2e7d32]" :
                    item.status === "REMEDIAL" ? "bg-orange-50 text-orange-500" :
                    "bg-red-50 text-red-500"
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          <button className="w-full text-xs font-bold text-[#1a1a2e] tracking-widest uppercase py-2 border-t border-gray-100 mt-2">
            Lihat Semua Analisis Siswa
          </button>
        </div>

        {/* GRAFIK */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
          <p className="text-sm font-bold text-[#1a1a2e]">Grafik Kehadiran</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="nama" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="hadir" fill="#1a1a2e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* CARD PROTOKOL LOKASI */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-[#1a1a2e]">Protokol Lokasi</p>
            <span className="w-5 h-5 rounded-full bg-[#e8f5e9] flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-[#2e7d32]" />
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#c6ef45]/20 flex items-center justify-center shrink-0">
              <FiMapPin className="text-[#1a1a2e] text-base" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1a1a2e]">
                {info?.room || "Lantai 6 Wing C-607"}
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide">GPS Enforcement Active</p>
            </div>
          </div>
        </div>

        {/* CARD QUICK SYNC / EXPORT PDF */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-[#1a1a2e]">Quick Sync</p>
            <span className="text-[10px] text-gray-400 uppercase tracking-wide">LMS Upload Progress</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div className="bg-[#1a1a2e] h-1.5 rounded-full" style={{ width: "75%" }} />
          </div>
          <button
            onClick={exportPDF}
            className="w-full flex items-center justify-center gap-2 border border-[#1a1a2e] text-[#1a1a2e] font-semibold text-sm py-3 rounded-xl transition hover:bg-[#1a1a2e] hover:text-white active:scale-95"
          >
            <FiDownload className="text-base" />
            Export PDF
          </button>
        </div>

      </div>

  


    </div>
  );
}