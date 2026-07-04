"use client";
import { useEffect, useState } from "react";
import { FiWifi, FiUser, FiClock, FiMapPin } from "react-icons/fi";
import { MdOutlineQrCodeScanner } from "react-icons/md";

export default function ActiveClassBanner() {
  const [active, setActive] = useState<any>(null);

  const fetchActive = async () => {
    const res = await fetch("/api/session/active");
    const data = await res.json();
    setActive(data.activeClass);
  };

  useEffect(() => {
    fetchActive();
    const interval = setInterval(fetchActive, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!active) {
    return (
      <div className="p-4 bg-white border border-gray-200 shadow-sm text-gray-400 rounded-2xl text-sm">
        Tidak ada kelas berlangsung saat ini
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-[#4CAF50] bg-white shadow-[0_4px_20px_rgba(76,175,80,0.15)] p-4 space-y-3">
      {/* TOP BADGE */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-[#4CAF50] tracking-widest uppercase">
          Berlangsung
        </span>
        <FiWifi className="text-[#4CAF50] text-base animate-pulse" />
      </div>

      {/* SUBJECT */}
      <h2 className="text-[#1a1a2e] font-bold text-lg leading-tight">
        {active.subject}
      </h2>

      {/* INFO */}
      <div className="space-y-1.5 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <FiUser className="text-gray-400 shrink-0" />
          <span>{active.lecturer}</span>
        </div>
        <div className="flex items-center gap-2">
          <FiClock className="text-gray-400 shrink-0" />
          <span>{active.time}</span>
        </div>
        {active.room && (
          <div className="flex items-center gap-2">
            <FiMapPin className="text-gray-400 shrink-0" />
            <span>{active.room}</span>
          </div>
        )}
      </div>

      {/* CHECK IN BUTTON */}
      <button className="w-full flex items-center justify-center gap-2 bg-[#1a1a2e] hover:bg-[#2a2a4e] text-white font-semibold text-sm py-3 rounded-xl transition active:scale-95">
        <MdOutlineQrCodeScanner className="text-lg" />
        Check-In Now
      </button>
    </div>
  );
}