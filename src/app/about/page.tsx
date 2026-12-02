import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-white">About ClimateAI</h1>
        <p className="mt-4 text-lg text-slate-400">
          Building the operating system for the net-zero economy
        </p>
      </div>

      <div className="prose prose-invert max-w-none space-y-8">
        <section className="rounded-2xl border border-border bg-card p-8">
          <h2 className="mb-4 text-2xl font-semibold text-white">Our Mission</h2>
          <p className="leading-relaxed text-slate-300">
            ClimateAI was founded to close the gap between climate ambition and
            operational reality. We provide organizations with real-time
            visibility into their carbon footprint, AI-powered pathways to
            reduce emissions, and seamless tools to report progress to
            stakeholders and regulators.
          </p>
        </section>

        <section className="rounded-2xl border border-border bg-card p-8">
          <h2 className="mb-4 text-2xl font-semibold text-white">
            Technology Stack
          </h2>
          <p className="mb-4 leading-relaxed text-slate-300">
            Built with the latest web and AI technologies for performance,
            scalability, and developer experience:
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 text-slate-300">
            <li>• Next.js 16 (App Router)</li>
            <li>• React 19</li>
            <li>• TypeScript 5</li>
            <li>• Tailwind CSS 4</li>
            <li>• Server Components + Client Interactivity</li>
            <li>• AI/ML models for forecasting & recommendations</li>
            <li>• Real-time IoT & ERP integrations</li>
            <li>• Secure multi-tenant architecture</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-8">
          <h2 className="mb-4 text-2xl font-semibold text-white">
            Real-World Impact
          </h2>
          <p className="leading-relaxed text-slate-300">
            ClimateAI is used by enterprises, municipalities, and sustainability
            teams worldwide to track millions of tons of CO₂e, optimize renewable
            energy portfolios, and produce audit-ready reports for CSRD, GHG
            Protocol, CDP, and SBTi frameworks. Our platform helps accelerate
            the transition to a low-carbon economy by turning data into
            decisive action.
          </p>
        </section>

        <div className="text-center">
          <Link href="/dashboard" className="btn-primary">
            Explore the Platform
          </Link>
        </div>
      </div>
    </div>
  );
}
