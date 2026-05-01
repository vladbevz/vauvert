"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Notre histoire", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Galerie", href: "#gallery" },
  { label: "Avis", href: "#testimonials" },
  { label: "Nous trouver", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(10,10,10,0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(196,153,58,0.15)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20">
          <button onClick={() => handleNav("#hero")} className="flex items-center gap-3 group">
            <Image
              src="/images/logo-le438-white.PNG"
              alt="Le 438"
              width={48}
              height={48}
              className="object-contain transition-opacity group-hover:opacity-80"
            />
          </button>

          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => handleNav(l.href)}
                  className="text-sm font-medium tracking-widest uppercase transition-colors duration-300 hover:text-[#C4993A]"
                  style={{ color: "rgba(232,224,208,0.85)", letterSpacing: "0.1em" }}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <a
            href="tel:+33698327523"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:opacity-90"
            style={{
              background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
              color: "#0A0A0A",
              borderRadius: "2px",
              letterSpacing: "0.08em",
            }}
          >
            Réserver
          </a>

          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            style={{ color: "var(--text-primary)" }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-500"
        style={{
          background: "rgba(10,10,10,0.98)",
          backdropFilter: "blur(16px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transform: open ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-10 pt-20">
          <Image
            src="/images/logo-le438-white.PNG"
            alt="Le 438"
            width={80}
            height={80}
            className="object-contain mb-4"
          />
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-2xl font-light tracking-widest uppercase transition-colors hover:text-[#C4993A]"
              style={{ fontFamily: "var(--font-playfair)", color: "var(--text-primary)" }}
            >
              {l.label}
            </button>
          ))}
          <a
            href="tel:+33698327523"
            className="mt-6 px-8 py-3 text-sm font-semibold tracking-widest uppercase"
            style={{
              background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
              color: "#0A0A0A",
              borderRadius: "2px",
            }}
          >
            Appeler
          </a>
        </div>
      </div>
    </>
  );
}
