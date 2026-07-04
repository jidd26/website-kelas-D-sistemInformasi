"use client";

import { useEffect, useState } from "react";

export function useTyping(
  texts: string[],
  typeSpeed = 120,
  pauseTime = 1200
) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [phase, setPhase] = useState<"typing" | "pause" | "deleting">("typing");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = texts[index];

    let timeout: NodeJS.Timeout;

    if (phase === "typing") {
      timeout = setTimeout(() => {
        const next = current.slice(0, charIndex + 1);
        setDisplay(next);
        setCharIndex(charIndex + 1);

        if (next === current) {
          setPhase("pause");
        }
      }, typeSpeed);
    }

    else if (phase === "pause") {
      timeout = setTimeout(() => {
        setPhase("deleting");
      }, pauseTime);
    }

    else if (phase === "deleting") {
      timeout = setTimeout(() => {
        const next = current.slice(0, charIndex - 1);
        setDisplay(next);
        setCharIndex(charIndex - 1);

        if (next === "") {
          setPhase("typing");
          setIndex((prev) => (prev + 1) % texts.length);
        }
      }, typeSpeed / 2);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, phase, index, texts, typeSpeed, pauseTime]);

  return display;
}