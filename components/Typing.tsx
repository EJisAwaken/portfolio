"use client";
import { useEffect, useRef, useState } from "react";

// Tape le texte lettre par lettre quand il entre à l'écran.
export default function Typing({ texte }: { texte: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(texte.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = setInterval(() => {
        setN((v) => {
          if (v >= texte.length) {
            clearInterval(timer);
            return v;
          }
          return v + 1;
        });
      }, 90);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [texte]);

  return (
    <span ref={ref} aria-label={texte}>
      <span aria-hidden="true">{texte.slice(0, n)}</span>
      <span className="cur" aria-hidden="true">_</span>
    </span>
  );
}
