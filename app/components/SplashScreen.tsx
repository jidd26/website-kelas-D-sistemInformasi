"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const SplashScreen = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F6F9]"
        >

          {/* GLOW BIRU GRADIENT — sesuai warna logo */}
          <motion.div
            className="absolute w-80 h-80 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(99,179,237,0.2) 0%, rgba(118,169,250,0.15) 50%, transparent 70%)"
            }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.3, opacity: 1 }}
            exit={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* GLOW TEAL — sesuai warna hijau logo */}
          <motion.div
            className="absolute w-48 h-48 rounded-full blur-2xl"
            style={{
              background: "radial-gradient(circle, rgba(56,205,189,0.2) 0%, transparent 70%)",
              transform: "translate(-60px, 40px)"
            }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          />

          {/* LOGO CONTAINER */}
          <div className="relative z-10 flex flex-col items-center gap-6">

            {/* RING ANIMASI DI BELAKANG LOGO */}
            <div className="relative flex items-center justify-center">
              <motion.div
                className="absolute w-40 h-40 rounded-full border-2 border-blue-200/50"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1.1, opacity: 1 }}
                exit={{ scale: 1.3, opacity: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
              <motion.div
                className="absolute w-52 h-52 rounded-full border border-teal-200/30"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1.05, opacity: 1 }}
                exit={{ scale: 1.3, opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
              />

              {/* LOGO */}
              <motion.img
                src="/logo-kelas-new-removebg-preview.png"
                alt="Class-D Logo"
                className="w-32 h-32 object-contain relative z-10 drop-shadow-2xl"
                initial={{ scale: 0.6, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: -15 }}
                transition={{
                  duration: 0.8,
                  ease: [0.34, 1.56, 0.64, 1], // spring-like easing
                }}
              />
            </div>

            {/* TEKS CLASS-D */}
            <motion.div
              className="text-center space-y-1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h1 className="text-2xl font-extrabold text-[#1a1a2e] tracking-widest uppercase">
                Class-D
              </h1>
              <p className="text-xs text-gray-400 tracking-[0.3em] uppercase">
                Sistem Informasi
              </p>
            </motion.div>

            {/* LOADING BAR */}
            <motion.div
              className="w-32 h-0.5 bg-gray-200 rounded-full overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #38BDB1, #667EEA)"
                }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.7, duration: 1.8, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          {/* FOOTER */}
          <motion.p
            className="absolute bottom-10 text-[10px] text-gray-300 tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            UIN Sultan Thaha Saifuddin Jambi
          </motion.p>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;