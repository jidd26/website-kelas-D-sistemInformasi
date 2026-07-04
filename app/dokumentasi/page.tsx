"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import data from "../data/dokumentasi.json";

const kategoriList = ["Semua", "Akademik", "Sosial"];

export default function DokumentasiPage() {
  const [selected, setSelected] = useState<any>(null);
  const [aktifKategori, setAktifKategori] = useState("Semua");
  const carouselRef = useRef<HTMLDivElement>(null);

  const filtered = aktifKategori === "Semua"
    ? data
    : data.filter((d) => d.kategori === aktifKategori);

  // Split data: featured (3 pertama) dan sisanya
  const featured = filtered.slice(0, 3);
  const rest = filtered.slice(3);

  return (
    <div className="min-h-screen bg-[#F4F6F9]">
      <div className="max-w-md mx-auto pb-28">

        {/* HEADER */}
        <div className="px-5 pt-10 pb-4 space-y-1">
          <h1 className="text-2xl font-extrabold text-[#1a1a2e]">Dokumentasi</h1>
          <p className="text-sm text-gray-400">Momen & Kegiatan Kelas D</p>
        </div>

        {/* FILTER KATEGORI */}
        <div className="px-5 mb-5">
          <div className="flex gap-2">
            {kategoriList.map((k) => (
              <button
                key={k}
                onClick={() => setAktifKategori(k)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition active:scale-95 ${
                  aktifKategori === k
                    ? "bg-[#1a1a2e] text-white"
                    : "bg-white border border-gray-200 text-gray-400"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {/* FEATURED CAROUSEL — scroll horizontal */}
        {featured.length > 0 && (
          <div className="mb-6">
            <div className="px-5 mb-3 flex items-center justify-between">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Featured</p>
              <p className="text-xs text-gray-400">{featured.length} foto</p>
            </div>
            <div
              ref={carouselRef}
              className="flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory scrollbar-hide"
              style={{ scrollbarWidth: "none" }}
            >
              {featured.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelected(img)}
                  className="relative shrink-0 w-72 h-48 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(26,26,46,0.12)] snap-start cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover"
                  />
                  {/* GRADIENT OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/80 via-transparent to-transparent" />

                  {/* INFO */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span className="text-[10px] font-bold bg-[#c6ef45] text-[#1a1a2e] px-2 py-0.5 rounded-full uppercase tracking-wide">
                      {img.kategori}
                    </span>
                    <p className="text-white font-bold text-sm mt-1">{img.caption}</p>
                    <p className="text-white/50 text-[10px] mt-0.5">{img.tanggal}</p>
                  </div>

                  {/* NUMBER BADGE */}
                  <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">{i + 1}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* SCROLL INDICATOR */}
            <div className="flex justify-center gap-1.5 mt-3">
              {featured.map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#1a1a2e]/20"
                />
              ))}
            </div>
          </div>
        )}

        {/* GRID SECTION */}
        {rest.length > 0 && (
          <div className="px-5 space-y-3">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Semua Foto</p>
            <div className="grid grid-cols-2 gap-3">
              {rest.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelected(img)}
                  className="relative h-36 rounded-2xl overflow-hidden shadow-sm cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-2.5">
                    <p className="text-white text-[11px] font-bold leading-tight">{img.caption}</p>
                    <p className="text-white/50 text-[9px] mt-0.5">{img.tanggal}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 space-y-2">
            <p className="text-4xl">📷</p>
            <p className="text-sm text-gray-400 font-medium">Belum ada dokumentasi</p>
          </div>
        )}

        {/* STATS */}
        <div className="px-5 mt-6">
          <div className="bg-[#1a1a2e] rounded-2xl p-4 flex justify-around">
            {[
              { label: "Total Foto", value: data.length },
              { label: "Akademik", value: data.filter(d => d.kategori === "Akademik").length },
              { label: "Sosial", value: data.filter(d => d.kategori === "Sosial").length },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-extrabold text-white">{item.value}</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wide mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* MODAL FULLSCREEN */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
            onClick={() => setSelected(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md space-y-3"
            >
              <img
                src={selected.src}
                alt={selected.caption}
                className="w-full max-h-[70vh] object-cover rounded-2xl shadow-2xl"
              />
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold bg-[#c6ef45] text-[#1a1a2e] px-2 py-0.5 rounded-full uppercase tracking-wide">
                    {selected.kategori}
                  </span>
                  <span className="text-white/50 text-xs">{selected.tanggal}</span>
                </div>
                <p className="text-white font-bold text-base">{selected.caption}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="w-full py-3 rounded-2xl bg-white/10 text-white text-sm font-semibold backdrop-blur-sm"
              >
                Tutup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}