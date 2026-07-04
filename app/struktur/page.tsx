"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiBell, FiMail, FiX } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { BsCalendarEvent, BsPeopleFill } from "react-icons/bs";
import strukturData from "../data/struktur.json";
import anggotaData from "../data/anggota.json";

export default function StrukturPage() {
  const [search, setSearch] = useState("");
  const [selectedProfile, setSelectedProfile] = useState<any>(null);

  const kosma = strukturData.find((s) => s.id === "kosma");
  const wakosma = strukturData.find((s) => s.id === "wakosma");

  const filtered = anggotaData.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  const avatarColors = [
    "bg-blue-500", "bg-purple-500", "bg-green-500",
    "bg-orange-500", "bg-pink-500", "bg-teal-500",
    "bg-red-500", "bg-indigo-500",
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      <div className="max-w-md mx-auto px-5 pt-10 pb-28 space-y-5">

        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1a1a2e] flex items-center justify-center">
              <span className="text-white text-sm font-bold">D-24</span>
            </div>
            <p className="text-sm font-bold text-[#1a1a2e]">PROFILE</p>
          </div>
          <button className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm">
            <FiBell className="text-[#1a1a2e] text-base" />
          </button>
        </div>

        {/* HERO TITLE */}
        <div>
          <h1 className="text-4xl font-extrabold text-[#1a1a2e] leading-tight">
            Kelas D Sistem Informasi
          </h1>
          <p className="text-sm text-gray-400 mt-1">Struktur Kelas</p>
          <p className="text-sm text-gray-400">2026/2027</p>
        </div>

        {/* CARD KETUA */}
        {kosma && (
          <motion.div
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedProfile(kosma)}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#e8f5e9] text-[#2e7d32]">
                  Ketua
                </span>
                <h2 className="text-xl font-extrabold text-[#1a1a2e] leading-tight">
                  {kosma.name}
                </h2>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {kosma.bio}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <FiMail className="shrink-0" />
                    <span>lilipurnamasari@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <BsPeopleFill className="shrink-0" />
                    <span>29 Members</span>
                  </div>
                </div>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-[#F4F6F9] overflow-hidden shrink-0">
                <img
                  src={kosma.photo}
                  alt={kosma.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* CARD WAKIL */}
        {wakosma && (
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 text-center space-y-3"
          >
            <span className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-500">
              Wakil
            </span>
            <div className="w-20 h-20 rounded-full bg-[#F4F6F9] overflow-hidden mx-auto">
              <img
                src={wakosma.photo}
                alt={wakosma.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-[#1a1a2e]">{wakosma.name}</h2>
              <p className="text-xs text-gray-400">Operasi & Koordinasi</p>
            </div>
            <button
              onClick={() => setSelectedProfile(wakosma)}
              className="w-full border border-gray-200 text-[#1a1a2e] text-sm font-semibold py-2.5 rounded-xl hover:bg-[#1a1a2e] hover:text-white transition active:scale-95"
            >
              View Profile
            </button>
          </motion.div>
        )}

        {/* CARD STRUKTUR LAINNYA */}
        <div className="grid grid-cols-2 gap-3">
          {strukturData.filter(s => s.id !== "kosma" && s.id !== "wakosma").map((s) => (
            <motion.div
              key={s.id}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelectedProfile(s)}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 text-center space-y-2 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full bg-[#F4F6F9] overflow-hidden mx-auto">
                <img
                  src={s.photo}
                  alt={s.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{s.role}</p>
                <p className="text-sm font-bold text-[#1a1a2e] leading-snug mt-0.5">{s.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CARD JADWAL EVALUASI */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-2">
          <div className="flex items-center gap-2">
            <BsCalendarEvent className="text-[#1a1a2e] text-base" />
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">
              Jadwal Evaluasi Selanjutnya
            </p>
          </div>
          <h3 className="text-2xl font-extrabold text-[#1a1a2e]">Kamis, Jun 26</h3>
          <p className="text-xs text-gray-400">Wing B 6-607 • 10:00 AM</p>
        </div>

        {/* CARD PROJECT AKTIF */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Project Aktif</p>
            <h3 className="text-xl font-extrabold text-[#1a1a2e] leading-tight mt-1">
              Project Absensi QR & GPS
            </h3>
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Progress</span>
              <span className="font-bold text-[#2e7d32]">80%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div className="bg-[#c6ef45] h-2 rounded-full" style={{ width: "80%" }} />
            </div>
          </div>
        </div>

        {/* CARD DIRECTORY */}
        <motion.div
          whileTap={{ scale: 0.98 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 space-y-3"
        >
          <div className="flex justify-center">
            <div className="flex -space-x-2">
              {anggotaData.slice(0, 4).map((a, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white ${avatarColors[i % avatarColors.length]}`}
                >
                  {getInitials(a.name)}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-[#1a1a2e] flex items-center justify-center text-[10px] font-bold text-white">
                +{anggotaData.length - 4}
              </div>
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Directory Kelas</p>
            <p className="text-sm text-[#1a1a2e] font-semibold mt-0.5">
              Kelola seluruh {anggotaData.length} Mahasiswa yang terdaftar.
            </p>
          </div>
        </motion.div>

        {/* SECTION ANGGOTA */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-[#1a1a2e]">Anggota</h2>
              <p className="text-xs text-gray-400">({anggotaData.length})</p>
            </div>
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
              <input
                type="text"
                placeholder="Cari Anggota..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="text-xs outline-none bg-transparent text-[#1a1a2e] placeholder-gray-400 w-32"
              />
            </div>
          </div>

          <div className="space-y-2">
            {filtered.map((a, i) => (
              <motion.div
                key={i}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedProfile(a)}
                className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-3 shadow-sm cursor-pointer hover:border-[#1a1a2e]/20 transition"
              >
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 ${avatarColors[i % avatarColors.length]}`}>
                  {getInitials(a.name)}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1a1a2e]">{a.name}</p>
                  <p className="text-xs text-gray-400">{a.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* POPUP PROFILE */}
<AnimatePresence>
  {selectedProfile && (
    <>
      {/* BACKDROP */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedProfile(null)}
        className="fixed inset-0 bg-black/30 z-50 backdrop-blur-sm"
      />

      {/* BOTTOM SHEET */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 flex justify-center"
      >
        <div className="w-full max-w-md bg-[#F4F6F9] rounded-t-3xl overflow-hidden shadow-2xl"
          style={{ height: "90vh" }}
        >
          {/* HEADER */}
          <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-gray-100">
            <div className="flex items-center gap-3">
              {/* AVATAR */}
              <div className="w-10 h-10 rounded-full bg-[#F4F6F9] overflow-hidden border-2 border-gray-200">
                <img
                  src={selectedProfile.photo}
                  alt={selectedProfile.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement;
                    el.style.display = "none";
                    el.parentElement!.classList.add(
                      "bg-[#1a1a2e]", "flex", "items-center", "justify-center"
                    );
                    el.parentElement!.innerHTML = `<span class="text-white text-sm font-bold">${getInitials(selectedProfile.name)}</span>`;
                  }}
                />
              </div>
              <span className="font-bold text-[#1a1a2e] text-sm">
                {selectedProfile.name}
              </span>
            </div>
            <button
              onClick={() => setSelectedProfile(null)}
              className="w-9 h-9 rounded-full bg-[#F4F6F9] border border-gray-200 flex items-center justify-center"
            >
              <FiBell className="text-[#1a1a2e] text-base" />
            </button>
          </div>

          {/* CONTENT */}
          <div className="px-5 py-6 space-y-5 overflow-y-auto h-full pb-28">

            {/* FOTO BESAR */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex justify-center"
            >
              <div className="w-28 h-28 rounded-full bg-white border-4 border-white shadow-[0_8px_30px_rgba(26,26,46,0.15)] overflow-hidden">
                <img
                  src={selectedProfile.photo}
                  alt={selectedProfile.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement;
                    el.style.display = "none";
                  }}
                />
              </div>
            </motion.div>

            {/* NAMA & ROLE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-center space-y-2"
            >
              {selectedProfile.role && (
                <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-[#e8f5e9] text-[#2e7d32]">
                  {selectedProfile.role}
                </span>
              )}
              <h3 className="text-2xl font-extrabold text-[#1a1a2e]">
                {selectedProfile.name}
              </h3>
            </motion.div>

            {/* BIO CARD */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4"
            >
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">Bio</p>
              <p className="text-sm text-[#1a1a2e] leading-relaxed">
                {selectedProfile.bio}
              </p>
            </motion.div>

            {/* STATS CARD (khusus struktur) */}
            {selectedProfile.role && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="grid grid-cols-2 gap-3"
              >
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 text-center">
                  <p className="text-2xl font-extrabold text-[#1a1a2e]">29</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">Members</p>
                </div>
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 text-center">
                  <p className="text-2xl font-extrabold text-[#1a1a2e]">2026</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">Angkatan</p>
                </div>
              </motion.div>
            )}

            {/* INSTAGRAM BUTTON */}
            {selectedProfile.instagram && (
              <motion.a
                href={selectedProfile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full flex items-center justify-center gap-2 bg-[#1a1a2e] text-white font-semibold text-sm py-4 rounded-2xl transition active:scale-95"
              >
                <FaInstagram className="text-base" />
                Lihat Instagram
              </motion.a>
            )}

            {/* CLOSE BUTTON */}
            <motion.button
              onClick={() => setSelectedProfile(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="w-full border border-gray-200 bg-white text-gray-400 font-semibold text-sm py-3.5 rounded-2xl transition active:scale-95"
            >
              Tutup
            </motion.button>

          </div>
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>
    </div>
  );
}