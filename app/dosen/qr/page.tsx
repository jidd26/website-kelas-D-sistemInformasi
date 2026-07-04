"use client";

import { useEffect, useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react"; // npm install qrcode.react

const EXPIRE_SECONDS = 120;

export default function QRPage() {
  const [qrData, setQrData] = useState<string>("");
  const [countdown, setCountdown] = useState(EXPIRE_SECONDS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const countdownRef = useRef<NodeJS.Timeout | null>(null);
  const autoRefreshRef = useRef<NodeJS.Timeout | null>(null);

  // Ambil dosenId dari localStorage (sesuaikan dengan auth lo)
  const getDosenId = () => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      return user.id ?? null;
    } catch {
      return null;
    }
  };

  const generateQR = async () => {
    // Clear timer lama
    clearInterval(countdownRef.current!);
    clearTimeout(autoRefreshRef.current!);

    setLoading(true);
    setError("");

    try {
      const dosenId = getDosenId();
      if (!dosenId) {
        setError("Sesi tidak ditemukan, silakan login ulang.");
        return;
      }

      const res = await fetch(`/api/qr/generate?dosenId=${dosenId}`);

      if (!res.ok) {
        const data = await res.json();
        setError(data.message ?? "Gagal generate QR");
        return;
      }

      const data = await res.json();
      setQrData(data.qrData);   // ← sesuai response endpoint
      setCountdown(EXPIRE_SECONDS);

      // Countdown timer
      countdownRef.current = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(countdownRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Auto-refresh saat expired
      autoRefreshRef.current = setTimeout(() => {
        generateQR();
      }, EXPIRE_SECONDS * 1000);

    } catch (e) {
      console.error(e);
      setError("Terjadi kesalahan jaringan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generateQR();

    return () => {
      clearInterval(countdownRef.current!);
      clearTimeout(autoRefreshRef.current!);
    };
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>QR Absensi Dosen</h1>

      {error && (
        <p style={{ color: "red", marginTop: 10 }}>{error}</p>
      )}

      {loading && <p style={{ marginTop: 20 }}>⏳ Generating QR...</p>}

      {/* ← fix: render QR dari string JSON, bukan <img> */}
      {!loading && qrData && (
        <div style={{ marginTop: 20 }}>
          <QRCodeCanvas
            value={qrData}
            size={250}
          />

          {/* Countdown bar */}
          <div style={{
            marginTop: 12,
            height: 8,
            background: "#eee",
            borderRadius: 4,
            width: 250,
          }}>
            <div style={{
              height: "100%",
              borderRadius: 4,
              background: countdown > 10 ? "#22c55e" : "#ef4444",
              width: `${(countdown / EXPIRE_SECONDS) * 100}%`,
              transition: "width 1s linear, background 0.3s",
            }} />
          </div>

          <p style={{ marginTop: 6, color: countdown <= 10 ? "red" : "black" }}>
            ⏱ QR expired dalam <b>{countdown}s</b>
          </p>
        </div>
      )}

      <button
        onClick={generateQR}
        disabled={loading}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          background: loading ? "#aaa" : "black",
          color: "white",
          borderRadius: 10,
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        🔄 Generate QR Baru
      </button>
    </div>
  );
}