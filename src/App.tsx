import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Featured", href: "#featured" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const features = [
  {
    title: "Cash flow radar",
    description: "See incoming revenue, burn rate, and runway in one place without digging through spreadsheets.",
  },
  {
    title: "Smart approvals",
    description: "Route payouts, invoices, and requests with clear review steps and a tidy audit trail.",
  },
  {
    title: "Team-ready reporting",
    description: "Send polished summaries to founders, finance leads, and operators in a format they can read fast.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$19",
    period: "/mo",
    description: "For solo founders who need a clean overview of daily money movement.",
    features: ["1 workspace", "Basic reports", "Email support"],
    featured: false,
  },
  {
    name: "Growth",
    price: "$49",
    period: "/mo",
    description: "For growing teams that want live visibility and a smoother monthly close.",
    features: ["5 workspaces", "Forecasting tools", "Priority support"],
    featured: true,
  },
  {
    name: "Scale",
    price: "$99",
    period: "/mo",
    description: "For finance teams that need deeper controls, consistency, and collaboration.",
    features: ["Unlimited workspaces", "Approval flows", "Dedicated success"],
    featured: false,
  },
];

const heroBars = [54, 70, 44, 79, 62, 88, 75, 92, 66, 83];

const heroLinePath =
  "M 0 154 C 52 150, 76 114, 120 122 C 156 130, 192 96, 240 104 C 290 112, 314 72, 360 84 C 410 98, 432 58, 480 66 C 532 76, 558 122, 600 118 C 648 114, 670 88, 720 72";

export default function App() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-200">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12h4l3-7 3 14 2-7h4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>
              <span className="block text-lg font-semibold tracking-tight text-white">LedgerFlow</span>
              <span className="block text-xs uppercase tracking-[0.3em] text-slate-400">Finance app</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
          >
            Request demo
          </a>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="relative isolate overflow-hidden border-b border-white/10 bg-slate-950"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),radial-gradient(circle_at_80%_20%,_rgba(59,130,246,0.16),_transparent_30%),linear-gradient(180deg,_rgba(15,23,42,0.2),_rgba(2,6,23,1))]" />
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />

          <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-[1fr_1.02fr] lg:px-8 lg:py-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <p className="text-sm font-medium uppercase tracking-[0.45em] text-cyan-300/80">LedgerFlow</p>
              <h1 className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Finance that feels clear from day one.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
                Track cash flow, approvals, and reporting in one calm workspace built for modern finance teams.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Explore pricing
                </a>
                <a
                  href="#featured"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
                >
                  See features
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Live treasury view</span>
                  <span>Updated 2 min ago</span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Monthly run rate</span>
                      <span className="text-emerald-300">+14.2%</span>
                    </div>
                    <div className="mt-4 flex h-36 items-end gap-2">
                      {heroBars.map((bar, index) => (
                        <motion.span
                          key={bar}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: `${bar}%`, opacity: 1 }}
                          transition={{ duration: 0.7, delay: 0.25 + index * 0.05, ease: "easeOut" }}
                          className="flex-1 rounded-t-xl bg-gradient-to-t from-cyan-500 via-sky-400 to-indigo-400"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>Working capital</span>
                      <span>$248k</span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {[
                        ["Invoices paid on time", "94%"],
                        ["Approvals pending", "6"],
                        ["Forecast window", "90 days"],
                      ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between border-b border-white/5 pb-2 text-sm last:border-none last:pb-0">
                          <span className="text-slate-400">{label}</span>
                          <span className="font-medium text-white">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Cash flow forecast</span>
                    <span>Next 12 weeks</span>
                  </div>

                  <svg viewBox="0 0 720 220" className="mt-3 h-52 w-full">
                    <defs>
                      <linearGradient id="lineGlow" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#818cf8" />
                      </linearGradient>
                    </defs>
                    <path d={heroLinePath} fill="none" stroke="url(#lineGlow)" strokeWidth="4" strokeLinecap="round" />
                    <path
                      d={`${heroLinePath} L 720 220 L 0 220 Z`}
                      fill="url(#lineGlow)"
                      opacity="0.12"
                    />
                    <g stroke="rgba(148,163,184,0.12)">
                      {[44, 88, 132, 176].map((line) => (
                        <line key={line} x1="0" x2="720" y1={line} y2={line} />
                      ))}
                    </g>
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="featured" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <p className="text-sm font-medium uppercase tracking-[0.4em] text-cyan-300/80">Featured</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Everything you need to monitor money with less noise.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-400">
              LedgerFlow keeps the core workflow simple so your team can move quickly and still stay in control.
            </p>
          </motion.div>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                className="grid gap-4 py-6 sm:grid-cols-[180px_1fr] sm:items-start"
              >
                <p className="text-lg font-medium text-white">0{index + 1}</p>
                <div>
                  <h3 className="text-lg font-medium text-white">{feature.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="pricing" className="border-y border-white/10 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <p className="text-sm font-medium uppercase tracking-[0.4em] text-cyan-300/80">Pricing</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Simple plans that scale with the way you work.
              </h2>
            </motion.div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {pricingPlans.map((plan, index) => (
                <motion.article
                  key={plan.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                  whileHover={{ y: -6 }}
                  className={`relative rounded-3xl border p-8 transition ${
                    plan.featured
                      ? "border-cyan-400/50 bg-cyan-400/10 shadow-2xl shadow-cyan-950/25"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  {plan.featured ? (
                    <span className="absolute right-6 top-6 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
                      Most popular
                    </span>
                  ) : null}

                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{plan.description}</p>

                  <div className="mt-6 flex items-end gap-2">
                    <span className="text-4xl font-semibold tracking-tight text-white">{plan.price}</span>
                    <span className="pb-1 text-sm text-slate-400">{plan.period}</span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-slate-300">
                    {plan.features.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-cyan-300" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                      plan.featured
                        ? "bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                        : "border border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10"
                    }`}
                  >
                    Start with {plan.name}
                  </a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-xl"
            >
              <p className="text-sm font-medium uppercase tracking-[0.4em] text-cyan-300/80">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Let&apos;s map the right setup for your finance team.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-400">
                Tell us a little about your workflow and we&apos;ll help shape the right plan, rollout, and support.
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <p className="border-l border-cyan-400/40 pl-4 text-slate-300">
                  Typical response time: one business day.
                </p>
                <p className="border-l border-cyan-400/40 pl-4 text-slate-300">
                  Best for teams handling reporting, approvals, and monthly close.
                </p>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-slate-950/30 sm:p-8"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-100"
                >
                  Thanks. We received your message and will follow up shortly.
                </motion.div>
              ) : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60"
                    placeholder="Your name"
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-300">
                  <span>Email</span>
                  <input
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60"
                    placeholder="you@company.com"
                  />
                </label>
              </div>

              <label className="mt-4 block space-y-2 text-sm text-slate-300">
                <span>Company</span>
                <input
                  name="company"
                  type="text"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60"
                  placeholder="Company name"
                />
              </label>

              <label className="mt-4 block space-y-2 text-sm text-slate-300">
                <span>Message</span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60"
                  placeholder="What do you want to improve in your finance workflow?"
                />
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Send inquiry
              </button>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>LedgerFlow. Clear finance for growing teams.</p>
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="transition hover:text-slate-300">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
