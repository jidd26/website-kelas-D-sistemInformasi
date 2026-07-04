"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import data from "../data/anggota.json";

export default function AnggotaList() {
  const [selected, setSelected] = useState<any>(null);

  return (
    <div className="space-y-4">

      {/* TITLE */}
      <div>
        <h2 className="text-sm font-semibold text-white tracking-wide">
          Anggota Kelas
        </h2>
        <p className="text-xs text-gray-400">
          D Informatics System 2024
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-3 gap-3">
        {data.map((item, i) => (
          <motion.div
            key={i}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected(item)}
            className="
              rounded-2xl
              bg-[#161411]
              border border-[#2a261f]
              p-3
              text-center
              shadow-[0_10px_25px_rgba(0,0,0,0.35)]
              cursor-pointer
            "
          >
            <img
              src={item.photo}
              className="w-14 h-14 mx-auto rounded-full object-cover border border-[#3a342a]"
            />

            <p className="text-[11px] text-white mt-2 font-medium line-clamp-1">
              {item.name}
            </p>
          </motion.div>
        ))}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end justify-center"
            onClick={() => setSelected(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="
                w-full max-w-md
                bg-[#161411]
                rounded-t-3xl
                border-t border-[#2a261f]
                p-5
                text-center
              "
            >
              {/* HANDLE */}
              <div className="w-10 h-1.5 bg-[#3a342a] rounded-full mx-auto mb-4" />

              <img
                src={selected.photo}
                className="w-24 h-24 mx-auto rounded-full object-cover border border-[#3a342a]"
              />

              <h2 className="text-lg text-white font-semibold mt-3">
                {selected.name}
              </h2>

              {selected.bio && (
                <p className="text-xs text-gray-400 mt-2">
                  {selected.bio}
                </p>
              )}

              {selected.instagram && (
                <a
                  href={selected.instagram}
                  target="_blank"
                  className="
                    mt-4 flex items-center justify-center gap-2
                    py-2 rounded-xl
                    bg-[#a36a1f]
                    text-white text-sm
                    active:scale-95 transition
                  "
                >
                  <FaInstagram /> Instagram
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}