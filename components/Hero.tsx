"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  }, []);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          opacity: videoLoaded ? 1 : 0,
          transition: "opacity 1s ease",
        }}
        muted
        loop
        playsInline
        preload="auto"
        onCanPlay={() => setVideoLoaded(true)}
      >
        <source src="/images/burger prefere.mp4" type="video/mp4" />
      </video>

      {/* Fallback image while video loads */}
      {!videoLoaded && (
        <Image
          src="/images/hero-bg.png"
          alt="Le 438"
          fill
          className="object-cover"
          priority
        />
      )}

      {/* Gradient overlays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 40%, rgba(10,10,10,0.75) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(10,10,10,0.5) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8"
        >
          <Image
            src="/images/logo-le438-white.PNG"
            alt="Le 438"
            width={120}
            height={120}
            className="object-contain"
            priority
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-4"
        >
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase"
            style={{ color: "#C4993A" }}
          >
            Restaurant • Vauvert
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
          style={{
            fontFamily: "var(--font-playfair)",
            color: "#F5F0E8",
            textShadow: "0 2px 40px rgba(0,0,0,0.5)",
          }}
        >
          Le goût du{" "}
          <em
            className="not-italic"
            style={{
              background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            vrai
          </em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl font-light max-w-xl mb-10 leading-relaxed"
          style={{ color: "rgba(232,224,208,0.8)" }}
        >
          Produits frais, portions généreuses, accueil chaleureux.
          <br />
          Du lundi au vendredi, de 11h à 15h.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            onClick={() => document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:opacity-90 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
              color: "#0A0A0A",
              borderRadius: "2px",
              letterSpacing: "0.12em",
            }}
          >
            Découvrir le menu
          </button>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:border-[#C4993A] hover:text-[#C4993A]"
            style={{
              border: "1px solid rgba(196,153,58,0.5)",
              color: "rgba(232,224,208,0.85)",
              borderRadius: "2px",
              letterSpacing: "0.12em",
            }}
          >
            Nous trouver
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex gap-12 mt-16 pt-10"
          style={{ borderTop: "1px solid rgba(196,153,58,0.2)" }}
        >
          {[
            { value: "4.9", label: "sur Google" },
            { value: "5.0", label: "sur TripAdvisor" },
            { value: "10€", label: "Menu du jour" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl md:text-3xl font-bold"
                style={{
                  fontFamily: "var(--font-playfair)",
                  background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div className="text-xs tracking-wider mt-1" style={{ color: "rgba(232,224,208,0.5)" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: "rgba(196,153,58,0.6)" }}>
          Découvrir
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={20} style={{ color: "#C4993A" }} />
        </motion.div>
      </motion.button>
    </section>
  );
}
