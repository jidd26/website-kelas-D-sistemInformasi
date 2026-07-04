"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useTyping } from "./hooks/useTyping";
import { useCountUp } from "./hooks/useCountUp";
import SplashScreen from "./components/SplashScreen";
import { FaInstagram } from "react-icons/fa";
import { FiLogIn, FiMapPin } from "react-icons/fi";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { BsCalendar3, BsShieldCheck, BsPeopleFill } from "react-icons/bs";
import { HiChevronDown } from "react-icons/hi";
import { useRouter } from "next/navigation";
import ScrollCarousel from "./components/ScrollCarousel";

export default function Home() {
  const router = useRouter();
  const [isSplashVisible, setSplashVisible] = useState(true);
  const [showBtn, setShowBtn] = useState(true);
  const [absenPersen, setAbsenPersen] = useState<number | null>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setSplashVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let lastScroll = window.scrollY;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 50) {
        setShowBtn(false);
      } else {
        setShowBtn(true);
      }
      lastScroll = currentScroll;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchAbsen = async () => {
      try {
        const res = await fetch("/api/absen/list");
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const totalPertemuan = 16;
          const totalMahasiswa = 29;
          const hadir = data.length;
          const persen = Math.round((hadir / (totalPertemuan * totalMahasiswa)) * 100);
          setAbsenPersen(persen);
        } else {
          setAbsenPersen(70);
        }
      } catch {
        setAbsenPersen(70);
      }
    };
    fetchAbsen();
  }, []);

  const siswa = useCountUp(29);
  const mapel = useCountUp(8);
  const sks = useCountUp(23);
  const tagline = useTyping(["Learn.", "Build.", "Collaborate."], 120, 1500);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (isSplashVisible) return <SplashScreen />;

  return (
    <>
      <div className="bg-[#F4F6F9] min-h-screen">

        {/* NAVBAR */}
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4">
          <div className="w-full max-w-md flex items-center justify-between px-5 py-3 bg-white/80 backdrop-blur-xl rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">D</span>
              </div>
              <span className="font-bold text-[#1a1a2e] text-sm">Kelas D</span>
            </div>
            <button
              onClick={() => router.push("/api/auth")}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#1a1a2e] text-white text-xs font-semibold rounded-xl transition active:scale-95"
            >
              <FiLogIn className="text-sm" />
              Login
            </button>
          </div>
        </nav>

        <main className="max-w-md mx-auto px-5 pt-28 pb-24 space-y-10">

          {/* HERO */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap gap-2">
              <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#1a1a2e]/10 text-[#1a1a2e]">
                Universitas Islam Negeri STS Jambi
              </span>
              <span className="text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#c6ef45]/30 text-[#1a1a2e]">
                Sains & Teknologi
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-extrabold text-[#1a1a2e] leading-tight tracking-tight">
                Welcome To The Class D Website
              </h1>
              <p className="text-sm text-gray-500 leading-relaxed">
                Platform terpadu untuk kehadiran, penjadwalan, dan manajemen kelas.
              </p>
              <p className="text-sm text-gray-400">
                Dirancang untuk siswa dan pendidik modern.
              </p>
            </div>

            <p className="text-base font-semibold text-[#1a1a2e] flex items-center gap-1">
              <span>{tagline}</span>
              <span className="animate-pulse text-[#c6ef45] font-bold">|</span>
            </p>

            <div className="flex flex-col gap-3">
              <motion.button
                onClick={scrollToFeatures}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 bg-[#1a1a2e] text-white font-semibold py-4 rounded-2xl transition text-sm"
              >
                Take a Tour
                <HiChevronDown className="text-base animate-bounce" />
              </motion.button>
              <motion.a
                href="https://www.instagram.com/4digital.pioneers?igsh=dzAzNXM0YmNqMDA=" 
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center gap-2 border border-gray-200 bg-white text-[#1a1a2e] font-semibold py-4 rounded-2xl transition text-sm shadow-sm"
              >
                <FaInstagram className="text-base text-pink-500" />
                View Instagram
              </motion.a>
            </div>
          </motion.section>

          {/* FOTO KELAS */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-3xl overflow-hidden shadow-[0_8px_40px_rgba(26,26,46,0.1)]"
          >
            <img src="/foto-kelas.jpeg" alt="Foto Kelas D" className="w-full object-cover" />
          </motion.section>

          {/* SCROLL CAROUSEL */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <h2 className="text-sm font-bold text-[#1a1a2e]">Kegiatan Kelas</h2>
            <ScrollCarousel />
          </motion.section>

          {/* FITUR SECTION */}
          <motion.section
            ref={featuresRef}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="space-y-6"
          >
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#1a1a2e]/50 mb-1">
                Kemampuan Sistem
              </p>
              <h2 className="text-2xl font-extrabold text-[#1a1a2e] leading-snug">
                Segala Yang Anda Butuhkan Untuk Berhasil.
              </h2>
            </div>

            {/* FITUR 1 - QR */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#1a1a2e]/10 flex items-center justify-center shrink-0">
                  <MdOutlineQrCodeScanner className="text-[#1a1a2e] text-xl" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a2e]">Kehadiran QR</h3>
                  <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                    Hasilkan kode unik dan berlaku terbatas waktu untuk setiap sesi untuk menghilangkan pengisian proxy.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-sm">
                <img src="/fotoQR-homepage.jpg" alt="Kehadiran QR" className="w-full object-cover" />
              </div>
            </div>

            {/* FITUR 2 - JADWAL */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#1a1a2e]/10 flex items-center justify-center shrink-0">
                  <BsCalendar3 className="text-[#1a1a2e] text-lg" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a2e]">Penjadwalan Langsung</h3>
                  <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                    Jangan pernah ketinggalan kuliah. Pembaruan dan pemberitahuan secara real-time tentang perubahan atau pembatalan kelas.
                  </p>
                </div>
              </div>
              <div
                onClick={() => router.push("/jadwal")}
                className="bg-[#1a1a2e] rounded-2xl p-4 flex items-center justify-between cursor-pointer active:scale-95 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#c6ef45] flex items-center justify-center">
                    <BsCalendar3 className="text-[#1a1a2e] text-sm" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Presensi Kehadiran</p>
                    <div className="w-24 h-1.5 bg-white/10 rounded-full mt-1">
                      <div className="w-3/4 h-full bg-[#c6ef45] rounded-full" />
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-400">Lihat →</span>
              </div>
            </div>

            {/* FITUR 3 - GPS */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#1a1a2e]/10 flex items-center justify-center shrink-0">
                  <FiMapPin className="text-[#1a1a2e] text-xl" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a2e]">Verifikasi GPS</h3>
                  <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                    Sesi yang terkunci di dalam kampus memastikan bahwa mahasiswa hadir secara fisik di dalam batas ruang kuliah yang telah ditentukan.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-sm h-48">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.1!2d103.6!3d-1.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUGluYW5nIE1hbGFp!5e0!3m2!1sid!2sid!4v1" // ← GANTI EMBED MAPS KAMPUS
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* FITUR 4 - STRUKTUR */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#1a1a2e]/10 flex items-center justify-center shrink-0">
                  <BsPeopleFill className="text-[#1a1a2e] text-lg" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#1a1a2e]">Struktur Kelas</h3>
                  <p className="text-sm text-gray-500 mt-0.5 leading-relaxed">
                    Kepemimpinan terorganisir untuk perwakilan mahasiswa dan fakultas.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Kosma", "Wakosma", "Sekretaris", "Bendahara"].map((jabatan) => (
                  <button
                    key={jabatan}
                    onClick={() => router.push("/struktur")}
                    className="py-3 rounded-2xl border border-gray-200 bg-white text-sm font-semibold text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition active:scale-95 shadow-sm"
                  >
                    {jabatan}
                  </button>
                ))}
              </div>
            </div>
          </motion.section>

          {/* STATS */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-3"
          >
            {[
              { label: "Anggota Kelas", value: siswa },
              { label: "SKS", value: sks },
              { label: "Persentase Kehadiran", value: absenPersen !== null ? `${absenPersen}%` : "..." },
              { label: "Mata Kuliah", value: mapel },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <p className="text-3xl font-extrabold text-[#1a1a2e]">{item.value}</p>
                <p className="text-xs text-gray-400 uppercase tracking-wide mt-1">{item.label}</p>
              </div>
            ))}
          </motion.section>

          {/* ABOUT */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-2"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">D</span>
              </div>
              <span className="font-bold text-[#1a1a2e] text-sm">Kelas D</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Memberdayakan generasi cendekiawan berikutnya melalui manajemen kampus yang cerdas dan terintegrasi.
            </p>
            <p className="text-xs text-gray-400">© 2026 Kelas_D. Designed for alfa sulton.</p>
          </motion.section>

          {/* FOOTER */}
          <div className="border-t border-gray-200 pt-6 space-y-4">
            <div className="flex justify-between text-xs text-gray-400">
              <div className="space-y-1">
                <p className="font-bold text-[#1a1a2e] text-sm">Product</p>
                <p onClick={() => router.push("/jadwal")} className="cursor-pointer hover:text-[#1a1a2e] transition">
                  Documentation
                </p>
                <p className="cursor-pointer hover:text-[#1a1a2e] transition">Support</p>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-[#1a1a2e] text-sm">Legal</p>
                <p className="cursor-pointer hover:text-[#1a1a2e] transition">Privacy Policy</p>
                <p className="cursor-pointer hover:text-[#1a1a2e] transition">Terms of Service</p>
              </div>
            </div>
            <p className="text-xs text-gray-400 text-center">D Informatics System • 2026</p>
          </div>

        </main>
      </div>

      {/* FLOATING IG BUTTON */}
      <motion.a
        href="https://www.instagram.com/4digital.pioneers?igsh=dzAzNXM0YmNqMDA=" // ← GANTI LINK INSTAGRAM
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: showBtn ? 1 : 0.8,
          opacity: showBtn ? 1 : 0,
          y: showBtn ? 0 : 40,
        }}
        transition={{ duration: 0.3 }}
        whileTap={{ scale: 0.9 }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          e.currentTarget.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translate(0px, 0px) scale(1)";
        }}
        className="fixed bottom-28 right-5 z-50 w-14 h-14 flex items-center justify-center rounded-full bg-[#1a1a2e] text-white transition-all duration-200 shadow-[0_10px_30px_rgba(26,26,46,0.3)]"
      >
        <FaInstagram size={22} />
      </motion.a>
    </>
  );
}