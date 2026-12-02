"use client";

import { useState } from "react";

const reports = [
  { id: 1, name: "Q3 2026 GHG Inventory", type: "GHG Protocol", status: "Ready", date: "2026-10-15", size: "2.4 MB" },
  { id: 2, name: "CSRD Double Materiality Assessment", type: "CSRD", status: "Ready", date: "2026-09-28", size: "5.1 MB" },
  { id: 3, name: "CDP Climate Change 2026", type: "CDP", status: "Draft", date: "2026-11-02", size: "1.8 MB" },
  { id: 4, name: "Monthly Carbon Dashboard – Nov", type: "Internal", status: "Ready", date: "2026-12-01", size: "890 KB" },
  { id: 5, name: "Science-Based Targets Progress", type: "SBTi", status: "In Review", date: "2026-11-20", size: "3.2 MB" },
];

export default function ReportsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [generating, setGenerating] = useState(false);

  const handleDownload = (report: (typeof reports)[number]) => {
    const rows = [
      ["Report Name", "Type", "Status", "Date", "Size"],
      [report.name, report.type, report.status, report.date, report.size],
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `climate-report-${report.id}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Reports</h1>
          <p className="mt-1 text-slate-400">
            Automated compliance and sustainability reporting
          </p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="btn-primary"
        >
          {generating ? "Generating…" : "+ Generate New Report"}
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-slate-900/50">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-400">Report Name</th>
              <th className="px-4 py-3 font-medium text-slate-400">Type</th>
              <th className="px-4 py-3 font-medium text-slate-400">Status</th>
              <th className="px-4 py-3 font-medium text-slate-400">Date</th>
              <th className="px-4 py-3 font-medium text-slate-400">Size</th>
              <th className="px-4 py-3 font-medium text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr
                key={r.id}
                className={`border-b border-border/50 hover:bg-slate-800/50 ${
                  selected === r.id ? "bg-green-500/5" : ""
                }`}
                onClick={() => setSelected(r.id)}
              >
                <td className="px-4 py-3 font-medium text-white">{r.name}</td>
                <td className="px-4 py-3 text-slate-300">{r.type}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      r.status === "Ready"
                        ? "bg-green-500/20 text-green-400"
                        : r.status === "Draft"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-blue-500/20 text-blue-400"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-400">{r.date}</td>
                <td className="px-4 py-3 text-slate-400">{r.size}</td>
                <td className="px-4 py-3">
                  <button onClick={(event) => { event.stopPropagation(); handleDownload(r); }} className="text-green-400 hover:underline" aria-label={`Download ${r.name} as CSV`}>
                    Download CSV
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-2xl">📑</div>
          <div className="mt-2 font-semibold text-white">GHG Protocol</div>
          <p className="mt-1 text-sm text-muted">
            Corporate Standard & Scope 3 compliant inventories
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-2xl">🇪🇺</div>
          <div className="mt-2 font-semibold text-white">CSRD / ESRS</div>
          <p className="mt-1 text-sm text-muted">
            European Sustainability Reporting Standards ready
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="text-2xl">🌍</div>
          <div className="mt-2 font-semibold text-white">CDP & SBTi</div>
          <p className="mt-1 text-sm text-muted">
            Automated responses and progress tracking
          </p>
        </div>
      </div>
    </div>
  );
}
