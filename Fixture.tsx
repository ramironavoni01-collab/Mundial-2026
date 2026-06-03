"use client";
import { useState } from "react";
import { GROUPS, GROUP_MATCHES, TEAMS, getMatchesByGroup, PLATFORM_COLORS, PLATFORM_LOGOS, Match } from "@/lib/data";

const PLATFORM_COLORS_MAP = PLATFORM_COLORS;

function PlatformBadge({ platform }: { platform: string }) {
  const color = PLATFORM_COLORS_MAP[platform as keyof typeof PLATFORM_COLORS_MAP] || "#444";
  const label = PLATFORM_LOGOS[platform as keyof typeof PLATFORM_LOGOS] || platform;
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-bold"
      style={{ background: color + "22", border: `1px solid ${color}55`, color: color }}
    >
      {label}
    </span>
  );
}

function MatchCard({ match }: { match: Match }) {
  const home = TEAMS[match.homeTeam];
  const away = TEAMS[match.awayTeam];
  if (!home || !away) return null;

  const isLive = match.status === "live";
  const isFinished = match.status === "finished";

  return (
    <div
      className="card p-4 rounded-xl relative overflow-hidden"
      style={{ borderColor: isLive ? "rgba(245,200,66,0.4)" : undefined }}
    >
      {isLive && (
        <div className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
          {new Date(match.date + "T" + match.time).toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short" })} · {match.time} hs · {match.city}
        </span>
        {isLive ? (
          <span className="flex items-center gap-1.5 text-xs font-bold" style={{ color: "var(--gold)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-current live-dot" />LIVE
          </span>
        ) : isFinished ? (
          <span className="text-xs font-mono opacity-40">FIN</span>
        ) : null}
      </div>

      {/* Teams */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <span className="text-3xl">{home.flag}</span>
          <div>
            <div className="font-semibold text-sm">{home.name}</div>
            <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>#{home.fifaRanking} FIFA</div>
          </div>
        </div>

        <div className="text-center px-3">
          {isFinished || isLive ? (
            <div className="font-display text-3xl" style={{ color: "var(--gold)" }}>
              {match.homeScore ?? 0} — {match.awayScore ?? 0}
            </div>
          ) : (
            <div className="font-display text-2xl" style={{ color: "var(--text-muted)" }}>VS</div>
          )}
        </div>

        <div className="flex items-center gap-3 flex-1 flex-row-reverse text-right">
          <span className="text-3xl">{away.flag}</span>
          <div>
            <div className="font-semibold text-sm">{away.name}</div>
            <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>#{away.fifaRanking} FIFA</div>
          </div>
        </div>
      </div>

      {/* Platforms */}
      <div className="flex flex-wrap gap-1.5 mt-3 pt-3" style={{ borderTop: "1px solid var(--border2)" }}>
        {match.platforms.map((p) => (
          <PlatformBadge key={p} platform={p} />
        ))}
        <span className="text-xs ml-auto" style={{ color: "var(--text-muted)" }}>📍 {match.venue}</span>
      </div>
    </div>
  );
}

function GroupTable({ group }: { group: string }) {
  const teams = Object.values(TEAMS).filter((t) => t.group === group);
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border2)" }}>
            <th className="text-left py-2 px-3 font-mono text-xs font-normal" style={{ color: "var(--text-muted)" }}>EQUIPO</th>
            {["PJ","PTS","GF","GC","DIF"].map((h) => (
              <th key={h} className="py-2 px-2 font-mono text-xs font-normal text-center" style={{ color: "var(--text-muted)" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {teams.map((team, i) => (
            <tr key={team.code} className="transition-colors hover:bg-white/5"
              style={{ borderBottom: i < teams.length - 1 ? "1px solid var(--border2)" : undefined }}>
              <td className="py-2.5 px-3 flex items-center gap-2">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold font-mono ${i < 2 ? "bg-[var(--gold)] text-black" : "bg-[var(--surface2)] text-[var(--text-muted)]"}`}>
                  {i + 1}
                </span>
                <span className="text-lg">{team.flag}</span>
                <span className="font-medium">{team.name}</span>
                {team.code === "ARG" && <span className="text-[10px] px-1.5 py-0.5 rounded font-bold" style={{ background: "rgba(116,172,223,0.2)", color: "var(--argentina)" }}>ARG</span>}
              </td>
              {[0, 0, 0, 0, 0].map((_, j) => (
                <td key={j} className="py-2.5 px-2 text-center font-mono text-sm" style={{ color: "var(--text-muted)" }}>—</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Fixture() {
  const [selectedGroup, setSelectedGroup] = useState("B");
  const [view, setView] = useState<"matches" | "table">("matches");

  const matches = getMatchesByGroup(selectedGroup);

  return (
    <div className="animate-slide-up space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="font-display text-4xl" style={{ color: "var(--gold)" }}>FIXTURE</h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>Fase de Grupos · 48 equipos · 12 grupos</p>
        </div>
        <div className="flex gap-2">
          {(["matches", "table"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${view === v ? "tab-active" : "text-[var(--text-muted)] hover:text-white"}`}
              style={view !== v ? { background: "var(--surface)", border: "1px solid var(--border2)" } : {}}>
              {v === "matches" ? "⚽ Partidos" : "📊 Tabla"}
            </button>
          ))}
        </div>
      </div>

      {/* Group selector */}
      <div className="flex flex-wrap gap-2">
        {GROUPS.map((g) => (
          <button key={g} onClick={() => setSelectedGroup(g)}
            className={`w-10 h-10 rounded-lg font-display text-lg transition-all cursor-pointer ${selectedGroup === g ? "tab-active glow-gold" : "card text-[var(--text-muted)] hover:text-white"}`}>
            {g}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {view === "matches" ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3 mb-4">
              <h3 className="font-display text-2xl">GRUPO {selectedGroup}</h3>
              <div className="flex gap-2">
                {Object.values(TEAMS).filter((t) => t.group === selectedGroup).map((t) => (
                  <span key={t.code} className="text-xl" title={t.name}>{t.flag}</span>
                ))}
              </div>
            </div>
            {matches.map((m) => <MatchCard key={m.id} match={m} />)}
          </div>
        ) : (
          <div className="card p-0 overflow-hidden">
            <div className="p-4 flex items-center gap-2" style={{ borderBottom: "1px solid var(--border2)" }}>
              <h3 className="font-display text-2xl">GRUPO {selectedGroup}</h3>
              <span className="text-xs px-2 py-0.5 rounded font-mono"
                style={{ background: "rgba(245,200,66,0.1)", color: "var(--gold)", border: "1px solid var(--border)" }}>
                Fase de Grupos
              </span>
            </div>
            <GroupTable group={selectedGroup} />
          </div>
        )}
      </div>
    </div>
  );
}
