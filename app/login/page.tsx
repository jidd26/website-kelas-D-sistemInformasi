"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nim, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    // simpan user
    localStorage.setItem("user", JSON.stringify(data.user));

    alert("Login sukses");

    // 🔥 AUTO REDIRECT KE SCAN
    router.push("/mahasiswa/scan");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Login Mahasiswa</h1>

      <input
        placeholder="NIM"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}