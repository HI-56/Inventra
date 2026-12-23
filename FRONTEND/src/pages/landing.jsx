
import { Link } from "react-router-dom";

const features = [
  {
    icon: "↗",
    title: "Real-Time Tracking",
    description: "Get live updates on your stock.",
  },
  {
    icon: "♧",
    title: "Smart Alerts",
    description: "Never miss a low stock item.",
  },
  {
    icon: "ϟ",
    title: "Seamless Management",
    description: "Handle everything in one place.",
  },
  {
    icon: "✓",
    title: "Secure & Reliable",
    description: "Your data, always protected.",
  },
];

const stats = [
  { label: "Total Products", value: "1,248", change: "+12%", icon: "▣" },
  { label: "Total Orders", value: "856", change: "+8%", icon: "▤" },
  { label: "Low Stock", value: "23", change: "Attention", icon: "⚠" },
];

const sales = [35, 48, 42, 58, 45, 70, 54, 62, 48, 75, 57, 68];

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="absolute inset-10 rounded-full bg-blue-500/20 blur-[100px]" />

      <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-[#0b1930] shadow-2xl shadow-blue-950/50 md:-rotate-2">
        <div className="flex min-h-105">
          <aside className="hidden w-36 shrink-0 border-r border-white/5 bg-[#081326] p-4 sm:block">
            <p className="mb-8 text-sm font-bold text-cyan-400">◈ Inventra</p>

            {["Dashboard", "Products", "Orders", "Customers", "Analytics"].map(
              (item, index) => (
                <div
                  key={item}
                  className={`mb-3 rounded-lg px-3 py-2 text-xs ${
                    index === 0
                      ? "bg-blue-500/20 text-cyan-300"
                      : "text-slate-400"
                  }`}
                >
                  {["⌂", "▣", "▤", "♙", "▥"][index]} {item}
                </div>
              ),
            )}
          </aside>

          <div className="min-w-0 flex-1 p-4 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Overview</p>
                <h3 className="text-xl font-bold text-white">Dashboard</h3>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500/20 text-sm text-cyan-300">
                H
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/4 p-2.5 sm:p-4"
                >
                  <p className="mb-2 text-lg text-cyan-400">{stat.icon}</p>
                  <p className="text-[10px] text-slate-400 sm:text-xs">
                    {stat.label}
                  </p>
                  <p className="text-lg font-bold text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[9px] text-emerald-400 sm:text-xs">
                    {stat.change}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-white/3 p-4">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-white">
                  Sales Overview
                </h4>
                <span className="rounded-md bg-white/5 px-2 py-1 text-[10px] text-slate-400">
                  Last 30 days
                </span>
              </div>

              <div className="flex h-36 items-end gap-1.5 sm:gap-3">
                {sales.map((height, index) => (
                  <div key={index} className="flex h-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-md bg-linear-to-t from-blue-700 to-cyan-400 opacity-80"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-between text-[9px] text-slate-500">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-amber-400/20 bg-amber-400/6 p-3">
              <div>
                <p className="text-xs font-semibold text-white">
                  Low Stock Alert
                </p>
                <p className="mt-1 text-[10px] text-slate-400">
                  Polo is running low (8 left)
                </p>
              </div>
              <span className="text-xl text-amber-400">⚠</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050e1d] text-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-125 w-125 rounded-full bg-blue-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-60 -left-40 h-125 w-125 rounded-full bg-cyan-500/10 blur-[130px]" />

      <section className="relative mx-auto grid min-h-[80vh] max-w-362.5 items-center gap-16 px-6 py-10 md:grid-cols-2 md:px-12 ">
        <div className="text-center md:text-left">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight text-white"
          >
            ◈ Invent<span className="text-cyan-400">ra</span>
          </Link>

          <div className="mb-7 flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/8 px-4 py-2 text-xs font-semibold text-cyan-300 max-md:mx-auto">
            <span className="text-lg">⚡</span>
            SMART INVENTORY MANAGEMENT
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Know what's on the shelf.
            <span className="mt-2 block bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Before it's gone.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg md:mx-0">
            Inventra tracks every unit across every location, flags what's
            running low, and helps you stay ahead of your inventory.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start">
            <Link
              to="/auth/signup"
              className="group flex items-center gap-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/40"
            >
              Register Now
              <span className="text-xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              to="/auth/login"
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/3 px-7 py-4 font-semibold text-slate-300 transition duration-300 hover:border-cyan-400/50 hover:text-white"
            >
              Login
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-slate-500 md:justify-start">
            <span>✓ Easy to use</span>
            <span>✓ Real-time updates</span>
            <span>✓ Complete control</span>
          </div>
        </div>

        <DashboardPreview />
      </section>

      <section className="relative mx-auto max-w-362.5 border-t border-white/8 px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="group flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-400/10 bg-blue-500/10 text-2xl font-bold text-cyan-400 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/15">
                {feature.icon}
              </div>

              <div>
                <h3 className="font-bold text-slate-200">{feature.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/6 px-6 py-7 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Inventra. All rights reserved.
      </footer>
    </main>
  );
}
