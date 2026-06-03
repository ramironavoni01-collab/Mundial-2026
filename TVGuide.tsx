"use client";
import { useState } from "react";
import { GROUP_MATCHES, TEAMS, PLATFORM_COLORS, PLATFORM_LOGOS, Match, Platform } from "@/lib/data";

const PLATFORMS: Platform[] = ["TyC Sports", "TV Pública", "Disney+", "Flow", "DirecTV GO"];

const PLATFORM_DESCRIPTIONS: Record<Platform, string> = {
  "TyC Sports": "Cable/Satélite · TyC Sports HD",
  "TV Pública": "Aire gratuito · Canal 7",
  "Disney+": "Streaming · disney.com/mundial",
  "Flow": "Streaming Cablevision · flow.com.ar",
  "DirecTV GO": "Streaming DirecTV · directvgo.com",
  "Claro Video": "Streaming Claro · clarovideo.com",
  "Peacock": "Streaming NBCUniversal",
};

const PLATFORM_TYPES: Record<Platform, "cable" | "gratis" | "streaming"> = {
  "TyC Sports": "cable",
  "TV Pública": "gratis",
  "Disney+": "streaming",
  "Flow": "streaming",
  "DirecTV GO": "streaming",
  "Claro Video": "streaming",
  "Peacock": "streaming",
};

