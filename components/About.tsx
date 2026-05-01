"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Leaf, Clock, Star, Heart } from "lucide-react";

const values = [
  {
    icon: Leaf,
    title: "Produits frais",
    desc: "Chaque assiette est préparée avec des ingrédients sélectionnés pour leur fraîcheur et leur qualité.",
  },
  {
    icon: Clock,
    title: "Fait maison",
    desc: "Pas de compromis sur la qualité : tout est cuisiné sur place, chaque jour, avec soin.",
  },
  {
    icon: Star,
    title: "Noté 4.9 / 5",
    desc: "La confiance de nos clients, construite assiette après assiette depuis notre ouverture en 2022.",
  },
  {
    icon: Heart,
    title: "Accueil familial",
    desc: "Une adresse de quartier fondée avec passion, où chaque client est reçu comme à la maison.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--dark-surface)" }} />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C4993A, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span
                className="text-xs font-semibold tracking-[0.3em] uppercase mb-4 block"
                style={{ color: "#C4993A" }}
              >
                Notre histoire
              </span>
              <h2
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8"
                style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
              >
                Une cuisine sincère,{" "}
                <em
                  className="italic"
                  style={{
                    background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  une adresse
                  <br />à part
                </em>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-5 text-base leading-relaxed"
              style={{ color: "rgba(232,224,208,0.7)" }}
            >
              <p>
                Né en 2022 d&apos;une idée simple et d&apos;une envie sincère, <strong className="text-[#C4993A] font-semibold">Le 438</strong> s&apos;est
                imposé comme <em>la</em> table incontournable de Vauvert. Kateryna et sa famille ont
                voulu créer un lieu où la qualité prime sur la quantité, et où chaque midi devient
                un vrai moment de plaisir.
              </p>
              <p>
                Situé au 438 Chemin d&apos;Aubord, notre restaurant propose une carte courte et
                généreuse : burgers, pâtes, pokébowls et plats du jour cuisinés avec des produits
                frais, renouvelés selon les saisons.
              </p>
              <p>
                Terrasse ombragée, accueil chien, parking gratuit — tout est pensé pour que vous
                vous sentiez bien, le temps d&apos;une pause méritée.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              {["Végétarien", "Végan", "Halal", "Dog-friendly", "Accessible PMR", "Terrasse"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-xs font-medium tracking-wider"
                    style={{
                      border: "1px solid rgba(196,153,58,0.3)",
                      color: "rgba(196,153,58,0.9)",
                      borderRadius: "2px",
                    }}
                  >
                    {tag}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[500px] lg:h-[620px]">
              <div className="absolute top-0 left-0 right-0 bottom-16 overflow-hidden" style={{ borderRadius: "4px" }}>
                <Image
                  src="/images/photo_2026-02-23_20-39-53.jpg"
                  alt="Le 438 restaurant"
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(10,10,10,0.4) 0%, transparent 50%)",
                  }}
                />
              </div>

              <div
                className="absolute bottom-0 right-0 w-48 h-48 overflow-hidden border-4"
                style={{ borderColor: "#0A0A0A", borderRadius: "4px" }}
              >
                <Image
                  src="/images/IMG_6956.PNG"
                  alt="Intérieur Le 438"
                  fill
                  className="object-cover"
                />
              </div>

              <div
                className="absolute -bottom-6 left-6 px-6 py-4"
                style={{
                  background: "var(--dark-card)",
                  border: "1px solid rgba(196,153,58,0.2)",
                  borderRadius: "4px",
                }}
              >
                <div
                  className="text-3xl font-bold"
                  style={{
                    fontFamily: "var(--font-playfair)",
                    background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Depuis 2022
                </div>
                <div className="text-xs tracking-wider mt-1" style={{ color: "rgba(232,224,208,0.5)" }}>
                  Une adresse de confiance
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-28">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              className="p-6 group hover:border-[rgba(196,153,58,0.4)] transition-all duration-300"
              style={{
                background: "var(--dark-card)",
                border: "1px solid rgba(196,153,58,0.1)",
                borderRadius: "4px",
              }}
            >
              <v.icon
                size={24}
                className="mb-4"
                style={{ color: "#C4993A" }}
              />
              <h3
                className="text-base font-bold mb-2"
                style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
              >
                {v.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "rgba(232,224,208,0.55)" }}>
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
