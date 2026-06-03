"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

const Fixture = dynamic(() => import("@/components/Fixture"), { ssr: false });
const Argentina = dynamic(() => import("@/components/Argentina"), { ssr: false });
const Simulator = dynamic(() => import("@/components/Simulator"), { ssr: false });
const TVGuide = dynamic(() => import("@/components/TVGuide"), { ssr: false });
const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });

const TABS = [
  { id: "fixture", label: "Fixture", icon: "📋" },
  { id: "argentina", label: "Argentina", icon: "🇦🇷" },
  { id: "tv", label: "Dónde Ver", icon: "📺" },
  { id: "simulator", label: "Simulador", icon: "🎲" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("fixture");

  return (
    <div className="min-h-screen grid-bg">
      {/* Background radial gradient */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(245,200,66,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(0,166,81,0.08) 0%, transparent 50%)",
        }}
      />

      {/* Hero */}
      <Hero />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl" style={{ background: "rgba(5,10,20,0.85)", borderBottom: "1px solid rgba(245,200,66,0.1)" }}>
        <div className="max-w-6xl mx-auto px-4 flex gap-1 py-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === tab.id ? "tab-active font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]"
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 relative">
        {activeTab === "fixture" && <Fixture />}
        {activeTab === "argentina" && <Argentina />}
        {activeTab === "tv" && <TVGuide />}
        {activeTab === "simulator" && <Simulator />}
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-[var(--text-muted)] text-sm" style={{ borderTop: "1px solid var(--border2)" }}>
        <p className="font-mono">
          🏆 Copa del Mundo 2026 · USA · CAN · MEX · 11 Jun — 19 Jul
        </p>
        <p className="mt-1 opacity-50">Datos actualizados · Probabilidades basadas en modelo ELO + Poisson</p>
      </footer>
    </div>
  );
}
