"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, memo } from "react";
import { FaInstagram } from "react-icons/fa";
import data from "../data/struktur.json";

function StrukturDiagramComponent() {
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const kosma = data.find((d) => d.id === "kosma");
  const wakosma = data.find((d) => d.id === "wakosma");
  const sekretaris = data.find((d) => d.id === "sekretaris");
  const bendahara = data.find((d) => d.id === "bendahara");

  const Card = memo(({ item }: any) => (
    <motion.div
      layoutId={`card-${item.id}`} // 🔥 shared layout
      onClick={() => setSelected(item)}
      initial={{ opacity: 0, y: 15 }}
      animate={mounted ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4 }}
      whileTap={{ scale: 0.95 }}
      className="
        w-[130px]
        rounded-2xl
        bg-[#161411]
        border border-[#2a261f]
        p-3 text-center
        shadow-[0_10px_30px_rgba(0,0,0,0.4)]
        cursor-pointer
      "
    >
      <motion.img
        layoutId={`img-${item.id}`} // 🔥 shared image
        src={item.photo}
        className="w-14 h-14 mx-auto rounded-full object-cover border border-[#3a342a]"
      />
      <p className="text-[10px] text-[#c58a3a] mt-2">
        {item.role}
      </p>
      <p className="text-xs text-white font-semibold">
        {item.name}
      </p>
    </motion.div>
  ));

  return (
    <>
      <div className="flex flex-col items-center space-y-4">

        {kosma && <Card item={kosma} />}

        <div className="w-px h-6 bg-[#3a342a]" />

        <div className="flex items-center gap-6 relative">
          <div className="absolute top-[-12px] left-1/2 w-full h-px bg-[#3a342a] -translate-x-1/2" />

          {wakosma && <Card item={wakosma} />}
          {sekretaris && <Card item={sekretaris} />}
        </div>

        <div className="flex flex-col items-center">
          <div className="w-px h-6 bg-[#3a342a]" />
          {bendahara && <Card item={bendahara} />}
        </div>

      </div>

      {/* 🔥 MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >

            {/* SHEET (iOS STYLE) */}
            <motion.div
              layoutId={`card-${selected.id}`} // 🔥 shared layout
              drag="y"
              dragConstraints={{ top: 0, bottom: 300 }}
              onDragEnd={(e, info) => {
                if (info.offset.y > 120) {
                  setSelected(null); // swipe down close
                }
              }}
              initial={{ y: 200 }}
              animate={{ y: 0 }}
              exit={{ y: 200 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="
                w-full max-w-md
                rounded-t-3xl
                bg-[#161411]
                border-t border-[#2a261f]
                p-5
                text-center
                shadow-[0_-20px_60px_rgba(0,0,0,0.6)]
              "
            >

              {/* HANDLE */}
              <div className="w-10 h-1.5 bg-[#3a342a] rounded-full mx-auto mb-4" />

              {/* IMAGE */}
              <motion.img
                layoutId={`img-${selected.id}`}
                src={selected.photo}
                className="w-24 h-24 mx-auto rounded-full object-cover border border-[#3a342a]"
              />

              <p className="text-sm text-[#c58a3a] mt-3">
                {selected.role}
              </p>

              <h2 className="text-lg font-semibold text-white">
                {selected.name}
              </h2>

              {selected.bio && (
                <p className="text-xs text-gray-400 mt-2">
                  {selected.bio}
                </p>
              )}

              {/* 🔥 INSTAGRAM BUTTON */}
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
    </>
  );
}

export default memo(StrukturDiagramComponent);