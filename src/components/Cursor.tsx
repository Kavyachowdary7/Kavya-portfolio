"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener("mousemove", onMove);

    let raf: number;
    const animate = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (dot.current) { dot.current.style.left = mx + "px"; dot.current.style.top = my + "px"; }
      if (ring.current) { ring.current.style.left = rx + "px"; ring.current.style.top = ry + "px"; }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => { if (ring.current) { ring.current.style.width = "60px"; ring.current.style.height = "60px"; ring.current.style.opacity = "0.8"; } };
    const onLeave = () => { if (ring.current) { ring.current.style.width = "36px"; ring.current.style.height = "36px"; ring.current.style.opacity = "0.5"; } };
    document.querySelectorAll("a, button, [data-hover]").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => { document.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dot} style={{ position: "fixed", width: 10, height: 10, background: "var(--orange)", borderRadius: "50%", pointerEvents: "none", zIndex: 9999, transform: "translate(-50%,-50%)", mixBlendMode: "difference" }} />
      <div ref={ring} style={{ position: "fixed", width: 36, height: 36, border: "1px solid var(--orange)", borderRadius: "50%", pointerEvents: "none", zIndex: 9998, transform: "translate(-50%,-50%)", opacity: 0.5, transition: "width 0.3s ease, height 0.3s ease, opacity 0.3s ease" }} />
    </>
  );
}
