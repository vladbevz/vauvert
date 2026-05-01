"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const photos = [
  {
    src: "/images/burgers.webp",
    alt: "Burger maison",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/pokebowl.webp",
    alt: "Poké Bowl frais",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/pates.webp",
    alt: "Pâtes maison",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/platdujour.webp",
    alt: "Plat du jour",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/photo_2026-02-23_20-39-53.jpg",
    alt: "Le 438 restaurant",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/IMG_6956.PNG",
    alt: "Intérieur du restaurant",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Cuisine gastronomique",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    alt: "Ambiance restaurant",
    span: "col-span-2 row-span-1",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="gallery" ref={ref} className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--dark-surface)" }} />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C4993A, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4 block"
            style={{ color: "#C4993A" }}
          >
            En images
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold"
            style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
          >
            L&apos;art de la table
          </h2>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[220px]">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className={`relative overflow-hidden group cursor-pointer ${photo.span}`}
              style={{ borderRadius: "4px" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4"
                style={{
                  background: "linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)",
                }}
              >
                <span className="text-sm font-medium" style={{ color: "rgba(232,224,208,0.9)" }}>
                  {photo.alt}
                </span>
              </div>

              {/* Gold border on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ border: "1px solid rgba(196,153,58,0.5)", borderRadius: "4px" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
