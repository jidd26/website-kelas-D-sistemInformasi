"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HiOutlineHome, HiOutlineUser } from "react-icons/hi";
import { BsCalendar3 } from "react-icons/bs";
import { useSound } from "../hooks/useSound";
import { BiPhotoAlbum } from "react-icons/bi";

const navItems = [
  { name: "Home", path: "/", icon: HiOutlineHome },
  { name: "Jadwal", path: "/jadwal", icon: BsCalendar3 },
  { name: "Dokumentasi", path: "/dokumentasi", icon: BiPhotoAlbum },
  { name: "Profile", path: "/struktur", icon: HiOutlineUser },
];

export default function Navbar() {
  const pathname = usePathname();
  const { play } = useSound(); 
  const [show, setShow] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [ripples, setRipples] = useState<any[]>([]);

  useEffect(() => {
    let lastScroll = window.scrollY;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 50) {
        setShow(false);
      } else {
        setShow(true);
      }
      setScrolled(currentScroll > 10);
      lastScroll = currentScroll;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const createRipple = (e: any, index: number) => {
     play("click"); 
    const rect = e.currentTarget.getBoundingClientRect();
    const size = rect.width;
    const newRipple = {
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
      size,
      id: Date.now(),
      index,
    };
    setRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  const getIndicatorLeft = () => {
    if (pathname === "/") return "1%";
    if (pathname === "/jadwal") return "25%";
    if (pathname === "/dokumentasi") return "50%";
    if (pathname === "/struktur") return "74%";
    return "1%";
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: show ? 0 : 120, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.35 }}
      className="fixed bottom-4 left-0 right-0 z-50 flex justify-center px-4"
    >
      <div
        className={`
          relative w-full max-w-md flex justify-between px-4 py-3 text-xs
          rounded-3xl border overflow-hidden
          ${
            scrolled
              ? "bg-white/80 backdrop-blur-xl border-gray-200 shadow-[0_10px_40px_rgba(0,0,0,0.1)]"
              : "bg-white border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.08)]"
          }
        `}
      >
        {/* SLIDING INDICATOR — 4 items */}
        <motion.div
          layout
          className="absolute top-1 bottom-1 w-1/4 bg-[#F4F6F9] rounded-2xl -z-10"
          style={{ left: getIndicatorLeft() }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />

        {navItems.map((item, index) => {
          const active = pathname === item.path;
          const Icon = item.icon;
          return (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => createRipple(e, index)}
              className={`
                relative flex flex-col items-center justify-center w-full py-2
                transition
                ${active ? "text-[#1a1a2e]" : "text-gray-400"}
              `}
            >
              {ripples
                .filter((r) => r.index === index)
                .map((r) => (
                  <span
                    key={r.id}
                    className="absolute rounded-full bg-[#1a1a2e]/10 animate-ping"
                    style={{
                      left: r.x,
                      top: r.y,
                      width: r.size,
                      height: r.size,
                    }}
                  />
                ))}

              <motion.span
                whileTap={{ scale: 0.75, rotate: -8 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="text-xl"
              >
                <Icon />
              </motion.span>
              <span className="mt-0.5 font-medium">{item.name}</span>
            </a>
          );
        })}
      </div>
    </motion.div>
  );
}