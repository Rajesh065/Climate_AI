"use client";

import { useState } from "react";

const sources = [
  { id: "solar", name: "Solar PV", capacity: 45.2, current: 38.7, unit: "MW", color: "bg-yellow-500", icon: "☀️" },
  { id: "wind", name: "Wind Turbines", capacity: 28.0, current: 22.4, unit: "MW", color: "bg-cyan-500", icon: "💨" },
  { id: "hydro", name: "Hydro", capacity: 12.5, current: 11.8, unit: "MW", color: "bg-blue-500", icon: "💧" },
  { id: "battery", name: "Battery Storage", capacity: 15.0, current: 9.2, unit: "MWh", color: "bg-purple-500", icon: "🔋" },
  { id: "grid", name: "Grid (Fossil)", capacity: 50.0, current: 18.3, unit: "MW", color: "bg-slate-500", icon: "🏭" },
];

export default function EnergyPage() {
  const [selected, setSelected] = useState("solar");
  const totalRenewable = sources
    .filter((s) => s.id !== "grid")
    .reduce((sum, s) => sum + s.current, 0);
  const total = sources.reduce((sum, s) => sum + s.current, 0);
  const renewablePct = ((totalRenewable / total) * 100).toFixed(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Renewable Energy</h1>
        <p className="mt-1 text-slate-400">
          Live monitoring and optimization of your energy portfolio
        </p>
      </div>

      {/* Summary */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="text-sm text-muted">Current Output</div>
          <div className="mt-1 text-3xl font-bold text-white">
            {total.toFixed(1)} <span className="text-lg text-muted">MW</span>
          </div>
        </div>
        <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-6">
          <div className="text-sm text-green-400">Renewable Share</div>
          <div className="mt-1 text-3xl font-bold text-green-400">
            {renewablePct}%
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="text-sm text-muted">Avoided Emissions (today)</div>
          <div className="mt-1 text-3xl font-bold text-cyan-400">
            84.2 <span className="text-lg text-muted">tCO₂e</span>
          </div>
        </div>
      </div>

      {/* Sources */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sources.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelected(s.id)}
            className={`card-hover rounded-2xl border p-5 text-left ${
              selected === s.id
                ? "border-green-500 bg-green-500/10"
                : "border-border bg-card"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-3xl">{s.icon}</span>
              <span className="text-xs text-muted">
                {((s.current / s.capacity) * 100).toFixed(0)}% of capacity
              </span>
            </div>
            <div className="font-semibold text-white">{s.name}</div>
            <div className="mt-2 text-2xl font-bold text-white">
              {s.current}{" "}
              <span className="text-sm font-normal text-muted">{s.unit}</span>
            </div>
            <div className="mt-3 progress-bar">
              <div
                className={`progress-fill ${s.color}`}
                style={{ width: `${(s.current / s.capacity) * 100}%` }}
              />
            </div>
            <div className="mt-1 text-xs text-muted">
              Capacity: {s.capacity} {s.unit}
            </div>
          </button>
        ))}
      </div>

      {/* AI Recommendation */}
      <div className="mt-8 rounded-2xl border border-purple-500/30 bg-purple-500/10 p-6">
        <div className="mb-2 flex items-center gap-2 text-purple-400">
          <span>🤖</span>
          <span className="font-semibold">AI Recommendation</span>
        </div>
        <p className="text-slate-300">
          Based on current weather forecasts and demand patterns, increasing
          battery discharge by 2.4 MWh between 18:00–21:00 will reduce peak grid
          draw by 18% and save approximately 6.1 tCO₂e today.
        </p>
        <button className="btn-primary mt-4 text-sm">Apply Recommendation</button>
      </div>
    </div>
  );
}
