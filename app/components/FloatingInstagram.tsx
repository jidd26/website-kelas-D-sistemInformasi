"use client";

import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";

export default function FloatingInstagram() {
  return (
    <motion.a
      href="https://www.instagram.com/4digital.pioneers?igsh=dzAzNXM0YmNqMDA=" // 🔥 GANTI INI
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1 }}
      whileTap={{ scale: 0.9 }}
      className="
        fixed bottom-6 right-5 z-50
        w-14 h-14
        flex items-center justify-center
        rounded-full
        bg-[#a36a1f]
        text-white
        shadow-[0_10px_30px_rgba(163,106,31,0.4)]
      "
    >
      <FaInstagram size={22} />
    </motion.a>
  );
}