import { useState } from "react";

const checks = [
  { label: "Syntax", value: "valid", tone: "text-emerald-700 bg-emerald-50" },
  { label: "Domain + MX", value: "found", tone: "text-emerald-700 bg-emerald-50" },
  { label: "SMTP handshake", value: "clear", tone: "text-emerald-700 bg-emerald-50" },
  { label: "Disposable list", value: "not listed", tone: "text-emerald-700 bg-emerald-50" },
];

export function LandingSplit() {
  const [email, setEmail] = useState("hello@northstar.studio");
  const [verified, setVerified] = useState(true);
  const [copied, setCopied] = useState(false);

  const verify = () => {
    setVerified(false);
    window.setTimeout(() => setVerified(true), 700);
  };

  return (
    <main className="min-h-[100dvh] overflow-hidden bg-[#f5f7f3] text-[#132b28]" style={{ fontFamily: "'DM Sans', ui-sans-serif, sans-serif" }}>
      <div className="mx-auto flex min-h-[100dvh] max-w-[1320px] flex-col lg:flex-row">
        <aside className="relative flex w-full flex-col justify-between overflow-hidden bg-[#183c37] px-6 py-7 text-[#eef5e9] lg:w-[37%] lg:px-9 lg:py-9">
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-[#adc98e]/20" />
          <div className="absolute -bottom-10 -left-6 h-48 w-48 rounded-full border border-[#adc98e]/15" />
          <header className="relative flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="grid h-8 w-8 place-items-center rounded-[10px] bg-[#c8f269] text-[#183c37]">
                <span className="text-sm font-black">e2</span>
              </div>
              <span className="font-semibold tracking-[-0.03em]">email2verify</span>
            </div>
            <button className="rounded-full border border-[#d7e8c9]/25 px-3 py-1.5 text-[11px] text-[#d7e8c9]/80 transition hover:bg-[#d7e8c9]/10" onClick={() => alert("Documentation is opening soon.")}>Docs ↗</button>
          </header>

          <section className="relative py-14 lg:py-0">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c8f269]">Deliverability, before send</p>
            <h1 className="max-w-[390px] text-[clamp(2.6rem,6vw,5.15rem)] font-semibold leading-[0.91] tracking-[-0.075em]">
              Know who&apos;s real.
            </h1>
            <p className="mt-7 max-w-[315px] text-sm leading-6 text-[#c8d9c7]">
              A quiet check before the loud mistake. Validate every address, protect your sender reputation, and send with a clean list.
            </p>
            <div className="mt-10 flex items-center gap-3 text-xs text-[#d7e8c9]/70">
              <span className="h-px w-9 bg-[#c8f269]" />
              <span>Trusted by careful senders</span>
            </div>
          </section>

          <footer className="relative flex items-end justify-between border-t border-[#d7e8c9]/15 pt-5 text-[10px] text-[#c8d9c7]/65">
            <span>© 2024 Email2Verify</span>
            <span className="font-mono">v1.4 / LIVE</span>
          </footer>
        </aside>

        <section className="flex-1 px-5 py-6 sm:px-8 lg:px-14 lg:py-9">
          <nav className="mb-12 flex items-center justify-between text-xs">
            <div className="flex gap-6 text-[#53706a]">
              <button className="font-semibold text-[#183c37]">Single check</button>
              <button className="transition hover:text-[#183c37]" onClick={() => alert("Bulk verification requires an account.")}>Bulk upload</button>
              <button className="transition hover:text-[#183c37]" onClick={() => alert("API docs are opening soon.")}>API</button>
            </div>
            <button onClick={() => alert("Sign in is coming soon.")} className="rounded-full bg-[#183c37] px-4 py-2 font-semibold text-[#eff5e9] transition hover:bg-[#2a5a50]">Sign in</button>
          </nav>

          <div className="mx-auto max-w-[610px]">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#778e81]">Instant verification</p>
                <h2 className="text-3xl font-semibold tracking-[-0.06em] text-[#183c37] sm:text-4xl">Check an address.</h2>
              </div>
              <span className="hidden text-right text-[11px] leading-4 text-[#778e81] sm:block">No message sent.<br />No data stored.</span>
            </div>

            <div className="rounded-[24px] border border-[#dce5d9] bg-[#fbfcf9] p-2 shadow-[0_18px_50px_rgba(30,68,55,0.08)]">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input aria-label="Email address" value={email} onChange={(event) => setEmail(event.target.value)} className="min-h-14 flex-1 bg-transparent px-5 text-base text-[#183c37] outline-none placeholder:text-[#9aada0]" placeholder="you@company.com" />
                <button onClick={verify} className="min-h-14 rounded-[17px] bg-[#c8f269] px-7 text-sm font-bold text-[#183c37] transition hover:bg-[#b6df53] active:scale-[.98]">{verified ? "Verify email" : "Checking…"}</button>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-[1fr_auto] items-center gap-4 border-b border-[#dce5d9] pb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#778e81]">Latest result</p>
                <p className="mt-1 truncate text-sm font-semibold text-[#183c37]">{email || "No address entered"}</p>
              </div>
              <div className={`flex items-center gap-2 rounded-full px-3 py-2 text-[11px] font-bold ${verified ? "bg-[#e4f3d5] text-[#38713f]" : "bg-[#f0e9c5] text-[#806e2a]"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${verified ? "bg-[#5baf63]" : "bg-[#c3a43a]"}`} />
                {verified ? "DELIVERABLE" : "CHECKING"}
              </div>
            </div>

            <div className="mt-6 divide-y divide-[#e5ebe2] rounded-[20px] border border-[#e0e8dc] bg-white/60 px-5">
              {checks.map((check, index) => (
                <div key={check.label} className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#edf4e8] text-[10px] font-bold text-[#56805d]">0{index + 1}</span>
                    <span className="text-sm text-[#49665c]">{check.label}</span>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${check.tone}`}>{check.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-[1.2fr_.8fr]">
              <div className="rounded-[20px] bg-[#e8f0e2] p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d8877]">For your team</p>
                <p className="mt-2 max-w-[260px] text-lg font-semibold leading-6 tracking-[-0.04em] text-[#183c37]">Clean lists. Calm campaigns.</p>
                <button onClick={() => alert("Bulk verification requires an account.")} className="mt-5 text-xs font-bold text-[#39714c] underline decoration-[#9fbd91] underline-offset-4">Upload a CSV →</button>
              </div>
              <div className="rounded-[20px] bg-[#183c37] p-5 text-[#eef5e9]">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a9c5a6]">Developer access</p>
                <p className="mt-2 text-sm leading-5 text-[#e0ebdb]">One endpoint. Nine checks.</p>
                <button onClick={() => { navigator.clipboard?.writeText("curl email2verify.com/api/verify"); setCopied(true); window.setTimeout(() => setCopied(false), 1500); }} className="mt-5 rounded-full border border-[#d7e8c9]/30 px-3 py-1.5 text-[10px] font-semibold text-[#c8f269] transition hover:bg-[#d7e8c9]/10">{copied ? "Copied" : "Copy curl"}</button>
              </div>
            </div>
            <p className="mt-8 text-center text-[11px] text-[#82988a]">100 checks free · No credit card · Results in milliseconds</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default LandingSplit;