"use client";

import { useState } from "react";

const categories = [
  { id: "scope1", name: "Scope 1 â€“ Direct", icon: "ðŸ­", color: "from-red-500 to-orange-500" },
  { id: "scope2", name: "Scope 2 â€“ Electricity", icon: "ðŸ’¡", color: "from-yellow-500 to-amber-500" },
  { id: "scope3", name: "Scope 3 â€“ Value Chain", icon: "ðŸšš", color: "from-blue-500 to-cyan-500" },
];

const sampleEntries = [
  { id: 1, date: "2026-11-28", category: "Scope 1", source: "Natural Gas Boiler", amount: 42.5, unit: "tCOâ‚‚e" },
  { id: 2, date: "2026-11-27", category: "Scope 2", source: "Grid Electricity", amount: 18.3, unit: "tCOâ‚‚e" },
  { id: 3, date: "2026-11-26", category: "Scope 3", source: "Business Travel (Air)", amount: 9.7, unit: "tCOâ‚‚e" },
  { id: 4, date: "2026-11-25", category: "Scope 1", source: "Company Fleet Diesel", amount: 15.2, unit: "tCOâ‚‚e" },
  { id: 5, date: "2026-11-24", category: "Scope 3", source: "Purchased Goods", amount: 67.1, unit: "tCOâ‚‚e" },
];

export default function CarbonPage() {
  const [activeCategory, setActiveCategory] = useState("scope1");
  const [showForm, setShowForm] = useState(false);
  const [entries, setEntries] = useState(sampleEntries);
  const [form, setForm] = useState({ source: "", amount: "", category: "Scope 1" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(form.amount);

    if (!form.source.trim() || !Number.isFinite(amount) || amount <= 0) {
      window.alert("Enter an emission source and an amount greater than zero.");
      return;
    }
    setEntries([
      {
        id: Date.now(),
        date: new Date().toISOString().slice(0, 10),
        category: form.category,
        source: form.source.trim(),
        amount,
        unit: "tCOâ‚‚e",
      },
      ...entries,
    ]);
    setForm({ source: "", amount: "", category: "Scope 1" });
    setShowForm(false);
  };

  const total = entries.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Carbon Tracker</h1>
          <p className="mt-1 text-slate-400">
            Log, categorize, and analyze greenhouse gas emissions
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          {showForm ? "Cancel" : "+ Add Emission Entry"}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`card-hover rounded-2xl border p-5 text-left ${
              activeCategory === c.id
                ? "border-green-500 bg-green-500/10"
                : "border-border bg-card"
            }`}
          >
            <div className="mb-2 text-3xl">{c.icon}</div>
            <div className="font-semibold text-white">{c.name}</div>
            <div className="mt-1 text-sm text-muted">
              {entries
                .filter((e) => e.category.includes(c.name.split("â€“")[0].trim()))
                .reduce((s, e) => s + e.amount, 0)
                .toFixed(1)}{" "}
              tCOâ‚‚e
            </div>
          </button>
        ))}
      </div>

      {/* Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-2xl border border-border bg-card p-6"
        >
          <h3 className="mb-4 text-lg font-semibold text-white">
            New Emission Entry
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-sm text-slate-400">Source</label>
              <input
                type="text"
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                placeholder="e.g. Diesel Generator"
                className="w-full rounded-lg border border-border bg-slate-900 px-3 py-2 text-white outline-none focus:border-green-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">
                Amount (tCOâ‚‚e)
              </label>
              <input
                type="number"
                step="0.1"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="0.0"
                className="w-full rounded-lg border border-border bg-slate-900 px-3 py-2 text-white outline-none focus:border-green-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-lg border border-border bg-slate-900 px-3 py-2 text-white outline-none focus:border-green-500"
              >
                <option>Scope 1</option>
                <option>Scope 2</option>
                <option>Scope 3</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn-primary mt-4">
            Save Entry
          </button>
        </form>
      )}

      {/* Total */}
      <div className="mb-6 rounded-2xl border border-green-500/30 bg-green-500/5 p-4 text-center">
        <span className="text-sm text-slate-400">Total Logged Emissions</span>
        <div className="text-3xl font-bold text-green-400">
          {total.toFixed(1)} <span className="text-lg">tCOâ‚‚e</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-slate-900/50">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-400">Date</th>
              <th className="px-4 py-3 font-medium text-slate-400">Category</th>
              <th className="px-4 py-3 font-medium text-slate-400">Source</th>
              <th className="px-4 py-3 font-medium text-slate-400 text-right">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr
                key={e.id}
                className="border-b border-border/50 hover:bg-slate-800/50"
              >
                <td className="px-4 py-3 text-slate-300">{e.date}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-700 px-2 py-0.5 text-xs">
                    {e.category}
                  </span>
                </td>
                <td className="px-4 py-3 text-white">{e.source}</td>
                <td className="px-4 py-3 text-right font-medium text-green-400">
                  {e.amount} {e.unit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}




