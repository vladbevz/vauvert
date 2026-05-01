"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Clock, Dog, Accessibility, Leaf } from "lucide-react";

const hours = [
  { day: "Lundi", time: "11h00 – 15h00" },
  { day: "Mardi", time: "11h00 – 15h00" },
  { day: "Mercredi", time: "11h00 – 15h00" },
  { day: "Jeudi", time: "11h00 – 15h00" },
  { day: "Vendredi", time: "11h00 – 15h00" },
  { day: "Samedi", time: "Fermé", closed: true },
  { day: "Dimanche", time: "Fermé", closed: true },
];

const amenities = [
  { icon: Dog, label: "Dog-friendly" },
  { icon: Accessibility, label: "Accès PMR" },
  { icon: Leaf, label: "Options végétariennes & véganes" },
  { icon: MapPin, label: "Parking gratuit" },
];

function getCurrentDay() {
  const days = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  return days[new Date().getDay()];
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const today = getCurrentDay();

  return (
    <section id="contact" ref={ref} className="relative py-28 lg:py-36 overflow-hidden">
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
            Informations pratiques
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold"
            style={{ fontFamily: "var(--font-playfair)", color: "#F5F0E8" }}
          >
            Nous trouver
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Address */}
            <div
              className="p-6 flex gap-4"
              style={{
                background: "var(--dark-card)",
                border: "1px solid rgba(196,153,58,0.15)",
                borderRadius: "4px",
              }}
            >
              <MapPin size={20} className="mt-1 flex-shrink-0" style={{ color: "#C4993A" }} />
              <div>
                <div
                  className="font-semibold text-sm mb-1 tracking-wider uppercase"
                  style={{ color: "rgba(196,153,58,0.8)" }}
                >
                  Adresse
                </div>
                <div className="text-base" style={{ color: "#F5F0E8" }}>
                  438 Chemin d&apos;Aubord
                </div>
                <div style={{ color: "rgba(232,224,208,0.6)" }}>30600 Vauvert, France</div>
              </div>
            </div>

            {/* Phone */}
            <div
              className="p-6 flex gap-4"
              style={{
                background: "var(--dark-card)",
                border: "1px solid rgba(196,153,58,0.15)",
                borderRadius: "4px",
              }}
            >
              <Phone size={20} className="mt-1 flex-shrink-0" style={{ color: "#C4993A" }} />
              <div>
                <div
                  className="font-semibold text-sm mb-1 tracking-wider uppercase"
                  style={{ color: "rgba(196,153,58,0.8)" }}
                >
                  Téléphone
                </div>
                <a
                  href="tel:+33698327523"
                  className="text-base transition-colors hover:text-[#C4993A]"
                  style={{ color: "#F5F0E8" }}
                >
                  +33 6 98 32 75 23
                </a>
              </div>
            </div>

            {/* Hours */}
            <div
              className="p-6"
              style={{
                background: "var(--dark-card)",
                border: "1px solid rgba(196,153,58,0.15)",
                borderRadius: "4px",
              }}
            >
              <div className="flex gap-4 mb-5">
                <Clock size={20} className="mt-1 flex-shrink-0" style={{ color: "#C4993A" }} />
                <div
                  className="font-semibold text-sm tracking-wider uppercase"
                  style={{ color: "rgba(196,153,58,0.8)" }}
                >
                  Horaires
                </div>
              </div>
              <div className="space-y-2.5 ml-9">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between"
                    style={{
                      paddingBottom: "0.625rem",
                      borderBottom: "1px solid rgba(196,153,58,0.08)",
                    }}
                  >
                    <span
                      className="text-sm font-medium"
                      style={{
                        color: h.day === today ? "#C4993A" : "rgba(232,224,208,0.7)",
                        fontWeight: h.day === today ? 600 : 400,
                      }}
                    >
                      {h.day}
                      {h.day === today && (
                        <span
                          className="ml-2 text-xs px-2 py-0.5"
                          style={{
                            background: "rgba(196,153,58,0.15)",
                            color: "#C4993A",
                            borderRadius: "2px",
                          }}
                        >
                          Aujourd&apos;hui
                        </span>
                      )}
                    </span>
                    <span
                      className="text-sm"
                      style={{ color: h.closed ? "rgba(232,224,208,0.25)" : "rgba(232,224,208,0.7)" }}
                    >
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="grid grid-cols-2 gap-3">
              {amenities.map((a) => (
                <div
                  key={a.label}
                  className="flex items-center gap-3 px-4 py-3"
                  style={{
                    background: "var(--dark-card)",
                    border: "1px solid rgba(196,153,58,0.1)",
                    borderRadius: "4px",
                  }}
                >
                  <a.icon size={16} style={{ color: "#C4993A", flexShrink: 0 }} />
                  <span className="text-xs" style={{ color: "rgba(232,224,208,0.65)" }}>
                    {a.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div
              className="overflow-hidden h-full min-h-[450px]"
              style={{
                borderRadius: "4px",
                border: "1px solid rgba(196,153,58,0.2)",
              }}
            >
              <iframe
                title="Le 438 sur la carte"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2889.123456789!2d4.278!3d43.695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12b41d6f5b8c1c00%3A0x0!2s438+Chemin+d%27Aubord%2C+30600+Vauvert%2C+France!5e0!3m2!1sfr!2sfr!4v1700000000000"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "invert(90%) hue-rotate(180deg) saturate(0.3) brightness(0.85)",
                  minHeight: "450px",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Map CTA */}
            <div className="mt-4 flex gap-3">
              <a
                href="https://maps.google.com/?q=438+Chemin+d'Aubord,+30600+Vauvert,+France"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:opacity-85"
                style={{
                  background: "linear-gradient(135deg, #9A7520, #C4993A, #E8C060)",
                  color: "#0A0A0A",
                  borderRadius: "2px",
                }}
              >
                <MapPin size={16} />
                Itinéraire
              </a>
              <a
                href="tel:+33698327523"
                className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:border-[#C4993A] hover:text-[#C4993A]"
                style={{
                  border: "1px solid rgba(196,153,58,0.35)",
                  color: "rgba(232,224,208,0.8)",
                  borderRadius: "2px",
                }}
              >
                <Phone size={16} />
                Appeler
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
