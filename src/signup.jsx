import React, { useState } from "react";

export default function GoodLifeLandingPage() {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#06020d] text-white">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-purple-700/30 blur-[120px]" />
        <div className="absolute right-[-10%] top-[15%] h-[500px] w-[500px] rounded-full bg-fuchsia-500/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[25%] h-[520px] w-[520px] rounded-full bg-indigo-500/20 blur-[140px]" />
      </div>

      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-4 shadow-2xl shadow-purple-950/20 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-400 via-fuchsia-500 to-indigo-600 shadow-lg shadow-purple-500/30">
              <span className="text-lg font-black tracking-tight">GL</span>
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide">GoodLife</p>
              <p className="text-xs text-white/45">Smart money that saves itself.</p>
            </div>
          </div>

          <a
            href="#signup"
            className="hidden rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/15 sm:inline-flex"
          >
            Join waitlist
          </a>
        </nav>

        <div className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-purple-300/10 px-4 py-2 text-sm text-purple-100 shadow-lg shadow-purple-950/20 backdrop-blur-xl">
              <span>✦</span>
              Built for Gen Z money control
            </div>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
                Stop guessing what you can spend.
                <span className="block bg-gradient-to-r from-purple-200 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
                  Let GL split it first.
                </span>
              </h1>

              <p className="max-w-2xl text-lg leading-8 text-white/65 sm:text-xl">
                GoodLife automatically visualizes your paycheck into Spend, Save, and Invest buckets so you always know what is safe to spend before your money disappears.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#signup"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 px-7 py-4 text-base font-bold shadow-2xl shadow-purple-600/30 transition hover:scale-[1.02]"
              >
                Get early access
                <span className="transition group-hover:translate-x-1">→</span>
              </a>

              <a
                href="#how"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.06] px-7 py-4 text-base font-bold text-white/85 backdrop-blur-xl transition hover:bg-white/10"
              >
                See how it works
              </a>
            </div>

            <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
              {[
                "Auto-split paychecks",
                "Know safe-to-spend",
                "Built for real life",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-white/60">
                  <span className="text-purple-300">✓</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2.2rem] bg-gradient-to-br from-purple-500/30 via-fuchsia-500/20 to-indigo-500/30 blur-2xl" />
            <div className="relative rounded-[2.2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-purple-950/40 backdrop-blur-2xl">
              <div className="rounded-[1.7rem] border border-white/10 bg-[#0c0616]/80 p-5">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/45">Paycheck detected</p>
                    <h2 className="text-3xl font-black tracking-tight">+$500.00</h2>
                  </div>
                  <div className="rounded-2xl bg-purple-400/10 p-3 text-purple-200">
                    <span className="text-2xl">⚡</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <Bucket label="Spend" amount="$250" percent="50%" />
                  <Bucket label="Save" amount="$150" percent="30%" />
                  <Bucket label="Invest" amount="$100" percent="20%" />
                </div>

                <div className="mt-6 rounded-3xl border border-purple-300/15 bg-gradient-to-br from-purple-400/15 to-fuchsia-400/10 p-5">
                  <p className="text-sm text-white/50">Safe to spend right now</p>
                  <p className="mt-1 text-4xl font-black tracking-tight">$200 left</p>
                  <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[80%] rounded-full bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 shadow-[0_0_25px_rgba(168,85,247,0.8)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-purple-300">The GL difference</p>
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">Budgeting after you spend is too late.</h2>
          <p className="mt-4 text-lg leading-8 text-white/60">GL is designed around one simple idea: your money should organize itself the moment it hits.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Feature icon="💸" title="Split on impact" text="When money comes in, GL shows where it should go before you start spending blindly." />
          <Feature icon="🛡️" title="Protect your goals" text="Your Save and Invest buckets stay visually separate from everyday spending decisions." />
          <Feature icon="✨" title="Built to feel good" text="A clean, vibey money dashboard that makes staying disciplined feel rewarding." />
        </div>
      </section>

      <section id="signup" className="relative mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8 lg:px-10">
        <div className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] shadow-2xl shadow-purple-950/40 backdrop-blur-2xl lg:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-gradient-to-br from-purple-500/20 via-fuchsia-500/10 to-indigo-500/20 p-8 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-purple-200">Early access</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-5xl">Be one of the first to taste the GoodLife.</h2>
            <p className="mt-5 text-lg leading-8 text-white/65">Join the waitlist and help shape the app before the full launch.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-8 sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="First name" name="firstName" placeholder="Theo" required />
              <Input label="Email" name="email" type="email" placeholder="you@email.com" required />
            </div>

            <Input label="Phone number" name="phone" type="tel" placeholder="Optional" />

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-white/70">What do you want GL to help with?</span>
              <textarea
                name="message"
                rows="4"
                placeholder="Saving more, knowing what I can spend, investing, stopping overspending..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-300/40 focus:bg-white/[0.08]"
              />
            </label>

            <button
              type="submit"
              disabled={status === "loading"}
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 px-6 py-4 text-base font-black shadow-2xl shadow-purple-600/25 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? "Joining..." : "Join the waitlist"}
              <span className="transition group-hover:translate-x-1">→</span>
            </button>

            {status === "success" && <p className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">You’re in. Welcome to the GoodLife.</p>}
            {status === "error" && <p className="rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">Something went wrong. Check your Formspree ID and try again.</p>}

            <p className="text-center text-xs text-white/35">No spam. Just launch updates, early testing, and GL access.</p>
          </form>
        </div>
      </section>
    </main>
  );
}

function Bucket({ label, amount, percent }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-white/45">{label}</p>
          <p className="text-2xl font-black">{amount}</p>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-purple-100">{percent}</span>
      </div>
    </div>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="rounded-[1.7rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-purple-950/20 backdrop-blur-xl">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-400/10 text-2xl">
        {icon}
      </div>
      <h3 className="text-xl font-black tracking-tight">{title}</h3>
      <p className="mt-3 leading-7 text-white/55">{text}</p>
    </div>
  );
}

function Input({ label, name, type = "text", placeholder, required = false }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-white/70">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-300/40 focus:bg-white/[0.08]"
      />
    </label>
  );
}
