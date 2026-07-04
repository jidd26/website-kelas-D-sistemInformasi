"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiUser, FiClock, FiMapPin, FiDownload } from "react-icons/fi";
import ActiveClassBanner from "../components/ActiveClassBanner";
import data from "../data/jadwal.json";

export default function JadwalPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    setMounted(true);
    const currentDay = new Date().toLocaleDateString("en-US", {
      weekday: "long",
    });
    setToday(currentDay);
  }, []);

  if (!mounted) return null;

  return (
    <motion.main
      className="px-5 pt-10 pb-28 space-y-6 min-h-screen overflow-y-auto bg-[#F4F6F9]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* HEADER */}
      <section className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-[#1a1a2e]">
          Jadwal Kuliah
        </h1>
        <p className="text-sm text-gray-400">D Informatics System</p>

        {/* LOGIN BUTTON */}
        <div className="mt-4">
          <button
            onClick={() => router.push("/api/auth")}
            className="px-5 py-2 rounded-xl bg-[#1a1a2e] hover:bg-[#2a2a4e] text-white text-sm font-semibold transition active:scale-95"
          >
            Login
          </button>
        </div>
        
        {/* EXPORT PDF */}
        <button className="mt-3 flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm text-[#1a1a2e] hover:bg-gray-50 transition active:scale-95 shadow-sm">
          <FiDownload className="text-base" />
          Export PDF
        </button>
      </section>

      {/* ACTIVE CLASS BANNER */}
      <ActiveClassBanner />

      {/* JADWAL LIST */}
      <div className="space-y-6">
        {data.map((day) => {
          const isToday = day.day === today;
          return (
            <div key={day.day}>
              {/* DAY LABEL */}
              <h2
                className={`text-xs font-bold tracking-widest uppercase mb-3 ${
                  isToday ? "text-[#1a1a2e]" : "text-gray-400"
                }`}
              >
                {day.day}
                {isToday && (
                  <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-[#1a1a2e]/10 text-[#1a1a2e] normal-case tracking-normal font-semibold">
                    Hari Ini
                  </span>
                )}
              </h2>

              {/* SCHEDULE CARDS */}
              <div className="space-y-3">
                {day.schedule.map((item) => (
                  <motion.div
                    key={`${item.subject}-${item.time}`}
                    whileTap={{ scale: 0.97 }}
                    className={`
                      rounded-2xl p-4 bg-white transition
                      ${
                        isToday
                          ? "border-2 border-[#1a1a2e] shadow-[0_4px_20px_rgba(26,26,46,0.1)]"
                          : "border border-gray-200 shadow-sm"
                      }
                    `}
                  >
                    {/* TOP ROW */}
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-[#1a1a2e] leading-snug">
                        {item.subject}
                      </p>
                      <span className="shrink-0 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#2e7d32]">
                        KULIAH
                      </span>
                    </div>

                    {/* DETAIL INFO */}
                    <div className="mt-2.5 space-y-1.5 text-xs text-gray-500">
                      <div className="flex items-center gap-2">
                        <FiUser className="shrink-0 text-gray-400" />
                        <span>{item.lecturer}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiClock className="shrink-0 text-gray-400" />
                        <span>{item.time}</span>
                      </div>
                      {item.room && (
                        <div className="flex items-center gap-2">
                          <FiMapPin className="shrink-0 text-gray-400" />
                          <span>{item.room}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* ATTENDANCE CARD */}
      <div className="rounded-2xl bg-[#1a1a2e] p-5 space-y-3">
        <p className="text-xs font-bold tracking-widest uppercase text-gray-400">
          Tinjau Kehadiran
        </p>
        <p className="text-5xl font-extrabold text-white">94.2%</p>
        <div className="w-full bg-white/10 rounded-full h-1.5">
          <div
            className="bg-[#4CAF50] h-1.5 rounded-full"
            style={{ width: "94.2%" }}
          />
        </div>
        <p className="text-xs text-gray-400">
          Luar biasa! Anda hanya melewatkan 1 sesi bulan ini.
        </p>
      </div>
    </motion.main>
  );
}