"use client";
import { useEffect, useRef } from "react";

// Le fil lumineux central : il se remplit au fil du défilement.
export default function Spine() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const section = el?.parentElement;
    if (!el || !section) return;
    let raf = 0;
    const maj = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const vu = window.innerHeight * 0.6 - r.top;
      const p = Math.min(1, Math.max(0, vu / r.height));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(maj);
    };
    maj();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div ref={ref} className="spine" aria-hidden="true">
      <div className="spine-fill" />
      <span className="drop" />
    </div>
  );
}
