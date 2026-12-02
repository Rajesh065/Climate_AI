import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌍</span>
              <span className="text-lg font-bold text-white">
                Climate<span className="text-green-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-muted">
              Empowering organizations and individuals to combat climate change
              with AI-driven insights, carbon tracking, and renewable energy
              optimization.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">Platform</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/dashboard" className="hover:text-green-400">Dashboard</Link></li>
              <li><Link href="/carbon" className="hover:text-green-400">Carbon Tracker</Link></li>
              <li><Link href="/energy" className="hover:text-green-400">Renewable Energy</Link></li>
              <li><Link href="/insights" className="hover:text-green-400">AI Insights</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">Resources</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/reports" className="hover:text-green-400">Reports</Link></li>
              <li><Link href="/about" className="hover:text-green-400">About Us</Link></li>
              <li><Link href="/settings" className="hover:text-green-400">Settings</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">Connect</h4>
            <p className="text-sm text-muted">
              Join the global movement for a sustainable future. Track, reduce,
              and offset your carbon footprint today.
            </p>
            <div className="mt-4 flex gap-3" aria-label="Social media platforms">
              <span role="img" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm">𝕏</span>
              <span role="img" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm">in</span>
              <span role="img" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm">▶</span>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted">
          © 2026 ClimateAI Platform. Built for a sustainable planet. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
