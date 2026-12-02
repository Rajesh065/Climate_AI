"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const features = [
  {
    icon: "📊",
    title: "Real-time Carbon Tracking",
    desc: "Monitor Scope 1, 2 & 3 emissions with IoT sensors and AI estimation models.",
  },
  {
    icon: "⚡",
    title: "Renewable Optimization",
    desc: "AI forecasts solar/wind output and suggests optimal energy mix & storage.",
  },
  {
    icon: "🤖",
    title: "AI Climate Insights",
    desc: "Predictive analytics for climate risk, carbon pricing, and reduction pathways.",
  },
  {
    icon: "📑",
    title: "Automated Reporting",
    desc: "Generate CSRD, GHG Protocol, and CDP compliant reports in one click.",
  },
  {
    icon: "🌱",
    title: "Offset Marketplace",
    desc: "Verified carbon credits from nature-based and tech-based solutions.",
  },
  {
    icon: "🔗",
    title: "Enterprise Integration",
    desc: "Connect ERP, IoT platforms, and supply-chain systems via secure APIs.",
  },
];

const stats = [
  { value: "2.4M+", label: "Tons CO₂ Tracked" },
  { value: "18k+", label: "Organizations" },
  { value: "42%", label: "Avg. Emission Cut" },
  { value: "150+", label: "Countries" },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative px-4 pb-20 pt-16 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/20 via-slate-900/0 to-transparent" />
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-sm text-green-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            AI-Powered Climate Action Platform 2026
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Accelerate Your Path to{" "}
            <span className="gradient-text">Net Zero</span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400">
            ClimateAI combines real-time data, machine learning, and actionable
            insights to help businesses, cities, and individuals measure, reduce,
            and offset carbon emissions at scale.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/dashboard" className="btn-primary text-base">
              🚀 Open Dashboard
            </Link>
            <Link href="/about" className="btn-secondary text-base">
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-card/50 p-6 backdrop-blur"
              >
                <div className="text-3xl font-bold text-green-400">{s.value}</div>
                <div className="mt-1 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Everything You Need for Climate Action
            </h2>
            <p className="mt-4 text-slate-400">
              A complete suite of tools powered by the latest AI models and
              real-world climate data.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="card-hover rounded-2xl border border-border bg-card p-6"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="mb-4 text-4xl">{f.icon}</div>
                <h3 className="mb-2 text-xl font-semibold text-white">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <details className="rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-semibold text-white">
                What can I track with ClimateAI?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                ClimateAI helps monitor Scope 1, 2 and 3 emissions, renewable energy activity and sustainability reporting.
              </p>
            </details>
            <details className="rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-semibold text-white">
                Can I generate sustainability reports?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                The Reports area provides a central place to review sustainability and compliance report records.
              </p>
            </details>
            <details className="rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-semibold text-white">
                Where can I view climate insights?
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Open AI Insights to explore the platform's climate analysis and recommendations.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-green-500/30 bg-gradient-to-br from-green-900/40 to-cyan-900/20 p-10 text-center shadow-2xl">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Ready to Make an Impact?
          </h2>
          <p className="mb-8 text-slate-300">
            Join thousands of organizations already reducing emissions with
            ClimateAI. Start tracking in minutes.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/dashboard" className="btn-primary">
              Launch Dashboard
            </Link>
            <Link href="/carbon" className="btn-secondary">
              Try Carbon Tracker
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
