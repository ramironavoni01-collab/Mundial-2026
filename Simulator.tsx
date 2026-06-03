"use client";
import { useState, useCallback } from "react";
import { TEAMS } from "@/lib/data";
import { simulateTournament, getTopFavorites, SimulationResult, predictMatch } from "@/lib/simulator";

function TeamFlag({ code, size = "md" }: { code: string; size?: "sm" | "md" | "lg" }) {
  const team = TEAMS[code];
  if (!team) return <span>{code}</span>;
  const sizes = { sm: "text-base", md: "text-2xl", lg: "text-3xl" };
  return (
    <span className={`${sizes[size]} leading-none`} title={team.name}>
      {team.flag}
    </span>
  );
}

function ProbBar({ value, color = "var(--gold)", label }: { value: number; color?: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs w-14 text-right font-mono" style={{ color: "var(--text-muted)" }}>{label}</span>
      <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface2)" }}>
        <div className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value * 100}%`, background: color }} />
      </div>
      <span className="text-xs w-10 font-mono font-bold" style={{ color }}>
        {(value * 100).toFixed(0)}%
      </span>
    </div>
  );
}

function BracketMatch({ home, away, winner, round }: { home: string; away: string; winner?: string; round: string }) {
  const homeTeam = TEAMS[home];
  const awayTeam = TEAMS[away];
  if (!homeTeam || !awayTeam) return null;

  return (
    <div className="rounded-xl overflow-hidden text-sm"
      style={{ background: "var(--surface)", border: "1px solid var(--border2)", width: "100%" }}>
      {[home, away].map((code) => {
        const team = TEAMS[code];
        if (!team) return null;
        const isWinner = winner === code;
        return (
          <div key={code}
            className={`flex items-center gap-2 px-3 py-2 transition-colors ${isWinner ? "" : ""}`}
            style={{
              background: isWinner ? "rgba(245,200,66,0.1)" : undefined,
              borderLeft: isWinner ? "2px solid var(--gold)" : "2px solid transparent",
              borderBottom: code === home ? "1px solid var(--border2)" : undefined
            }}>
            <span className="text-lg flex-shrink-0">{team.flag}</span>
            <span className={`flex-1 text-xs truncate ${isWinner ? "font-bold text-white" : ""}`}
              style={{ color: isWinner ? undefined : "var(--text-muted)" }}>
              {team.name}
            </span>
            {isWinner && <span className="text-xs" style={{ color: "var(--gold)" }}>✓</span>}
          </div>
        );
      })}
    </div>
  );
}

export default function Simulator() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [running, setRunning] = useState(false);
  const [iterations, setIterations] = useState(5000);
  const [view, setView] = useState<"favorites" | "bracket" | "headtohead">("favorites");
  const [h2hHome, setH2hHome] = useState("ARG");
  const [h2hAway, setH2hAway] = useState("BRA");

  const run = useCallback(async () => {
    setRunning(true);
    await new Promise(r => setTimeout(r, 50));
    const res = simulateTournament(iterations);
    setResult(res);
    setRunning(false);
  }, [iterations]);

  const favorites = result ? getTopFavorites(result.probabilities, 12) : [];

  const h2hPred = h2hHome && h2hAway ? predictMatch(h2hHome, h2hAway) : null;

  const teamCodes = Object.keys(TEAMS).sort((a, b) => TEAMS[a]?.name.localeCompare(TEAMS[b]?.name || "") || 0);

  return (
    <div className="animate-slide-up space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h2 className="font-display text-4xl" style={{ color: "var(--gold)" }}>SIMULADOR</h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Modelo ELO + Dixon-Coles (Poisson) · Monte Carlo
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm"
            style={{ background: "var(--surface)", border: "1px solid var(--border2)" }}>
            <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>N simulaciones:</span>
            {[1000, 5000, 10000].map(n => (
              <button key={n} onClick={() => setIterations(n)}
                className={`px-2 py-0.5 rounded text-xs font-mono transition-all cursor-pointer ${iterations === n ? "tab-active" : "hover:text-white"}`}
                style={iterations !== n ? { color: "var(--text-muted)" } : {}}>
                {n.toLocaleString()}
              </button>
            ))}
          </div>
          <button
            onClick={run}
            disabled={running}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all cursor-pointer disabled:opacity-50 glow-gold"
            style={{
              background: "linear-gradient(135deg, var(--gold), var(--gold-dark))",
              color: "#000"
            }}>
            {running ? (
              <>
                <span className="w-3 h-3 rounded-full border-2 border-black border-t-transparent animate-spin" />
                Simulando...
              </>
            ) : (
              <>🎲 {result ? "Re-simular" : "Simular"}</>
            )}
          </button>
        </div>
      </div>

      {/* Info box */}
      {!result && (
        <div className="p-6 rounded-2xl text-center"
          style={{ background: "var(--surface)", border: "1px solid var(--border2)" }}>
          <div className="text-4xl mb-3">🎲</div>
          <div className="font-display text-2xl mb-2">SIMULÁ EL MUNDIAL</div>
          <p className="text-sm" style={{ color: "var(--text-muted)", maxWidth: "400px", margin: "0 auto", lineHeight: 1.6 }}>
            Ejecutá el simulador para calcular probabilidades basadas en rating ELO, estadísticas de ataque/defensa y forma reciente de cada selección.
          </p>
        </div>
      )}

      {/* Head to Head section - always visible */}
      <div className="card rounded-2xl p-5">
        <h3 className="font-display text-2xl mb-4" style={{ color: "var(--gold)" }}>
          CARA A CARA — PREDICCIÓN
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <select value={h2hHome} onChange={e => setH2hHome(e.target.value)}
            className="flex-1 min-w-[160px] px-3 py-2 rounded-xl text-sm font-medium cursor-pointer"
            style={{ background: "var(--surface2)", border: "1px solid var(--border2)", color: "var(--text)", outline: "none" }}>
            {teamCodes.map(code => (
              <option key={code} value={code}>{TEAMS[code]?.flag} {TEAMS[code]?.name}</option>
            ))}
          </select>
          <div className="font-display text-2xl" style={{ color: "var(--text-muted)" }}>VS</div>
          <select value={h2hAway} onChange={e => setH2hAway(e.target.value)}
            className="flex-1 min-w-[160px] px-3 py-2 rounded-xl text-sm font-medium cursor-pointer"
            style={{ background: "var(--surface2)", border: "1px solid var(--border2)", color: "var(--text)", outline: "none" }}>
            {teamCodes.map(code => (
              <option key={code} value={code}>{TEAMS[code]?.flag} {TEAMS[code]?.name}</option>
            ))}
          </select>
        </div>

        {h2hPred && h2hHome !== h2hAway && (
          <div className="mt-5 space-y-3">
            {/* Visual probability bar */}
            <div className="relative h-10 rounded-xl overflow-hidden flex"
              style={{ background: "var(--surface2)" }}>
              <div className="h-full flex items-center justify-center text-xs font-bold font-mono text-black transition-all duration-700"
                style={{ width: `${h2hPred.homeWinProb * 100}%`, background: "#00C86B" }}>
                {(h2hPred.homeWinProb * 100).toFixed(0)}%
              </div>
              <div className="h-full flex items-center justify-center text-xs font-bold font-mono text-white transition-all duration-700"
                style={{ width: `${h2hPred.drawProb * 100}%`, background: "#555" }}>
                {(h2hPred.drawProb * 100).toFixed(0)}%
              </div>
              <div className="h-full flex items-center justify-center text-xs font-bold font-mono text-white transition-all duration-700"
                style={{ width: `${h2hPred.awayWinProb * 100}%`, background: "#EF4444" }}>
                {(h2hPred.awayWinProb * 100).toFixed(0)}%
              </div>
            </div>

            <div className="flex justify-between text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span>{TEAMS[h2hHome]?.flag}</span>
                <span className="font-bold" style={{ color: "#00C86B" }}>{TEAMS[h2hHome]?.name}</span>
                <span style={{ color: "var(--text-muted)" }}>gana</span>
              </div>
              <div style={{ color: "var(--text-muted)" }}>Empate</div>
              <div className="flex items-center gap-1.5">
                <span style={{ color: "var(--text-muted)" }}>gana</span>
                <span className="font-bold" style={{ color: "#EF4444" }}>{TEAMS[h2hAway]?.name}</span>
                <span>{TEAMS[h2hAway]?.flag}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                { label: "Goles esperados", val1: h2hPred.expectedHomeGoals.toFixed(1), val2: h2hPred.expectedAwayGoals.toFixed(1) },
                { label: "ELO", val1: String(TEAMS[h2hHome]?.elo), val2: String(TEAMS[h2hAway]?.elo) },
                { label: "Ranking FIFA", val1: `#${TEAMS[h2hHome]?.fifaRanking}`, val2: `#${TEAMS[h2hAway]?.fifaRanking}` },
              ].map(({ label, val1, val2 }) => (
                <div key={label} className="p-3 rounded-xl text-center"
                  style={{ background: "var(--surface2)", border: "1px solid var(--border2)" }}>
                  <div className="text-xs mb-2" style={{ color: "var(--text-muted)" }}>{label}</div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold font-mono text-sm" style={{ color: "var(--argentina)" }}>{val1}</span>
                    <span className="text-xs" style={{ color: "var(--border2)" }}>—</span>
                    <span className="font-bold font-mono text-sm" style={{ color: "#EF4444" }}>{val2}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <>
          {/* Winner podium */}
          <div className="rounded-2xl p-6 text-center relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, var(--surface) 0%, var(--bg3) 100%)", border: "1px solid var(--border)" }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(245,200,66,0.08) 0%, transparent 70%)" }} />
            <div className="relative">
              <div className="text-xs font-mono mb-2" style={{ color: "var(--text-muted)" }}>SIMULACIÓN — {iterations.toLocaleString()} iteraciones</div>
              <div className="flex items-end justify-center gap-6 sm:gap-10">
                {/* Runner up */}
                <div className="text-center">
                  <div className="text-4xl mb-2">{TEAMS[result.runnerUp]?.flag}</div>
                  <div className="font-bold text-sm mb-1">{TEAMS[result.runnerUp]?.name}</div>
                  <div className="text-xs font-mono px-2 py-1 rounded"
                    style={{ background: "rgba(192,192,192,0.1)", border: "1px solid rgba(192,192,192,0.2)", color: "#C0C0C0" }}>
                    🥈 Final
                  </div>
                </div>
                {/* Champion */}
                <div className="text-center">
                  <div className="text-6xl mb-2 animate-float">{TEAMS[result.champion]?.flag}</div>
                  <div className="font-display text-xl mb-1">{TEAMS[result.champion]?.name}</div>
                  <div className="font-mono text-xs px-3 py-1.5 rounded-full glow-gold"
                    style={{ background: "rgba(245,200,66,0.2)", border: "1px solid rgba(245,200,66,0.4)", color: "var(--gold)" }}>
                    🏆 CAMPEÓN
                  </div>
                </div>
                {/* Third */}
                <div className="text-center">
                  <div className="text-4xl mb-2">{TEAMS[result.thirdPlace]?.flag}</div>
                  <div className="font-bold text-sm mb-1">{TEAMS[result.thirdPlace]?.name}</div>
                  <div className="text-xs font-mono px-2 py-1 rounded"
                    style={{ background: "rgba(205,127,50,0.1)", border: "1px solid rgba(205,127,50,0.2)", color: "#CD7F32" }}>
                    🥉 3° Lugar
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* View toggle */}
          <div className="flex gap-2">
            {(["favorites", "bracket"] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${view === v ? "tab-active" : "card text-[var(--text-muted)] hover:text-white"}`}>
                {v === "favorites" ? "📊 Probabilidades" : "🏆 Llaves"}
              </button>
            ))}
          </div>

          {view === "favorites" && (
            <div className="space-y-3">
              <h3 className="font-display text-2xl" style={{ color: "var(--gold)" }}>FAVORITOS AL TÍTULO</h3>
              {favorites.map(({ code, team, champion, final, semi, quarter }) => (
                <div key={code} className="card p-4 rounded-xl"
                  style={{ borderColor: code === "ARG" ? "rgba(116,172,223,0.3)" : undefined }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{team?.flag}</span>
                    <div className="flex-1">
                      <div className="font-semibold">{team?.name}</div>
                      <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                        #{team?.fifaRanking} FIFA · ELO {team?.elo}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-2xl" style={{ color: "var(--gold)" }}>
                        {(champion * 100).toFixed(1)}%
                      </div>
                      <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>de ganar</div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <ProbBar value={quarter} color="#60A5FA" label="Cuartos" />
                    <ProbBar value={semi} color="#A78BFA" label="Semis" />
                    <ProbBar value={final} color="#F59E0B" label="Final" />
                    <ProbBar value={champion} color="var(--gold)" label="Campeón" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "bracket" && (
            <div>
              <h3 className="font-display text-2xl mb-4" style={{ color: "var(--gold)" }}>LLAVE DE OCTAVOS</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Array.from({ length: Math.min(8, Math.floor(result.roundOf16.length / 2)) }, (_, i) => {
                  const home = result.roundOf16[i * 2];
                  const away = result.roundOf16[i * 2 + 1];
                  const winner = result.quarterfinalists[i];
                  if (!home || !away) return null;
                  return (
                    <BracketMatch
                      key={i}
                      home={home}
                      away={away}
                      winner={winner}
                      round="Octavos"
                    />
                  );
                })}
              </div>

              <h3 className="font-display text-2xl mt-6 mb-4" style={{ color: "var(--gold)" }}>CUARTOS DE FINAL</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Array.from({ length: Math.min(4, Math.floor(result.quarterfinalists.length / 2)) }, (_, i) => {
                  const home = result.quarterfinalists[i * 2];
                  const away = result.quarterfinalists[i * 2 + 1];
                  const winner = result.semifinalists[i];
                  if (!home || !away) return null;
                  return (
                    <BracketMatch key={i} home={home} away={away} winner={winner} round="Cuartos" />
                  );
                })}
              </div>

              <h3 className="font-display text-2xl mt-6 mb-4" style={{ color: "var(--gold)" }}>SEMIFINALES</h3>
              <div className="grid grid-cols-2 gap-3 max-w-sm">
                {Array.from({ length: Math.min(2, Math.floor(result.semifinalists.length / 2)) }, (_, i) => {
                  const home = result.semifinalists[i * 2];
                  const away = result.semifinalists[i * 2 + 1];
                  const potentialFinalists = [result.champion, result.runnerUp];
                  const winner = potentialFinalists[i];
                  if (!home || !away) return null;
                  return <BracketMatch key={i} home={home} away={away} winner={winner} round="Semis" />;
                })}
              </div>

              <h3 className="font-display text-2xl mt-6 mb-4" style={{ color: "var(--gold)" }}>FINAL</h3>
              <div className="max-w-xs">
                <BracketMatch home={result.runnerUp} away={result.champion} winner={result.champion} round="Final" />
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
