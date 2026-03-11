import { useState } from "react";

const DAYS = [
  { id: "thu", label: "JEUDI", short: "JEU" },
  { id: "fri", label: "VENDREDI", short: "VEN" },
  { id: "sat", label: "SAMEDI", short: "SAM" },
  { id: "sun", label: "DIMANCHE", short: "DIM" },
];

const PHASES = [
  {
    id: "transport",
    label: "🚛 Transport / Récup matériel",
    color: "#f59e0b",
    textColor: "#000",
    slots: [
      { day: "thu", start: 8, end: 12, note: "Récupération matériel" },
    ],
    crew: [
      { role: "Chauffeur / Logistique", count: 2 },
      { role: "Manutention", count: 3 },
    ],
  },
  {
    id: "install",
    label: "🔧 Installation",
    color: "#3b82f6",
    textColor: "#fff",
    slots: [
      { day: "thu", start: 12, end: 24, note: "Installation J1" },
      { day: "fri", start: 0, end: 17, note: "Installation J2" },
    ],
    crew: [
      { role: "Régisseur général", count: 1 },
      { role: "Technicien son", count: 2 },
      { role: "Technicien lumière", count: 2 },
      { role: "Électricien / Structure", count: 2 },
    ],
  },
  {
    id: "show1",
    label: "🎶 Show — Nuit 1",
    color: "#ec4899",
    textColor: "#fff",
    slots: [
      { day: "fri", start: 17, end: 24, note: "Soirée vendredi" },
      { day: "sat", start: 0, end: 8, note: "Nuit vendredi→samedi" },
    ],
    crew: [
      { role: "Ingénieur son façade", count: 1 },
      { role: "Ingénieur son retours", count: 1 },
      { role: "Régisseur lumière", count: 1 },
      { role: "Stage manager", count: 1 },
      { role: "Sécurité", count: 3 },
      { role: "Bar / Accueil", count: 4 },
      { role: "Artiste runner", count: 1 },
    ],
  },
  {
    id: "pause",
    label: "😴 Pause",
    color: "#374151",
    textColor: "#9ca3af",
    slots: [{ day: "sat", start: 8, end: 12, note: "Repos équipe" }],
    crew: [
      { role: "Veille / Sécurité minimale", count: 1 },
    ],
  },
  {
    id: "show2",
    label: "🎶 Show — Nuit 2",
    color: "#8b5cf6",
    textColor: "#fff",
    slots: [
      { day: "sat", start: 12, end: 24, note: "Après-midi / soirée samedi" },
      { day: "sun", start: 0, end: 8, note: "Nuit samedi→dimanche" },
    ],
    crew: [
      { role: "Ingénieur son façade", count: 1 },
      { role: "Ingénieur son retours", count: 1 },
      { role: "Régisseur lumière", count: 1 },
      { role: "Stage manager", count: 1 },
      { role: "Sécurité", count: 3 },
      { role: "Bar / Accueil", count: 4 },
      { role: "Artiste runner", count: 1 },
    ],
  },
];

function hourLabel(h) {
  return `${String(h % 24).padStart(2, "0")}h`;
}

const HOUR_WIDTH = 30;
const DAY_HOURS = 24;
const DAY_WIDTH = HOUR_WIDTH * DAY_HOURS;

const DAY_OFFSETS = { thu: 0, fri: 1, sat: 2, sun: 3 };

