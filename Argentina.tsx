"use client";
import { TEAMS, PLATFORM_COLORS, PLATFORM_LOGOS, Match } from "@/lib/data";
import { predictMatch } from "@/lib/simulator";

const ARG_MATCHES: Match[] = [
  { id: 7, group: "B", phase: "Fase de Grupos", homeTeam: "ARG", awayTeam: "NZL", date: "2026-06-12", time: "21:00", venue: "MetLife Stadium", city: "Nueva York, NJ", status: "scheduled", platforms: ["TyC Sports", "TV Pública", "Disney+"] },
  { id: 9, group: "B", phase: "Fase de Grupos", homeTeam: "ARG", awayTeam: "UKR", date: "2026-06-16", time: "21:00", venue: "Levi's Stadium", city: "San Francisco, CA", status: "scheduled", platforms: ["TyC Sports", "TV Pública", "Disney+"] },
  { id: 11, group: "B", phase: "Fase de Grupos", homeTeam: "ARG", awayTeam: "MAR", date: "2026-06-20", time: "21:00", venue: "Hard Rock Stadium", city: "Miami, FL", status: "scheduled", platforms: ["TyC Sports", "TV Pública", "Disney+"] },
];

const ARG_SQUAD = [
  { name: "E. Martínez", pos: "POR", club: "Aston Villa", club_flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { name: "N. Molina", pos: "DEF", club: "Atlético Madrid", club_flag: "🇪🇸" },
  { name: "C. Romero", pos: "DEF", club: "Tottenham", club_flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { name: "L. Martínez", pos: "DEF", club: "Inter", club_flag: "🇮🇹" },
  { name: "N. Tagliafico", pos: "DEF", club: "Lyon", club_flag: "🇫🇷" },
  { name: "E. Fernández", pos: "MED", club: "Chelsea", club_flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { name: "R. De Paul", pos: "MED", club: "Atlético Madrid", club_flag: "🇪🇸" },
  { name: "A. Mac Allister", pos: "MED", club: "Liverpool", club_flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { name: "L. Messi", pos: "DEL", club: "Inter Miami", club_flag: "🇺🇸" },
  { name: "J. Álvarez", pos: "DEL", club: "Atlético Madrid", club_flag: "🇪🇸" },
  { name: "A. Di María", pos: "DEL", club: "Rosario Central", club_flag: "🇦🇷" },
];

function PlatformBadge({ platform }: { platform: string }) {
  const color = PLATFORM_COLORS[platform as keyof typeof PLATFORM_COLORS] || "#444";
  const label = PLATFORM_LOGOS[platform as keyof typeof PLATFORM_LOGOS] || platform;
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-bold gap-1.5"
      style={{ background: color + "22", border: `1px solid ${color}55`, color }}>
      {label}
    </span>
  );
}

export default function Argentina() {
  const arg = TEAMS["ARG"];

  return (
    <div className="animate-slide-up space-y-8">
      {/* Header Argentina */}
      <div className="relative overflow-hidden rounded-2xl p-8"
        style={{ background: "linear-gradient(135deg, #0A1628 0%, #162540 50%, #0A1A3A 100%)", border: "1px solid rgba(116,172,223,0.3)" }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 100% at 50% 50%, rgba(116,172,223,0.08) 0%, transparent 70%)" }} />

        {/* Diagonal stripe pattern like AFA jersey */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "repeating-linear-gradient(135deg, #74ACDF 0px, #74ACDF 20px, transparent 20px, transparent 40px)"
        }} />

        <div className="relative flex items-center justify-between flex-wrap gap-6">
          <div className="flex items-center gap-6">
            <div className="text-7xl animate-float">🇦🇷</div>
            <div>
              <div className="font-mono text-xs mb-1" style={{ color: "var(--argentina)" }}>CAMPEÓN DEFENSOR</div>
              <h2 className="font-display text-5xl text-white">ARGENTINA</h2>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-sm" style={{ color: "var(--text-muted)" }}>#1 FIFA · Grupo B</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: "rgba(245,200,66,0.2)", color: "var(--gold)", border: "1px solid rgba(245,200,66,0.3)" }}>
                  🏆 Qatar 2022
                </span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "ELO", val: "2020", sub: "Top mundial" },
              { label: "Ranking", val: "#1", sub: "FIFA" },
              { label: "Forma", val: "85%", sub: "Últimos 10" },
            ].map(({ label, val, sub }) => (
              <div key={label} className="text-center px-4 py-3 rounded-xl"
                style={{ background: "rgba(116,172,223,0.08)", border: "1px solid rgba(116,172,223,0.2)" }}>
                <div className="font-display text-2xl" style={{ color: "var(--argentina)" }}>{val}</div>
                <div className="text-xs font-mono font-bold mt-0.5 text-white">{label}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Matches */}
      <div>
        <h3 className="font-display text-3xl mb-4" style={{ color: "var(--argentina)" }}>PARTIDOS GRUPO B</h3>
        <div className="space-y-4">
          {ARG_MATCHES.map((match) => {
            const opponent = match.homeTeam === "ARG" ? match.awayTeam : match.homeTeam;
            const opp = TEAMS[opponent];
            const pred = predictMatch("ARG", opponent);
            const isHome = match.homeTeam === "ARG";
            const matchDate = new Date(match.date + "T" + match.time);

            return (
              <div key={match.id} className="rounded-2xl overflow-hidden"
                style={{ background: "var(--surface)", border: "1px solid rgba(116,172,223,0.25)" }}>
                {/* Match header */}
                <div className="px-5 py-3 flex items-center justify-between"
                  style={{ background: "rgba(116,172,223,0.06)", borderBottom: "1px solid rgba(116,172,223,0.1)" }}>
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                    {matchDate.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })} · {match.time} hs
                  </span>
                  <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                    📍 {match.city}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-4">
                    {/* Argentina side */}
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-4xl">🇦🇷</span>
                      <div>
                        <div className="font-bold">Argentina</div>
                        <div className="text-xs font-mono" style={{ color: "var(--argentina)" }}>Campeón del Mundo</div>
                      </div>
                    </div>

                    {/* Probabilities */}
                    <div className="flex-shrink-0 text-center">
                      <div className="font-display text-3xl mb-1" style={{ color: "var(--text-muted)" }}>VS</div>
                      <div className="flex gap-1 text-xs font-mono">
                        <span className="px-2 py-0.5 rounded" style={{ background: "rgba(0,166,81,0.15)", color: "#00C86B" }}>
                          {Math.round(pred.homeWinProb * 100)}%
                        </span>
                        <span className="px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.08)", color: "var(--text-muted)" }}>
                          {Math.round(pred.drawProb * 100)}%
                        </span>
                        <span className="px-2 py-0.5 rounded" style={{ background: "rgba(255,50,50,0.1)", color: "#FF6B6B" }}>
                          {Math.round(pred.awayWinProb * 100)}%
                        </span>
                      </div>
                      <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>G/E/P</div>
                    </div>

                    {/* Opponent */}
                    <div className="flex items-center gap-3 flex-1 flex-row-reverse text-right">
                      <span className="text-4xl">{opp?.flag}</span>
                      <div>
                        <div className="font-bold">{opp?.name}</div>
                        <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                          #{opp?.fifaRanking} FIFA · ELO {opp?.elo}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expected goals bar */}
                  <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--border2)" }}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>Goles esperados</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono font-bold" style={{ color: "var(--argentina)" }}>
                        {pred.expectedHomeGoals.toFixed(1)}
                      </span>
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface2)" }}>
                        <div className="h-full rounded-full" style={{
                          width: `${(pred.expectedHomeGoals / (pred.expectedHomeGoals + pred.expectedAwayGoals)) * 100}%`,
                          background: "linear-gradient(90deg, var(--argentina), var(--argentina-dark))"
                        }} />
                      </div>
                      <span className="text-sm font-mono font-bold" style={{ color: "var(--text-muted)" }}>
                        {pred.expectedAwayGoals.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Platforms */}
                  <div className="mt-4 flex flex-wrap gap-2 items-center">
                    <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>VER EN:</span>
                    {match.platforms.map((p) => <PlatformBadge key={p} platform={p} />)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Squad */}
      <div>
        <h3 className="font-display text-3xl mb-4" style={{ color: "var(--argentina)" }}>NÓMINA PROYECTADA</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ARG_SQUAD.map((player) => (
            <div key={player.name} className="card flex items-center gap-3 p-3 rounded-xl"
              style={{ borderColor: "rgba(116,172,223,0.2)" }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono"
                style={{ background: "rgba(116,172,223,0.15)", color: "var(--argentina)", border: "1px solid rgba(116,172,223,0.3)" }}>
                {player.pos}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">{player.name}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{player.club_flag} {player.club}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Argentina path to title probability */}
      <div className="rounded-2xl p-6" style={{ background: "var(--surface)", border: "1px solid rgba(116,172,223,0.2)" }}>
        <h3 className="font-display text-2xl mb-4" style={{ color: "var(--argentina)" }}>PROBABILIDAD DE AVANZAR</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { stage: "Octavos", prob: 95, icon: "🔝" },
            { stage: "Cuartos", prob: 78, icon: "⚡" },
            { stage: "Semis", prob: 58, icon: "🔥" },
            { stage: "Campeón", prob: 31, icon: "🏆" },
          ].map(({ stage, prob, icon }) => (
            <div key={stage} className="text-center">
              <div className="text-3xl mb-2">{icon}</div>
              <div className="relative w-full h-2 rounded-full mb-2" style={{ background: "var(--surface2)" }}>
                <div className="absolute top-0 left-0 h-full rounded-full transition-all"
                  style={{ width: `${prob}%`, background: `linear-gradient(90deg, var(--argentina), var(--argentina-dark))` }} />
              </div>
              <div className="font-display text-2xl" style={{ color: "var(--argentina)" }}>{prob}%</div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>{stage}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
