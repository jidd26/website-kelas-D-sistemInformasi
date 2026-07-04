"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { FiBell, FiClock, FiMapPin, FiLogOut } from "react-icons/fi";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { BsShieldCheck } from "react-icons/bs";
import jadwal from "../../data/jadwal.json";

const MapView = dynamic(() => import("../../components/MapView"), { ssr: false });

const TOTAL_PERTEMUAN = 16;

// Cek apakah jam sekarang masuk dalam range waktu matkul
const isActiveNow = (time: string): boolean => {
  const now = new Date();
  const [start, end] = time.split(" - ");
  const [startH, startM] = start.split(":").map(Number);
  const [endH, endM] = end.split(":").map(Number);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  return nowMinutes >= startMinutes && nowMinutes <= endMinutes;
};

export default function MahasiswaDashboard() {
  const router = useRouter();
  const [mahasiswa, setMahasiswa] = useState<any>(null);
  const [activeClass, setActiveClass] = useState<any>(null);
  const [todayClasses, setTodayClasses] = useState<any[]>([]);
  const [absenData, setAbsenData] = useState<any[]>([]);
  const [showGPSPrompt, setShowGPSPrompt] = useState(false);
  const [gpsActive, setGpsActive] = useState(false);
  const [loadingGPS, setLoadingGPS] = useState(false);

  // INIT MAHASISWA
  useEffect(() => {
    try {
      const saved = localStorage.getItem("mahasiswa");
      if (!saved) { router.push("/auth"); return; }
      const parsed = JSON.parse(saved);
      if (!parsed?.id) { router.push("/auth"); return; }
      setMahasiswa(parsed);
    } catch {
      router.push("/auth");
    }
  }, []);

  // HITUNG KELAS HARI INI
  useEffect(() => {
    const hariIni = new Date().toLocaleDateString("en-US", { weekday: "long" });
    const dayData = jadwal.find((d) => d.day === hariIni);
    const schedules = dayData?.schedule || [];
    setTodayClasses(schedules);

    // Cari matkul yang sedang aktif berdasarkan jam
    const active = schedules.find((s) => isActiveNow(s.time));
    setActiveClass(active || null);
  }, []);

  // FETCH ABSEN
  useEffect(() => {
    if (!mahasiswa) return;
    const fetchAbsen = async () => {
      try {
        const res = await fetch(`/api/absen/list?mahasiswaId=${mahasiswa.id}`);
        const data = await res.json();
        setAbsenData(Array.isArray(data) ? data : []);
      } catch {
        setAbsenData([]);
      }
    };
    fetchAbsen();
  }, [mahasiswa]);

  // HITUNG STATS
  const totalHadir = absenData.length;
  const totalTidakHadir = TOTAL_PERTEMUAN - totalHadir;
  const persenKehadiran = Math.round((totalHadir / TOTAL_PERTEMUAN) * 100);

  // ACTIVE GPS
  const handleActiveGPS = () => {
    setShowGPSPrompt(true);
  };

  const confirmGPS = () => {
    setLoadingGPS(true);
    setShowGPSPrompt(false);
    navigator.geolocation.getCurrentPosition(
      () => {
        setGpsActive(true);
        setLoadingGPS(false);
      },
      () => {
        setLoadingGPS(false);
      },
      { timeout: 10000 }
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("mahasiswa");
    router.push("/api/auth");
  };

  const getInitials = (nama: string) =>
    nama?.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase() || "M";

  // Radius lingkaran kehadiran
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (persenKehadiran / 100) * circumference;

  if (!mahasiswa) return null;

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      <div className="max-w-md mx-auto px-5 pt-10 pb-28 space-y-5">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1a1a2e] flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {getInitials(mahasiswa.nama)}
              </span>
            </div>
            <p className="text-sm font-bold text-[#1a1a2e]">{mahasiswa.nama}</p>
          </div>
          <div className="flex items-center gap-2">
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

        {/* GREETING */}
        <div>
          <h1 className="text-3xl font-extrabold text-[#1a1a2e] leading-tight">
            Welcome back,<br />
            {mahasiswa.nama.split(" ")[0]}.
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {todayClasses.length > 0
              ? `Kamu memiliki ${todayClasses.length} kelas hari ini.`
              : "Tidak ada kelas hari ini."}
          </p>
        </div>

        {/* CARD LIVE NOW */}
        {activeClass ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-4 relative overflow-hidden"
          >
            {/* BG ICON */}
            <div className="absolute right-4 top-4 opacity-5">
              <MdOutlineQrCodeScanner className="text-[#1a1a2e] text-8xl" />
            </div>

            {/* LIVE BADGE */}
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold bg-[#c6ef45] text-[#1a1a2e] px-3 py-1 rounded-full uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a2e] animate-pulse" />
              Live Now
            </span>

            {/* NAMA MATKUL */}
            <h2 className="text-2xl font-extrabold text-[#1a1a2e] leading-tight">
              {activeClass.subject}
            </h2>

            {/* INFO */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FiClock className="shrink-0 text-gray-400" />
                <span>{activeClass.time}</span>
              </div>
              {activeClass.room && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FiMapPin className="shrink-0 text-gray-400" />
                  <span>{activeClass.room}</span>
                </div>
              )}
            </div>

            {/* BUTTONS */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => router.push("/mahasiswa/scan")}
                className="flex items-center justify-center gap-2 bg-[#1a1a2e] text-white font-semibold text-sm py-3 rounded-xl transition active:scale-95"
              >
                <MdOutlineQrCodeScanner className="text-lg" />
                Scan Disini
              </button>
              <button
                onClick={() => router.push("/jadwal")}
                className="flex items-center justify-center gap-2 bg-[#F4F6F9] text-[#1a1a2e] font-semibold text-sm py-3 rounded-xl transition active:scale-95"
              >
                Lihat Detail
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
            <p className="text-sm text-gray-400 text-center">
              Tidak ada kelas yang sedang berlangsung
            </p>
          </div>
        )}

        {/* CARD TINGKAT KEHADIRAN */}
        <div className="bg-[#1a1a2e] rounded-2xl p-5 space-y-4">
          <p className="text-xs font-bold tracking-widest uppercase text-gray-400 text-center">
            Tingkat Kehadiran
          </p>

          {/* CIRCLE PROGRESS */}
          <div className="flex justify-center">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                {/* BG CIRCLE */}
                <circle
                  cx="50" cy="50" r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="8"
                />
                {/* PROGRESS CIRCLE */}
                <circle
                  cx="50" cy="50" r={radius}
                  fill="none"
                  stroke="#c6ef45"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: "stroke-dashoffset 1s ease" }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-3xl font-extrabold text-white">{persenKehadiran}%</p>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center">
              <p className="text-xs text-gray-400 uppercase tracking-wide">Jumlah Pertemuan</p>
              <p className="text-2xl font-extrabold text-white mt-1">{totalHadir} Kali</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-400 uppercase tracking-wide">Jumlah Tidak Hadir</p>
              <p className="text-2xl font-extrabold text-white mt-1">{totalTidakHadir} Hari</p>
            </div>
          </div>
        </div>

        {/* CARD NAVIGASI KAMPUS */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4">
            <h3 className="text-base font-bold text-[#1a1a2e]">Navigasi Kampus</h3>
            <p className="text-xs text-gray-400 mt-0.5">Jl. Lintas Jambi-Muara Bulian KM. 16</p>
          </div>

          {/* MAP */}
          <div className="h-52 relative">
            <MapView />

            {/* ACTIVE GPS BUTTON */}
            <button
              onClick={handleActiveGPS}
              className={`absolute bottom-3 right-3 z-[999] flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold shadow-lg transition active:scale-95 ${
                gpsActive
                  ? "bg-[#c6ef45] text-[#1a1a2e]"
                  : "bg-white text-[#1a1a2e] border border-gray-200"
              }`}
            >
              <BsShieldCheck className="text-base" />
              {loadingGPS ? "Memuat..." : gpsActive ? "GPS Aktif" : "Active GPS"}
            </button>
          </div>
        </div>

      </div>

      {/* GPS PERMISSION POPUP */}
      <AnimatePresence>
        {showGPSPrompt && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGPSPrompt(false)}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-50 flex justify-center px-4 pb-8"
            >
              <div className="w-full max-w-md bg-white rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#F4F6F9] flex items-center justify-center">
                    <BsShieldCheck className="text-[#1a1a2e] text-2xl" />
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-extrabold text-[#1a1a2e]">Aktifkan GPS</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    Aplikasi membutuhkan akses lokasi untuk memverifikasi kehadiran kamu di dalam area kampus.
                  </p>
                </div>
                <button
                  onClick={confirmGPS}
                  className="w-full bg-[#1a1a2e] text-white font-semibold py-4 rounded-2xl transition active:scale-95 text-sm"
                >
                  Izinkan Akses Lokasi
                </button>
                <button
                  onClick={() => setShowGPSPrompt(false)}
                  className="w-full border border-gray-200 text-gray-400 font-semibold py-3 rounded-2xl transition active:scale-95 text-sm"
                >
                  Nanti Saja
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}