export default function FestivalPlanning() {
  const [activePhase, setActivePhase] = useState(null);
  const [crewCounts, setCrewCounts] = useState(() => {
    const init = {};
    PHASES.forEach((p) => {
      init[p.id] = p.crew.map((c) => c.count);
    });
    return init;
  });

  const totalHours = 4 * DAY_HOURS;

  const activeData = activePhase
    ? PHASES.find((p) => p.id === activePhase)
    : null;

  function updateCrew(phaseId, idx, delta) {
    setCrewCounts((prev) => {
      const arr = [...prev[phaseId]];
      arr[idx] = Math.max(0, arr[idx] + delta);
      return { ...prev, [phaseId]: arr };
    });
  }

  function totalCrew(phaseId) {
    return (crewCounts[phaseId] || []).reduce((a, b) => a + b, 0);
  }

  return (
    <div
      style={{
        fontFamily: "'Courier New', monospace",
        background: "#0a0a0f",
        minHeight: "100vh",
        color: "#e2e8f0",
        padding: "24px 16px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Bebas+Neue&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { height: 4px; background: #1a1a2e; }
        ::-webkit-scrollbar-thumb { background: #ec4899; border-radius: 2px; }
        .phase-row:hover { filter: brightness(1.15); cursor: pointer; }
        .btn-crew { background: none; border: 1px solid #374151; color: #9ca3af; width: 22px; height: 22px; border-radius: 3px; cursor: pointer; font-size: 14px; line-height: 1; transition: all 0.15s; display: flex; align-items: center; justify-content: center; }
        .btn-crew:hover { border-color: #ec4899; color: #ec4899; }
        .badge { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: 11px; font-weight: 700; letter-spacing: 1px; }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 42,
            letterSpacing: 6,
            background: "linear-gradient(90deg, #ec4899, #8b5cf6, #3b82f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: 1,
          }}
        >
          FESTIVAL PLANNING
        </div>
        <div style={{ color: "#6b7280", fontSize: 12, letterSpacing: 3, marginTop: 4 }}>
          JEUDI MATIN → DIMANCHE 8H
        </div>
      </div>

      {/* Timeline */}
      <div
        style={{
          overflowX: "auto",
          background: "#111118",
          borderRadius: 12,
          border: "1px solid #1f2937",
          padding: "16px 0",
          marginBottom: 24,
        }}
      >
        {/* Day headers */}
        <div style={{ display: "flex", paddingLeft: 160, marginBottom: 8 }}>
          {DAYS.map((d) => (
            <div
              key={d.id}
              style={{
                width: DAY_WIDTH,
                textAlign: "center",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 3,
                color: "#6b7280",
                borderLeft: "1px solid #1f2937",
                paddingTop: 4,
                flexShrink: 0,
              }}
            >
              {d.label}
            </div>
          ))}
        </div>

        {/* Hour ticks */}
        <div style={{ display: "flex", paddingLeft: 160, marginBottom: 12 }}>
          {Array.from({ length: totalHours + 1 }, (_, i) => (
            <div
              key={i}
              style={{
                width: HOUR_WIDTH,
                flexShrink: 0,
                fontSize: 9,
                color: i % 6 === 0 ? "#4b5563" : "transparent",
                borderLeft: i % 6 === 0 ? "1px solid #1f2937" : "none",
                paddingLeft: 2,
              }}
            >
              {hourLabel(i)}
            </div>
          ))}
        </div>

        {/* Phase rows */}
        {PHASES.map((phase) => (
          <div
            key={phase.id}
            className="phase-row"
            onClick={() =>
              setActivePhase(activePhase === phase.id ? null : phase.id)
            }
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 8,
              opacity: activePhase && activePhase !== phase.id ? 0.4 : 1,
              transition: "opacity 0.2s",
            }}
          >
            {/* Label */}
            <div
              style={{
                width: 160,
                flexShrink: 0,
                paddingRight: 12,
                textAlign: "right",
                fontSize: 11,
                fontWeight: 700,
                color: phase.color,
                letterSpacing: 0.5,
              }}
            >
              {phase.label}
            </div>

            {/* Bar area */}
            <div
              style={{
                position: "relative",
                width: DAY_WIDTH * 4,
                height: 32,
                flexShrink: 0,
              }}
            >
              {phase.slots.map((slot, i) => {
                const dayOffset = DAY_OFFSETS[slot.day];
                const left = (dayOffset * DAY_HOURS + slot.start) * HOUR_WIDTH;
                const width = (slot.end - slot.start) * HOUR_WIDTH;
                return (
                  <div
                    key={i}
                    title={slot.note}
                    style={{
                      position: "absolute",
                      left,
                      width,
                      height: "100%",
                      background: phase.color,
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      fontWeight: 700,
                      color: phase.textColor,
                      letterSpacing: 0.5,
                      overflow: "hidden",
                      boxShadow: `0 0 12px ${phase.color}55`,
                    }}
                  >
                    {width > 60 ? slot.note : ""}
                  </div>
                );
              })}
            </div>

            {/* Crew count badge */}
            <div
              style={{
                marginLeft: 12,
                fontSize: 11,
                color: phase.color,
                fontWeight: 700,
                whiteSpace: "nowrap",
              }}
            >
              👥 {totalCrew(phase.id)}
            </div>
          </div>
        ))}

        {/* Current time indicator (now marker, just decorative) */}
      </div>

      {/* Detail panel */}
      {activeData && (
        <div
          style={{
            background: "#111118",
            borderRadius: 12,
            border: `1px solid ${activeData.color}44`,
            padding: 20,
            marginBottom: 24,
            boxShadow: `0 0 24px ${activeData.color}22`,
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 22,
              letterSpacing: 3,
              color: activeData.color,
              marginBottom: 16,
            }}
          >
            {activeData.label} — Équipe
          </div>

          {/* Timing recap */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            {activeData.slots.map((s, i) => (
              <span
                key={i}
                className="badge"
                style={{ background: `${activeData.color}22`, color: activeData.color, border: `1px solid ${activeData.color}44` }}
              >
                {DAYS.find((d) => d.id === s.day)?.short}{" "}
                {hourLabel(s.start)} → {hourLabel(s.end)}
              </span>
            ))}
          </div>

          {/* Crew editor */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
            {activeData.crew.map((c, idx) => (
              <div
                key={idx}
                style={{
                  background: "#0d0d14",
                  borderRadius: 8,
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "1px solid #1f2937",
                }}
              >
                <span style={{ fontSize: 12, color: "#d1d5db" }}>{c.role}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button className="btn-crew" onClick={(e) => { e.stopPropagation(); updateCrew(activeData.id, idx, -1); }}>−</button>
                  <span style={{ fontSize: 16, fontWeight: 700, color: activeData.color, minWidth: 20, textAlign: "center" }}>
                    {crewCounts[activeData.id][idx]}
                  </span>
                  <button className="btn-crew" onClick={(e) => { e.stopPropagation(); updateCrew(activeData.id, idx, 1); }}>+</button>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 14,
              textAlign: "right",
              fontSize: 13,
              fontWeight: 700,
              color: activeData.color,
            }}
          >
            TOTAL PHASE : {totalCrew(activeData.id)} personnes
          </div>
        </div>
      )}

      {/* Global summary */}
      <div
        style={{
          background: "#111118",
          borderRadius: 12,
          border: "1px solid #1f2937",
          padding: 20,
        }}
      >
        <div
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 18,
            letterSpacing: 3,
            color: "#9ca3af",
            marginBottom: 14,
          }}
        >
          RÉCAPITULATIF GLOBAL
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 }}>
          {PHASES.map((p) => (
            <div
              key={p.id}
              onClick={() => setActivePhase(activePhase === p.id ? null : p.id)}
              style={{
                background: `${p.color}11`,
                border: `1px solid ${p.color}33`,
                borderRadius: 8,
                padding: "12px 16px",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <div style={{ fontSize: 11, color: p.color, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
                {p.label}
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#f9fafb" }}>
                {totalCrew(p.id)}
                <span style={{ fontSize: 12, color: "#6b7280", marginLeft: 4 }}>pers.</span>
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 16,
            padding: "12px 16px",
            background: "#0d0d14",
            borderRadius: 8,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #374151",
          }}
        >
          <span style={{ fontSize: 13, color: "#9ca3af", letterSpacing: 1 }}>TOTAL WEEK-END (pic simultané)</span>
          <span style={{ fontSize: 28, fontWeight: 700, color: "#ec4899" }}>
            {Math.max(...PHASES.map((p) => totalCrew(p.id)))}
            <span style={{ fontSize: 12, color: "#6b7280", marginLeft: 4 }}>pers. max en même temps</span>
          </span>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: 16, fontSize: 10, color: "#374151", letterSpacing: 2 }}>
        CLIQUER SUR UNE PHASE POUR MODIFIER L'ÉQUIPE
      </div>
    </div>
  );
}