function PlatformCard({ platform }: { platform: Platform }) {
  const color = PLATFORM_COLORS[platform];
  const label = PLATFORM_LOGOS[platform];
  const desc = PLATFORM_DESCRIPTIONS[platform];
  const type = PLATFORM_TYPES[platform];
  const matchCount = GROUP_MATCHES.filter(m => m.platforms.includes(platform)).length;

  return (
    <div className="card p-5 rounded-xl group hover:scale-[1.02] transition-all duration-200 cursor-pointer"
      style={{ borderColor: color + "33" }}>
      <div className="flex items-start justify-between mb-3">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center font-display text-lg font-bold"
          style={{ background: color + "22", color, border: `1px solid ${color}44` }}>
          {label}
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${
          type === "gratis" ? "bg-green-500/20 text-green-400 border border-green-500/30" :
          type === "cable" ? "bg-blue-500/20 text-blue-400 border border-blue-500/30" :
          "bg-purple-500/20 text-purple-400 border border-purple-500/30"
        }`}>
          {type === "gratis" ? "GRATIS" : type === "cable" ? "CABLE" : "STREAMING"}
        </span>
      </div>
      <div className="font-semibold mb-0.5">{platform}</div>
      <div className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{desc}</div>
      <div className="flex items-center justify-between pt-2" style={{ borderTop: "1px solid var(--border2)" }}>
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{matchCount} partidos</span>
        <div className="w-full max-w-[100px] ml-3 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface2)" }}>
          <div className="h-full rounded-full" style={{ width: `${(matchCount / GROUP_MATCHES.length) * 100}%`, background: color }} />
        </div>
      </div>
    </div>
  );
}

function MatchRow({ match }: { match: Match }) {
  const home = TEAMS[match.homeTeam];
  const away = TEAMS[match.awayTeam];
  if (!home || !away) return null;

  return (
    <div className="flex items-center gap-4 py-3 px-4 hover:bg-white/5 rounded-xl transition-colors"
      style={{ borderBottom: "1px solid var(--border2)" }}>
      <div className="w-20 flex-shrink-0">
        <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
          {new Date(match.date).toLocaleDateString("es-AR", { day: "numeric", month: "short" })}
        </div>
        <div className="text-xs font-mono font-bold" style={{ color: match.group === "B" && (match.homeTeam === "ARG" || match.awayTeam === "ARG") ? "var(--argentina)" : "var(--gold)" }}>
          GRP {match.group}
        </div>
      </div>

      <div className="flex items-center gap-2 flex-1 min-w-0">
        <span className="text-lg flex-shrink-0">{home.flag}</span>
        <span className="text-sm font-medium truncate">{home.name}</span>
        <span className="text-xs font-mono px-1.5 py-0.5 rounded" style={{ background: "var(--surface2)", color: "var(--text-muted)" }}>VS</span>
        <span className="text-sm font-medium truncate">{away.name}</span>
        <span className="text-lg flex-shrink-0">{away.flag}</span>
        {(match.homeTeam === "ARG" || match.awayTeam === "ARG") && (
          <span className="text-xs px-1.5 py-0.5 rounded-full font-bold flex-shrink-0"
            style={{ background: "rgba(116,172,223,0.2)", color: "var(--argentina)", border: "1px solid rgba(116,172,223,0.3)" }}>
            ARG
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 flex-shrink-0">
        {match.platforms.map((p) => {
          const color = PLATFORM_COLORS[p];
          const label = PLATFORM_LOGOS[p];
          return (
            <span key={p} className="px-2 py-0.5 rounded text-xs font-mono font-bold"
              style={{ background: color + "22", border: `1px solid ${color}55`, color }}>
              {label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function TVGuide() {
  const [filterPlatform, setFilterPlatform] = useState<Platform | "all">("all");
  const [filterArg, setFilterArg] = useState(false);

  let matches = [...GROUP_MATCHES];
  if (filterPlatform !== "all") {
    matches = matches.filter(m => m.platforms.includes(filterPlatform));
  }
  if (filterArg) {
    matches = matches.filter(m => m.homeTeam === "ARG" || m.awayTeam === "ARG");
  }

  return (
    <div className="animate-slide-up space-y-8">
      {/* Header */}
      <div>
        <h2 className="font-display text-4xl mb-1" style={{ color: "var(--gold)" }}>DÓNDE VER</h2>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>Guía de transmisión del Mundial 2026 desde Argentina</p>
      </div>

      {/* Important note */}
      <div className="p-4 rounded-xl flex gap-3 items-start"
        style={{ background: "rgba(245,200,66,0.08)", border: "1px solid rgba(245,200,66,0.2)" }}>
        <span className="text-xl flex-shrink-0">📡</span>
        <div>
          <div className="font-semibold text-sm mb-1" style={{ color: "var(--gold)" }}>
            Derechos de transmisión — Mundial 2026
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)", lineHeight: 1.6 }}>
            Disney+ es el principal broadcaster del Mundial 2026 en Latinoamérica, con los 104 partidos disponibles en su plataforma. 
            TyC Sports y TV Pública transmiten partidos seleccionados, especialmente los de Argentina y los encuentros más importantes. 
            Flow y DirecTV GO retransmiten el señal de TyC Sports con acceso por streaming.
          </p>
        </div>
      </div>

      {/* Platform cards */}
      <div>
        <h3 className="font-display text-2xl mb-4">PLATAFORMAS DISPONIBLES</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLATFORMS.map(p => <PlatformCard key={p} platform={p} />)}
        </div>
      </div>

      {/* Filter */}
      <div>
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="font-display text-2xl">TODOS LOS PARTIDOS</h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterArg(!filterArg)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer`}
              style={filterArg
                ? { background: "rgba(116,172,223,0.2)", border: "1px solid rgba(116,172,223,0.4)", color: "var(--argentina)" }
                : { background: "var(--surface)", border: "1px solid var(--border2)", color: "var(--text-muted)" }}>
              🇦🇷 Solo Argentina
            </button>
            <button onClick={() => setFilterPlatform("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${filterPlatform === "all" ? "tab-active" : ""}`}
              style={filterPlatform !== "all" ? { background: "var(--surface)", border: "1px solid var(--border2)", color: "var(--text-muted)" } : {}}>
              Todas
            </button>
            {PLATFORMS.map(p => {
              const color = PLATFORM_COLORS[p];
              return (
                <button key={p} onClick={() => setFilterPlatform(filterPlatform === p ? "all" : p)}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
                  style={filterPlatform === p
                    ? { background: color + "33", border: `1px solid ${color}66`, color }
                    : { background: "var(--surface)", border: "1px solid var(--border2)", color: "var(--text-muted)" }}>
                  {PLATFORM_LOGOS[p]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card rounded-xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2 text-xs font-mono"
            style={{ borderBottom: "1px solid var(--border2)", color: "var(--text-muted)", background: "var(--surface2)" }}>
            <span>{matches.length} partidos</span>
            {filterPlatform !== "all" && <span style={{ color: PLATFORM_COLORS[filterPlatform] }}>· {filterPlatform}</span>}
            {filterArg && <span style={{ color: "var(--argentina)" }}>· Argentina</span>}
          </div>
          <div className="max-h-[500px] overflow-y-auto">
            {matches.map(m => <MatchRow key={m.id} match={m} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
