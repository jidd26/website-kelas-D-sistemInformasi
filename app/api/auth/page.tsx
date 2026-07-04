"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { FiUser, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { MdOutlineBadge } from "react-icons/md";
import { useSound } from "@/app/hooks/useSound";


type Tab = "mahasiswa" | "dosen";

export default function AuthPage() {
  const router = useRouter();
  const { play } = useSound();
  const [tab, setTab] = useState<Tab>("mahasiswa");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [remember, setRemember] = useState(false);

  const [nim, setNim] = useState("");
  const [nid, setNid] = useState("");
  const [password, setPassword] = useState("");

  const handleTabChange = (newTab: Tab) => {
    setTab(newTab);
    setError("");
    setPassword("");
  };

  const handleLogin = async () => {
    play("click");
    setError("");
    setLoading(true);

    try {
      if (tab === "mahasiswa") {
        const res = await fetch("/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nim, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.message);
          play("error");
          return;
        }
        localStorage.setItem("mahasiswa", JSON.stringify(data.user));
        play("success");
        router.push("/mahasiswa/dashboard");
      } else {
        const res = await fetch("/api/dosen/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nid, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.message);
          play("error");
          return;
        }
        localStorage.setItem("dosen", JSON.stringify(data.dosen));
        play("success");
        router.push("/dosen/dashboard");
      }
    } catch (err) {
      setError("Terjadi kesalahan. Coba lagi.");
      play("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col">
      {/* HEADER */}
      <div className="px-5 pt-10 pb-4 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-[#1a1a2e] flex items-center justify-center">
          <span className="text-white text-xs font-bold">D</span>
        </div>
        <span className="font-bold text-[#1a1a2e] text-base">Kelas D</span>
      </div>

      {/* CARD */}
      <div className="flex-1 flex items-center justify-center px-5 pb-10">
        <div className="w-full bg-white rounded-3xl shadow-[0_8px_40px_rgba(26,26,46,0.1)] p-6 space-y-6">

          {/* TITLE */}
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-bold text-[#1a1a2e]">Welcome Back</h1>
            <p className="text-sm text-gray-400">Access your academic workspace</p>
          </div>

          {/* TAB TOGGLE */}
          <div className="relative flex bg-[#F4F6F9] rounded-2xl p-1">
            <motion.div
              layout
              className="absolute top-1 bottom-1 w-1/2 bg-white rounded-xl shadow-sm"
              style={{ left: tab === "mahasiswa" ? "4px" : "calc(50%)" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            {(["mahasiswa", "dosen"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => handleTabChange(t)}
                className={`relative z-10 flex-1 py-2.5 text-xs font-bold tracking-wider uppercase transition-colors duration-200 ${
                  tab === t ? "text-[#1a1a2e]" : "text-gray-400"
                }`}
              >
                Login {t}
              </button>
            ))}
          </div>

          {/* FORM */}
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, x: tab === "mahasiswa" ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: tab === "mahasiswa" ? 20 : -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {/* NIM / NID INPUT */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold tracking-widest uppercase text-[#1a1a2e]">
                  {tab === "mahasiswa" ? "NIM Mahasiswa" : "NID Dosen"}
                </label>
                <div className="flex items-center gap-3 bg-[#F4F6F9] rounded-xl px-4 py-3 border border-transparent focus-within:border-[#1a1a2e] transition">
                  <MdOutlineBadge className="text-gray-400 text-lg shrink-0" />
                  <input
                    type="text"
                    placeholder={
                      tab === "mahasiswa"
                        ? "Enter your NIM number"
                        : "Enter your NID number"
                    }
                    value={tab === "mahasiswa" ? nim : nid}
                    onChange={(e) =>
                      tab === "mahasiswa"
                        ? setNim(e.target.value)
                        : setNid(e.target.value)
                    }
                    className="bg-transparent text-sm text-[#1a1a2e] placeholder-gray-400 outline-none w-full"
                  />
                </div>
              </div>

              {/* PASSWORD INPUT */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold tracking-widest uppercase text-[#1a1a2e]">
                  Password
                </label>
                <div className="flex items-center gap-3 bg-[#F4F6F9] rounded-xl px-4 py-3 border border-transparent focus-within:border-[#1a1a2e] transition">
                  <FiLock className="text-gray-400 text-lg shrink-0" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    className="bg-transparent text-sm text-[#1a1a2e] placeholder-gray-400 outline-none w-full"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-[#1a1a2e] transition shrink-0"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              {/* REMEMBER + FORGOT */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#1a1a2e]"
                  />
                  Remember me
                </label>
                <button className="text-xs font-semibold text-[#1a1a2e] tracking-wider uppercase">
                  Forgot Password?
                </button>
              </div>

              {/* ERROR */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-xs text-red-500 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-center"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SIGN IN BUTTON */}
              <motion.button
                onClick={handleLogin}
                disabled={loading}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-[#1a1a2e] hover:bg-[#2a2a4e] text-white font-semibold py-4 rounded-2xl transition disabled:opacity-60 text-sm tracking-wide"
              >
                {loading ? "Memproses..." : "Sign In"}
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* FOOTER */}
      <div className="pb-8 text-center space-y-2">
        <p className="text-xs text-gray-400">© 2026 CampusFlow Academic Systems</p>
        <div className="flex justify-center gap-6 text-xs text-[#1a1a2e] font-medium">
          <button>Privacy Policy</button>
          <button>Support</button>
          <button>Institutional Access</button>
        </div>
      </div>
    </div>
  );
}