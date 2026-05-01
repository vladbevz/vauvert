"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(pct);
      setVisible(scrollTop > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Progress bar */}
      <div
        className="fixed top-0 left-0 h-0.5 z-[60] transition-all duration-150"
        style={{
          width: `${progress}%`,
          background: "linear-gradient(90deg, #9A7520, #C4993A, #E8C060)",
        }}
      />

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 flex items-center justify-center transition-all duration-300 hover:opacity-80 hover:scale-110"
        style={{
          background: "linear-gradient(135deg, #9A7520, #C4993A)",
          borderRadius: "50%",
          opacity: visible ? 1 : 0,
          pointerEvents: visible ? "all" : "none",
          transform: visible ? "scale(1)" : "scale(0.8)",
          boxShadow: "0 4px 20px rgba(196,153,58,0.4)",
        }}
        aria-label="Retour en haut"
      >
        <ChevronUp size={20} color="#0A0A0A" />
      </button>
    </>
  );
}
