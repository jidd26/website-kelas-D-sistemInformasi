"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const images = [
  "/dokumentasi-2.jpeg",
  "/foto2.jpeg",
  "/foto3.jpeg",
  "/foto4.jpeg",
  "/foto5.jpeg",
];

// duplikat biar infinite
const loopImages = [...images, ...images];

export default function ScrollCarousel() {
  const x = useMotionValue(0);
  const [selected, setSelected] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastScroll = useRef(0);

  // 🔥 AUTO SLIDE (smooth jalan terus)
  useEffect(() => {
    const controls = animate(x, [-0, -300], {
      ease: "linear",
      duration: 20,
      repeat: Infinity,
    });

    return () => controls.stop();
  }, [x]);

  // 🔥 PARALLAX SCROLL
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      const diff = current - lastScroll.current;

      x.set(x.get() - diff * 0.3); // arah mengikuti scroll

      lastScroll.current = current;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [x]);

  return (
    <>
      <div className="overflow-hidden" ref={containerRef}>
        <motion.div
          style={{ x }}
          className="flex gap-3 w-max cursor-grab active:cursor-grabbing"
        >
          {loopImages.map((src, i) => (
            <motion.div
              key={i}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelected(src)}
              className="
                min-w-[150px] h-32
                rounded-2xl overflow-hidden
                bg-[#161411]
                border border-[#2a261f]
                shadow-[0_10px_30px_rgba(0,0,0,0.4)]
              "
            >
              <img
                src={src}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 🔥 FULLSCREEN VIEW (kayak IG) */}
      {selected && (
        <motion.div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.img
            src={selected}
            className="max-h-full rounded-xl shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
          />
        </motion.div>
      )}
    </>
  );
}