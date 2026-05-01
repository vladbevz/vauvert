export default function AnnouncementBar() {
  return (
    <div
      className="w-full py-2.5 text-center text-xs font-semibold tracking-[0.2em] uppercase"
      style={{
        background: "linear-gradient(90deg, #9A7520, #C4993A, #E8C060, #C4993A, #9A7520)",
        backgroundSize: "200% auto",
        color: "#0A0A0A",
      }}
    >
      <span className="hidden sm:inline">
        Ouvert du lundi au vendredi&nbsp;&nbsp;•&nbsp;&nbsp;11h00 – 15h00&nbsp;&nbsp;•&nbsp;&nbsp;Menu du jour à 10€ — Pâtes + boisson + glace à volonté
      </span>
      <span className="sm:hidden">
        Lun–Ven 11h–15h&nbsp;&nbsp;•&nbsp;&nbsp;Menu 10€
      </span>
    </div>
  );
}
