"use client";
import "./globals.css";
import Navbar from "./components/Navbar";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react"; 

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [splashDone, setSplashDone] = useState(false); 

  useEffect(() => {
    const timer = setTimeout(() => setSplashDone(true), 2800); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <html lang="id">
      <body className="bg-[#F4F6F9] text-[#1a1a2e] overflow-x-hidden">
        <div className="max-w-md mx-auto min-h-screen pb-16 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{
                duration: 0.25,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="absolute w-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
        {splashDone && <Navbar />} 
      </body>
    </html>
  );
}