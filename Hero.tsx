"use client";
import { useEffect, useState } from "react";

export default function Hero() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [mins, setMins] = useState(0);
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    const worldCupStart = new Date("2026-06-11T21:00:00Z");
    const tick = () => {
      const now = new Date();
      const diff = worldCupStart.getTime() - now.getTime();
      if (diff > 0) {
        setDays(Math.floor(diff / (1000 * 60 * 60 * 24)));
        setHours(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
        setMins(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
        setSecs(Math.floor((diff % (1000 * 60)) / 1000));
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative overflow-hidden pt-16 pb-12 text-center">
      {/* Decorative lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full opacity-20" style={{ background: "linear-gradient(to bottom, transparent, var(--gold), transparent)" }} />
        <div className="absolute top-8 left-0 right-0 h-px opacity-10" style={{ background: "linear-gradient(to right, transparent, var(--gold), transparent)" }} />
      </div>

      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono mb-6"
        style={{ background: "rgba(245,200,66,0.1)", border: "1px solid rgba(245,200,66,0.25)", color: "var(--gold)" }}>
        <span className="w-1.5 h-1.5 rounded-full bg-current live-dot" />
        FIFA WORLD CUP 2026
      </div>

      {/* Title */}
      <h1 className="font-display text-7xl sm:text-8xl md:text-9xl leading-none mb-2"
        style={{ background: "linear-gradient(135deg, #fff 30%, var(--gold) 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        MUNDIAL
      </h1>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-widest mb-4"
        style={{ color: "var(--gold)" }}>
        USA · CAN · MEX
      </h2>
      <p className="text-[var(--text-muted)] text-sm font-mono mb-10">
        11 de Junio — 19 de Julio, 2026 · 104 partidos · 48 selecciones
      </p>

      {/* Countdown */}
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        {[
          { val: days, label: "DÍAS" },
          { val: hours, label: "HRS" },
          { val: mins, label: "MIN" },
          { val: secs, label: "SEG" },
        ].map(({ val, label }, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-xl flex items-center justify-center font-display text-3xl sm:text-4xl glow-gold"
              style={{ background: "linear-gradient(135deg, var(--surface2), var(--bg3))", border: "1px solid var(--border)", color: "var(--gold)" }}>
              {String(val).padStart(2, "0")}
            </div>
            <span className="text-[10px] font-mono mt-1.5" style={{ color: "var(--text-muted)" }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Flags banner */}
      <div className="mt-10 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto text-2xl opacity-60">
        {["🇺🇸","🇨🇦","🇲🇽","🇦🇷","🇧🇷","🇩🇪","🇫🇷","🇪🇸","🇵🇹","🇳🇱","🇮🇹","🇧🇪","🇪🇳🇬","🇯🇵","🇲🇦","🇺🇾","🇨🇴","🇨🇭"].map((f, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.15}s` }} className="animate-float">{f}</span>
        ))}
      </div>
    </header>
  );
}
