"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    author: "Marie L.",
    rating: 5,
    text: "Un endroit magnifique avec une cuisine généreuse et savoureuse. Les pâtes sont délicieuses et le service impeccable. Je reviens chaque semaine !",
    platform: "Google",
    date: "Février 2026",
  },
  {
    author: "Thomas G.",
    rating: 5,
    text: "Produits frais, bien préparés, pour un prix imbattable. Le menu à 10€ avec pâtes + boisson + glace à volonté, c'est exceptionnel. Bravo à toute l'équipe.",
    platform: "Google",
    date: "Janvier 2026",
  },
  {
    author: "Sophie M.",
    rating: 5,
    text: "Accueil chaleureux, propreté irréprochable, portions généreuses. C'est simple mais tellement bien préparé. Une adresse de quartier comme on n'en fait plus.",
    platform: "TripAdvisor",
    date: "Mars 2026",
  },
  {
    author: "Julien P.",
    rating: 5,
    text: "Le meilleur rapport qualité-prix de la région. Burgers juteux, pokébowls frais, et le plat du jour change chaque jour. Service rapide et souriant.",
    platform: "Google",
    date: "Décembre 2025",
  },
  {
    author: "Isabelle R.",
    rating: 5,
    text: "Je suis végétarienne et j'ai toujours trouvé des options délicieuses ici. L'ambiance est agréable, la terrasse est parfaite pour déjeuner au soleil.",
    platform: "TripAdvisor",
    date: "Avril 2026",
  },
  {
    author: "Antoine B.",
    rating: 5,
    text: "Bon, rapide et très sympathique. Exactement ce qu'on cherche pour une pause déjeuner. Kateryna et son équipe font un travail remarquable.",
    platform: "Google",
    date: "Novembre 2025",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < count ? "#C4993A" : "transparent"}
          style={{ color: "#C4993A" }}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" ref={ref} className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--dark)" }} />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C4993A, transparent)" }}
      />

      {/* Decorative large quote */}
      <div
        className="absolute right-10 top-20 text-[20rem] font-bold leading-none select-none pointer-events-none"
        style={{
          fontFamily: "var(--font-playfair)",
          color: "rgba(196,153,58,0.03)",
          lineHeight: 1,
        }}
      >
        &ldquo;
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4 block"
            style={{ color: "#C4993A" }}
          >
            Ce qu&apos;ils disent
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
          >
            Ils nous font confiance
          </h2>
        </motion.div>

        {/* Global ratings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-20 py-8"
          style={{ borderBottom: "1px solid rgba(196,153,58,0.12)" }}
        >
          {[
            { platform: "Google", rating: "4.9", stars: 5, count: "50+" },
            { platform: "TripAdvisor", rating: "5.0", stars: 5, count: "30+" },
          ].map((p) => (
            <div key={p.platform} className="flex items-center gap-5">
              <div>
                <div
                  className="text-4xl font-bold"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {p.rating}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating count={p.stars} />
                  <span className="text-xs" style={{ color: "rgba(232,224,208,0.4)" }}>
                    {p.count} avis
                  </span>
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold tracking-widest uppercase" style={{ color: "rgba(232,224,208,0.6)" }}>
                  {p.platform}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.author}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              className="relative p-7 group hover:border-[rgba(196,153,58,0.3)] transition-all duration-300"
              style={{
                background: "var(--dark-card)",
                border: "1px solid rgba(196,153,58,0.1)",
                borderRadius: "4px",
              }}
            >
              <Quote
                size={24}
                className="mb-4 opacity-40"
                style={{ color: "#C4993A" }}
              />
              <p
                className="text-sm leading-relaxed mb-6 line-clamp-3"
                style={{ color: "rgba(232,224,208,0.7)" }}
              >
                {r.text}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#F5F0E8" }}
                  >
                    {r.author}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "rgba(232,224,208,0.35)" }}>
                    {r.date}
                  </div>
                </div>
                <div className="text-right">
                  <StarRating count={r.rating} />
                  <div className="text-xs mt-1" style={{ color: "rgba(196,153,58,0.5)" }}>
                    {r.platform}
                  </div>
                </div>
              </div>

              {/* Top accent line on hover */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(90deg, transparent, #C4993A, transparent)" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
