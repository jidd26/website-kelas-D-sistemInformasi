"use client";

import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiClock, FiMapPin, FiRefreshCw, FiLogOut } from "react-icons/fi";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { useSound } from "../../hooks/useSound";
import { BsShieldCheck } from "react-icons/bs";

export default function ScanPage() {
  const router = useRouter();
  const { play } = useSound();
  const qrRef = useRef<Html5Qrcode | null>(null);
  const scannerStarted = useRef(false);
  const userRef = useRef<any>(null);

  const [cameraId, setCameraId] = useState<string | null>(null);
  const [status, setStatus] = useState<string>("");
  const [statusType, setStatusType] = useState<"idle" | "success" | "error" | "loading">("idle");
  const [mahasiswa, setMahasiswa] = useState<any>(null);
  const [activeSession, setActiveSession] = useState<any>(null);

  useEffect(() => {
    let u: any = {};
    try {
      u = JSON.parse(localStorage.getItem("mahasiswa") || "{}");
    } catch {}

    if (!u.id) {
      router.push("/auth");
      return;
    }

    userRef.current = u;
    setMahasiswa(u);
    fetchSession();
    initCamera();

    return () => {
      stopScanner();
    };
  }, []);

  const fetchSession = async () => {
    try {
      const res = await fetch("/api/session/active", { cache: "no-store" });
      const data = await res.json();
      setActiveSession(data.activeClass || null);
    } catch {}
  };

  const initCamera = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true });

      const devices = await navigator.mediaDevices.enumerateDevices();
      const cams = devices.filter((d) => d.kind === "videoinput");

      if (cams.length === 0) {
        setStatus("Kamera tidak ditemukan");
        setStatusType("error");
        return;
      }

      const backCam =
        cams.find((c) => /back|rear|environment/i.test(c.label)) ??
        cams[cams.length - 1];

      setCameraId(backCam.deviceId);
      startScanner(backCam.deviceId);
    } catch (err) {
      console.error("camera error", err);
      setStatus("Gagal akses kamera");
      setStatusType("error");
    }
  };

  const startScanner = async (deviceId: string) => {
    if (scannerStarted.current) return;
    scannerStarted.current = true;

    try {
      const qr = new Html5Qrcode("reader");
      qrRef.current = qr;

      await qr.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: 250 },
        async (decodedText) => {
          await stopScanner();

          let parsed: any;
          try {
            parsed = JSON.parse(decodedText);
          } catch {
            setStatus("QR tidak valid");
            setStatusType("error");
            restartScanner(deviceId);
            return;
          }

          if (!parsed.sessionId || !parsed.expiredAt) {
            setStatus("QR rusak / tidak sesuai");
            setStatusType("error");
            restartScanner(deviceId);
            return;
          }

          if (Date.now() > parsed.expiredAt) {
            setStatus("QR sudah expired");
            setStatusType("error");
            restartScanner(deviceId);
            return;
          }

          setStatus("Mengambil lokasi...");
          setStatusType("loading");

          const currentUser = userRef.current;

          navigator.geolocation.getCurrentPosition(
            async (pos) => {
              try {
                const res = await fetch("/api/absen", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    mahasiswaId: currentUser.id,
                    sessionId: parsed.sessionId,
                    expiredAt: parsed.expiredAt,
                    latitude: pos.coords.latitude,
                    longitude: pos.coords.longitude,
                  }),
                });

                const data = await res.json();

                if (!res.ok) {
                  setStatus(data.message);
                  setStatusType("error");
                  restartScanner(deviceId);
                  return;
                }

                setStatus("Absensi berhasil!");
                setStatusType("success");
                play("success");
              } catch {
                setStatus("Gagal kirim absensi");
                setStatusType("error");
                play("error");
                restartScanner(deviceId);
              }
            },
            (err) => {
              console.error("geolocation error", err);
              setStatus("Gagal ambil lokasi. Izinkan akses GPS.");
              setStatusType("error");
              play("error");
              restartScanner(deviceId);
            },
            { timeout: 10000 }
          );
        },
        (errorMessage) => {
          console.warn("QR scan error:", errorMessage);
        }
      );
    } catch (err) {
      console.error("scanner error", err);
      setStatus("Gagal start scanner");
      setStatusType("error");
      scannerStarted.current = false;
      play("error");
    }
  };

  const stopScanner = async () => {
    try {
      if (qrRef.current) {
        await qrRef.current.stop();
        qrRef.current.clear();
        qrRef.current = null;
      }
    } catch {}
    scannerStarted.current = false;
  };

  const restartScanner = (deviceId: string) => {
    setTimeout(() => {
      startScanner(deviceId);
    }, 2000);
  };

  const switchCamera = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cams = devices.filter((d) => d.kind === "videoinput");

      if (cams.length < 2) {
        setStatus("Hanya ada 1 kamera");
        setStatusType("error");
        return;
      }

      const currentIndex = cams.findIndex((c) => c.deviceId === cameraId);
      const next = cams[(currentIndex + 1) % cams.length];

      await stopScanner();
      setCameraId(next.deviceId);
      startScanner(next.deviceId);
    } catch (err) {
      console.error("switch camera error", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("mahasiswa");
    router.push("/api/auth");
  };

  const getInitials = (nama: string) =>
    nama?.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase() || "M";

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      <div className="max-w-md mx-auto px-5 pt-10 pb-28 space-y-5">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1a1a2e] flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {getInitials(mahasiswa?.nama || "")}
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-[#1a1a2e]">{mahasiswa?.nama || "Mahasiswa"}</p>
              <p className="text-xs text-gray-400">{mahasiswa?.nim || ""}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm"
          >
            <FiLogOut className="text-red-400 text-base" />
          </button>
        </div>

        {/* TITLE */}
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a2e]">Scan Absensi</h1>
          <p className="text-sm text-gray-400">Sejajarkan kode QR di dalam bingkai</p>
        </div>

        {/* CAMERA */}
        <div className="relative bg-[#1a1a2e] rounded-3xl overflow-hidden aspect-square">
          <div id="reader" className="w-full h-full" />

          {/* CORNER FRAME */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            <div className="w-48 h-48 relative">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#c6ef45] rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#c6ef45] rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#c6ef45] rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#c6ef45] rounded-br-lg" />
            </div>
          </div>

          {/* MENCARI KODE label */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center">
            <span className="text-xs text-white/70 bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">
              Mencari Kode...
            </span>
          </div>
        </div>

        {/* STATUS */}
        <AnimatePresence>
          {status && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold ${
                statusType === "success"
                  ? "bg-[#e8f5e9] text-[#2e7d32]"
                  : statusType === "error"
                  ? "bg-red-50 text-red-500"
                  : "bg-blue-50 text-blue-500"
              }`}
            >
              {statusType === "loading" && (
                <FiRefreshCw className="animate-spin shrink-0" />
              )}
              {statusType === "success" && (
                <BsShieldCheck className="shrink-0 text-lg" />
              )}
              <span>{status}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SESI AKTIF */}
        {activeSession && (
          <div className="bg-[#1a1a2e] rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold bg-[#c6ef45] text-[#1a1a2e] px-2 py-0.5 rounded-full uppercase tracking-wide">
                Sesi Aktif
              </span>
            </div>
            <p className="text-white font-bold text-base leading-snug">
              {activeSession.nama}
            </p>
            <div className="space-y-1">
              {activeSession.time && (
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <FiClock className="shrink-0" />
                  <span>{activeSession.time}</span>
                </div>
              )}
              {activeSession.room && (
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <FiMapPin className="shrink-0" />
                  <span>{activeSession.room}</span>
                </div>
              )}
            </div>

            {/* PROSES VERIFIKASI BAR */}
            <div className="pt-1">
              <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">
                Proses Verifikasi
              </p>
              <div className="w-full bg-white/10 rounded-full h-1.5">
                <motion.div
                  className="bg-[#c6ef45] h-1.5 rounded-full"
                  initial={{ width: "0%" }}
                  animate={{
                    width: statusType === "success" ? "100%" : "60%"
                  }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
        )}

        {/* STATUS GPS */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-2">
          <p className="text-sm font-bold text-[#1a1a2e]">Status GPS</p>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#e8f5e9] flex items-center justify-center shrink-0">
              <BsShieldCheck className="text-[#2e7d32] text-base" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1a1a2e]">Geofence</p>
              <p className="text-xs text-gray-400">
                {activeSession?.room || "Lantai 6 Wing B-607"}
              </p>
            </div>
          </div>
        </div>

        {/* SWITCH CAMERA */}
        <button
          onClick={switchCamera}
          className="w-full flex items-center justify-center gap-2 border border-gray-200 bg-white text-[#1a1a2e] font-semibold text-sm py-3 rounded-2xl transition hover:bg-gray-50 active:scale-95 shadow-sm"
        >
          <FiRefreshCw className="text-base" />
          Switch Kamera
        </button>

      </div>
    </div>
  );
}