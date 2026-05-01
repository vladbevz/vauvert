"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";

const categories = [
  {
    id: "burgers",
    label: "Burgers",
    image: "/images/burgers.webp",
    unsplash: null,
    desc: "Généreux, fondants, avec des viandes sélectionnées et des sauces maison. Nos burgers sont une institution.",
    highlight: "Le préféré de la maison",
    items: [
      { name: "Burger Classic", desc: "Steak haché, fromage fondu, salade, tomate, sauce maison" },
      { name: "Burger Spécial", desc: "Double steak, bacon croustillant, cheddar, oignons caramélisés" },
      { name: "Burger Végétarien", desc: "Galette végétale, avocat, légumes grillés, sauce yaourt" },
    ],
  },
  {
    id: "pates",
    label: "Pâtes",
    image: "/images/pates.webp",
    unsplash: null,
    desc: "Cuites al dente, nappées de sauces préparées chaque matin avec des ingrédients frais.",
    highlight: "Incluses dans le menu 10€",
    items: [
      { name: "Bolognaise", desc: "Viande mijotée, tomates, herbes fraîches" },
      { name: "4 Fromages", desc: "Gorgonzola, parmesan, emmental, chèvre" },
      { name: "Tomate-Basilic", desc: "Coulis maison, basilic frais, huile d'olive" },
      { name: "Pesto", desc: "Basilic, pignons, parmesan, ail confit" },
    ],
  },
  {
    id: "pokebowls",
    label: "Poké Bowls",
    image: "/images/pokebowl.webp",
    unsplash: null,
    desc: "Frais, colorés, personnalisables. Un voyage gustatif dans chaque bol, avec des produits de saison.",
    highlight: "Option saine & savoureuse",
    items: [
      { name: "Poké Saumon", desc: "Riz vinaigré, saumon mariné, avocat, edamame, sauce sésame" },
      { name: "Poké Thon", desc: "Riz, thon, mangue, concombre, sauce spicy" },
      { name: "Poké Végétal", desc: "Riz, tofu grillé, légumes croquants, sauce tamari" },
    ],
  },
  {
    id: "plat",
    label: "Plat du jour",
    image: "/images/platdujour.webp",
    unsplash: null,
    desc: "Chaque midi, une surprise. Nos plats du jour sont composés selon les arrivages et l'inspiration du chef.",
    highlight: "Renouvelé chaque matin",
    items: [
      { name: "Plat du jour", desc: "Composé selon les arrivages frais du matin" },
      { name: "Selon la saison", desc: "Viandes, poissons, légumes — toujours locaux" },
    ],
  },
];

const deal = {
  price: "10€",
  title: "Le Menu du Jour",
  desc: "Pâtes au choix + boisson + crème glacée à volonté",
  note: "Du lundi au vendredi, 11h–15h",
};

export default function Menu() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("burgers");

  const active = categories.find((c) => c.id === activeCategory)!;

  return (
    <section id="menu" ref={ref} className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--dark)" }} />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C4993A, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase mb-4 block"
            style={{ color: "#C4993A" }}
          >
            La Carte
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold"
            style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
          >
            Nos créations
          </h2>
        </motion.div>

        {/* Deal banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mb-20 p-8 md:p-12 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(154,117,32,0.15), rgba(196,153,58,0.08), rgba(232,192,96,0.12))",
            border: "1px solid rgba(196,153,58,0.3)",
            borderRadius: "4px",
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, #C4993A 50%, transparent)" }}
          />
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-16">
            <div className="text-center">
              <div
                className="text-6xl md:text-8xl font-bold"
                style={{
                  fontFamily: "var(--font-playfair)",
                  background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {deal.price}
              </div>
              <div className="text-xs tracking-widest uppercase mt-2" style={{ color: "rgba(196,153,58,0.6)" }}>
                Le prix
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3
                className="text-2xl md:text-3xl font-bold mb-3"
                style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
              >
                {deal.title}
              </h3>
              <p className="text-lg mb-4" style={{ color: "rgba(232,224,208,0.75)" }}>
                {deal.desc}
              </p>
              <span
                className="inline-flex items-center gap-2 text-sm font-medium tracking-wider"
                style={{ color: "#C4993A" }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "#C4993A" }}
                />
                {deal.note}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-6 py-3 text-sm font-semibold tracking-widest uppercase transition-all duration-300"
              style={{
                background:
                  activeCategory === cat.id
                    ? "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)"
                    : "transparent",
                color: activeCategory === cat.id ? "#0A0A0A" : "rgba(232,224,208,0.6)",
                border: activeCategory === cat.id
                  ? "1px solid transparent"
                  : "1px solid rgba(196,153,58,0.25)",
                borderRadius: "2px",
              }}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Active category */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
        >
          {/* Image */}
          <div className="relative h-72 md:h-96 lg:h-[480px] overflow-hidden" style={{ borderRadius: "4px" }}>
            <Image
              src={active.image}
              alt={active.label}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 60%)",
              }}
            />
            <div className="absolute bottom-6 left-6">
              <span
                className="px-4 py-2 text-xs font-semibold tracking-wider"
                style={{
                  background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
                  color: "#0A0A0A",
                  borderRadius: "2px",
                }}
              >
                {active.highlight}
              </span>
            </div>
          </div>

          {/* Items */}
          <div>
            <h3
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
            >
              {active.label}
            </h3>
            <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(232,224,208,0.65)" }}>
              {active.desc}
            </p>

            <div className="space-y-4">
              {active.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-4 p-5 group hover:border-[rgba(196,153,58,0.3)] transition-all duration-300"
                  style={{
                    background: "var(--dark-card)",
                    border: "1px solid rgba(196,153,58,0.1)",
                    borderRadius: "4px",
                  }}
                >
                  <ChevronRight
                    size={16}
                    className="mt-1 flex-shrink-0 transition-colors group-hover:text-[#C4993A]"
                    style={{ color: "rgba(196,153,58,0.5)" }}
                  />
                  <div>
                    <div
                      className="font-semibold text-sm mb-1"
                      style={{ color: "#F5F0E8" }}
                    >
                      {item.name}
                    </div>
                    <div className="text-sm" style={{ color: "rgba(232,224,208,0.5)" }}>
                      {item.desc}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Full menu CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-sm mb-4" style={{ color: "rgba(232,224,208,0.45)" }}>
            Menu complet disponible sur place
          </p>
          <a
            href="tel:+33698327523"
            className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:opacity-85"
            style={{
              border: "1px solid rgba(196,153,58,0.4)",
              color: "#C4993A",
              borderRadius: "2px",
            }}
          >
            Nous appeler pour en savoir plus
          </a>
        </motion.div>
      </div>
    </section>
  );
}
