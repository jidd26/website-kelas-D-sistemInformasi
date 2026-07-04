import { useCallback } from "react";

export function useSound() {
  const play = useCallback((type: "click" | "success" | "error") => {
    const map = {
      click: "/sounds/click.wav",
      success: "/sounds/success.wav",
      error: "/sounds/erorr.wav",
    };
    const audio = new Audio(map[type]);
    audio.volume = 0.5;
    audio.play().catch(() => {}); // catch biar ga error kalau browser block
  }, []);

  return { play };
}