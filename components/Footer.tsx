import Image from "next/image";
import { Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative" style={{ background: "#080808", borderTop: "1px solid rgba(196,153,58,0.12)" }}>
      {/* Top gold line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C4993A 30%, #E8C060 50%, #C4993A 70%, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/images/logo-le438-white.PNG"
              alt="Le 438"
              width={64}
              height={64}
              className="object-contain mb-5"
            />
            <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(232,224,208,0.5)" }}>
              Restaurant à Vauvert. Cuisine généreuse, produits frais, ambiance chaleureuse.
              Une adresse fondée avec passion en 2022.
            </p>
            <a
              href="https://www.facebook.com/p/Le-438-100093202087552/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[#C4993A]"
              style={{ color: "rgba(232,224,208,0.5)" }}
            >
              <span className="text-base">f</span>
              Suivre sur Facebook
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-6"
              style={{ color: "#C4993A" }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Notre histoire", href: "#about" },
                { label: "Menu", href: "#menu" },
                { label: "Galerie", href: "#gallery" },
                { label: "Avis clients", href: "#testimonials" },
                { label: "Nous trouver", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors hover:text-[#C4993A]"
                    style={{ color: "rgba(232,224,208,0.5)" }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-6"
              style={{ color: "#C4993A" }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: "#C4993A" }} />
                <span className="text-sm" style={{ color: "rgba(232,224,208,0.55)" }}>
                  438 Chemin d&apos;Aubord<br />
                  30600 Vauvert, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="flex-shrink-0" style={{ color: "#C4993A" }} />
                <a
                  href="tel:+33698327523"
                  className="text-sm transition-colors hover:text-[#C4993A]"
                  style={{ color: "rgba(232,224,208,0.55)" }}
                >
                  +33 6 98 32 75 23
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4
              className="text-xs font-semibold tracking-[0.2em] uppercase mb-6"
              style={{ color: "#C4993A" }}
            >
              Horaires
            </h4>
            <div className="flex items-start gap-3 mb-4">
              <Clock size={15} className="mt-0.5 flex-shrink-0" style={{ color: "#C4993A" }} />
              <div className="text-sm space-y-1.5" style={{ color: "rgba(232,224,208,0.55)" }}>
                <div>Lundi – Vendredi</div>
                <div className="font-medium" style={{ color: "rgba(196,153,58,0.8)" }}>11h00 – 15h00</div>
                <div className="mt-3">Samedi & Dimanche</div>
                <div style={{ color: "rgba(232,224,208,0.3)" }}>Fermé</div>
              </div>
            </div>

            <div
              className="mt-6 px-4 py-3 text-sm"
              style={{
                background: "rgba(196,153,58,0.08)",
                border: "1px solid rgba(196,153,58,0.2)",
                borderRadius: "2px",
                color: "#C4993A",
              }}
            >
              <span className="font-semibold">Menu du jour à 10€</span>
              <br />
              <span className="text-xs opacity-70">Pâtes + boisson + glace à volonté</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(196,153,58,0.08)" }}
        >
          <p className="text-xs" style={{ color: "rgba(232,224,208,0.25)" }}>
            © {currentYear} Le 438 — Tous droits réservés
          </p>
          <p className="text-xs" style={{ color: "rgba(232,224,208,0.2)" }}>
            Vauvert, Gard, Occitanie
          </p>
        </div>
      </div>
    </footer>
  );
}
