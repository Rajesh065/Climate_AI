"use client";

import { useEffect, useState } from "react";

const insights = [
  {
    id: 1,
    title: "High-Impact Efficiency Opportunity",
    impact: "High",
    savings: "1,240 tCOâ‚‚e / year",
    confidence: 92,
    desc: "Upgrading HVAC systems in Buildings B & C combined with smart scheduling can cut energy use by 28% during peak hours.",
    actions: ["Request detailed audit", "Simulate ROI", "Schedule retrofit"],
  },
  {
    id: 2,
    title: "Supply-Chain Hotspot Detected",
    impact: "Medium",
    savings: "860 tCOâ‚‚e / year",
    confidence: 87,
    desc: "Three Tier-2 suppliers in the electronics category account for 34% of Scope 3 emissions. Engaging them on renewable PPAs is recommended.",
    actions: ["View supplier list", "Draft engagement letter", "Set reduction target"],
  },
  {
    id: 3,
    title: "Renewable PPA Opportunity",
    impact: "High",
    savings: "2,100 tCOâ‚‚e / year",
    confidence: 95,
    desc: "A 25 MW solar PPA is available in your region at competitive rates. Signing would raise renewable share from 67% to 89%.",
    actions: ["Compare offers", "Run financial model", "Contact broker"],
  },
  {
    id: 4,
    title: "Fleet Electrification Pathway",
    impact: "Medium",
    savings: "640 tCOâ‚‚e / year",
    confidence: 81,
    desc: "Replacing 40% of the diesel fleet with EVs over 24 months, supported by on-site charging, yields strong NPV under current carbon pricing.",
    actions: ["See vehicle list", "Charging infrastructure plan", "Pilot proposal"],
  },
];

export default function InsightsPage() {
  const [expanded, setExpanded] = useState<number | null>(1);
  const [filter, setFilter] = useState("all");
  const [savedActions, setSavedActions] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("climateai:saved-insight-actions");
      if (!stored) return;

      const parsed: unknown = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) {
        setSavedActions(parsed);
      }
    } catch {
      // Continue with an empty action list if stored data is unavailable.
    }
  }, []);

  const toggleSavedAction = (action: string) => {
    const next = savedActions.includes(action)
      ? savedActions.filter((item) => item !== action)
      : [...savedActions, action];

    setSavedActions(next);

    try {
      window.localStorage.setItem(
        "climateai:saved-insight-actions",
        JSON.stringify(next)
      );
    } catch {
      window.alert("Unable to save this action in browser storage.");
    }
  };

  const filtered =
    filter === "all"
      ? insights
      : insights.filter((i) => i.impact.toLowerCase() === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">AI Insights</h1>
        <p className="mt-1 text-slate-400">
          Machine-learning powered recommendations to accelerate decarbonization
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {["all", "high", "medium"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
              filter === f
                ? "bg-green-500 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            {f === "all" ? "All Insights" : `${f} Impact`}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((insight) => (
          <div
            key={insight.id}
            className="rounded-2xl border border-border bg-card overflow-hidden"
          >
            <button
              onClick={() =>
                setExpanded(expanded === insight.id ? null : insight.id)
              }
              className="flex w-full items-start justify-between p-5 text-left"
            >
              <div className="flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      insight.impact === "High"
                        ? "bg-red-500/20 text-red-400"
                        : "bg-yellow-500/20 text-yellow-400"
                    }`}
                  >
                    {insight.impact} Impact
                  </span>
                  <span className="text-xs text-muted">
                    Confidence: {insight.confidence}%
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {insight.title}
                </h3>
                <p className="mt-1 text-sm text-green-400">
                  Potential savings: {insight.savings}
                </p>
              </div>
              <span className="ml-4 text-2xl text-slate-500">
                {expanded === insight.id ? "âˆ’" : "+"}
              </span>
            </button>
            {expanded === insight.id && (
              <div className="border-t border-border px-5 pb-5">
                <p className="mt-4 text-slate-300">{insight.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {insight.actions.map((a) => (
                    <button
                      key={a}
                      onClick={() => toggleSavedAction(a)}
                      className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                        savedActions.includes(a)
                          ? "border-green-500 bg-green-500/10 text-green-400"
                          : "border-border bg-slate-900 text-slate-300 hover:border-green-500 hover:text-green-400"
                      }`}
                    >
                      {savedActions.includes(a) ? `Saved ✓: ${a}` : a}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}




