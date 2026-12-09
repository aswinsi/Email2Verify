import { useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CircleHelp,
  Code2,
  FileSpreadsheet,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EmailChecker } from "@/components/verification/EmailChecker";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

const comparison = [
  {
    name: "Email2Verify",
    href: "/pricing",
    offer: "$29 one-time",
    allowance: "20,000 checks",
    unitPrice: "$1.45",
    expiry: "Never expires",
    featured: true,
  },
  {
    name: "NeverBounce",
    href: "https://www.neverbounce.com/pricing",
    offer: "$8 / 1,000",
    allowance: "Pay as you go",
    unitPrice: "$8.00",
    expiry: "12 months",
  },
  {
    name: "Bouncer",
    href: "https://www.usebouncer.com/pricing",
    offer: "$8 / 1,000",
    allowance: "1,000-credit minimum",
    unitPrice: "$8.00",
    expiry: "Never expires",
  },
  {
    name: "ZeroBounce",
    href: "https://www.zerobounce.net/pricing",
    offer: "$39 minimum",
    allowance: "2,000 checks",
    unitPrice: "$19.50",
    expiry: "Depends on plan / account terms",
  },
];

export default function Landing() {
  const { user, login } = useAuth();
  const [, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);
  const checkerCardRef = useRef<HTMLDivElement>(null);
  const curlCommand = `curl -X POST https://email2verify.com/api/verify/single \\
  -H "X-API-Key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@gmail.com"
  }'`;

  const openBulk = () => {
    if (!user) {
      login();
      return;
    }
    setLocation("/bulk");
  };

  const scrollToChecker = () => {
    document
      .getElementById("verify")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    checkerCardRef.current?.animate(
      [
        {
          outline: "0 solid hsl(var(--primary) / 0)",
          boxShadow: "0 25px 80px -42px rgba(30,45,70,.36)",
        },
        {
          outline: "5px solid hsl(var(--primary) / 0.22)",
          boxShadow:
            "0 0 0 9px hsl(var(--primary) / 0.1), 0 25px 80px -42px rgba(30,45,70,.36)",
        },
        {
          outline: "0 solid hsl(var(--primary) / 0)",
          boxShadow: "0 25px 80px -42px rgba(30,45,70,.36)",
        },
      ],
      { duration: 1500, easing: "ease-out" },
    );
  };

  return (
    <div className="landing-shell flex min-h-[100dvh] flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden border-b landing-rule">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
          >
            <span className="absolute left-[48%] top-8 -rotate-3 rounded-full border border-primary/10 bg-background/75 px-3 py-1.5 font-mono text-[10px] text-muted-foreground/70 shadow-sm">
              hello@example.com
            </span>
            <span className="absolute bottom-12 left-5 rotate-[-5deg] rounded-full border border-primary/10 bg-background/75 px-3 py-1.5 font-mono text-[10px] text-muted-foreground/55 shadow-sm">
              team@example.org
            </span>
            <span className="absolute bottom-16 right-8 rotate-3 rounded-full border border-primary/10 bg-background/75 px-3 py-1.5 font-mono text-[10px] text-muted-foreground/55 shadow-sm">
              ops@example.net
            </span>
          </div>
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-24 lg:grid-cols-[1.02fr_.98fr] lg:gap-16">
            <div className="landing-reveal relative z-10">
              <div className="landing-eyebrow mb-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" />
                EMAIL VERIFICATION WITHOUT THE BLACK BOX
              </div>
              <h1 className="max-w-3xl text-[2.7rem] leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[4.2rem]">
                A verdict is only useful when you can{" "}
                <span className="relative inline-block text-primary">
                  see why
                  <span className="absolute -bottom-1 left-0 h-[5px] w-full -rotate-1 bg-[hsl(var(--accent))]" />
                </span>
                .
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground md:text-[1.12rem]">
                Email2Verify checks syntax, disposable-domain status,
                mail-server records and SMTP signals—then shows what’s clear,
                what’s risky and what needs a closer look.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={scrollToChecker}
                  size="lg"
                  className="h-12 gap-2 rounded-xl px-6 shadow-md shadow-primary/15"
                >
                  Verify now for free
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:inline" />
                </Button>
                <Button
                  onClick={openBulk}
                  size="lg"
                  variant="outline"
                  className="h-12 gap-2 rounded-xl border-foreground/20 bg-card/70 px-6"
                >
                  <FileSpreadsheet className="h-4 w-4" /> Go to Bulk
                  Verification
                </Button>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                Get{" "}
                <strong className="font-semibold text-foreground">
                  100 free verification credits
                </strong>{" "}
                when you sign-in
              </p>
              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t landing-rule pt-5 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-primary" /> Syntax &
                  disposable status
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-primary" /> Domain & MX
                  records
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-primary" /> SMTP & mailbox
                  signals
                </span>
              </div>
            </div>

            <div id="verify" className="landing-reveal-delay scroll-mt-24">
              <div
                ref={checkerCardRef}
                className="relative rounded-[1.65rem] border border-foreground/10 bg-card p-3 shadow-[0_25px_80px_-42px_rgba(30,45,70,.36)] sm:p-5"
              >
                <div className="absolute -right-3 -top-3 hidden items-center justify-center sm:flex">
                  <img
                    src="/logo.png"
                    alt="Email2Verify logo"
                    className="h-10 w-10 object-contain"
                  />
                </div>

                <EmailChecker />
              </div>
              <div className="mt-4 flex items-start gap-2 px-2 text-xs leading-5 text-muted-foreground">
                <CircleHelp className="mt-0.5 h-4 w-4 shrink-0" />
                SMTP and mailbox responses can be ambiguous. A result is a
                signal to guide your next step, not a promise of inbox
                placement.
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[.72fr_1.28fr]">
          <div>
            <div className="landing-eyebrow text-[11px] font-semibold uppercase text-primary">
              The checks, in plain sight
            </div>
            <h2 className="mt-4 max-w-md text-3xl leading-tight tracking-[-0.04em] md:text-4xl">
              Useful signals. No mystery score.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-muted-foreground">
              Follow the evidence behind each result—from address format to the
              mail server’s response—and decide how to handle the uncertain
              cases.
            </p>
            <Link
              href="/how-it-works"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            >
              See how verification works <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-0 border-y landing-rule sm:grid-cols-2">
            {[
              [
                "01",
                "Syntax & domain",
                "Check the address format and whether its domain has mail-server records.",
              ],
              [
                "02",
                "Disposable status",
                "Flag addresses from domains identified as disposable.",
              ],
              [
                "03",
                "SMTP response",
                "Inspect server response signals without sending an email message.",
              ],
              [
                "04",
                "Mailbox & catch-all",
                "Show mailbox and catch-all signals, including when the answer is unclear.",
              ],
            ].map(([number, title, copy], index) => (
              <article
                key={number}
                className={`border-b landing-rule py-6 sm:px-6 ${index % 2 === 0 ? "sm:border-r" : ""}`}
              >
                <div className="landing-eyebrow text-[10px] font-semibold text-primary">
                  {number}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {copy}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y landing-rule bg-[hsl(var(--secondary)/.55)]">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
            <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <div className="landing-eyebrow text-[11px] font-semibold uppercase text-primary">
                  A simple way to start
                </div>
                <h2 className="mt-3 max-w-2xl text-3xl tracking-[-0.04em] md:text-4xl">
                  One address, a list, or your own integration.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                Use the route that fits the job. Each surface returns the same
                practical verification signals.
              </p>
            </div>
            <div className="grid overflow-hidden rounded-2xl border border-foreground/10 bg-card md:grid-cols-3">
              <article className="p-6 md:border-r landing-rule">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="landing-eyebrow mt-5 text-[10px] font-semibold uppercase text-muted-foreground">
                  Single
                </div>
                <h3 className="mt-2 text-xl">Check an address</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Enter one email to see deliverable, undeliverable, or
                  uncertain signals and their checks.
                </p>
                <button
                  type="button"
                  onClick={scrollToChecker}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Use the checker <ArrowRight className="h-4 w-4" />
                </button>
              </article>
              <article className="border-t p-6 md:border-r md:border-t-0 landing-rule">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[hsl(var(--accent)/.55)] text-foreground">
                  <FileSpreadsheet className="h-5 w-5" />
                </div>
                <div className="landing-eyebrow mt-5 text-[10px] font-semibold uppercase text-muted-foreground">
                  CSV
                </div>
                <h3 className="mt-2 text-xl">Review a list</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Upload a CSV through the existing bulk workflow. Free accounts
                  support up to 10 emails per file.
                </p>
                <button
                  type="button"
                  onClick={openBulk}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Go to CSV verification <ArrowRight className="h-4 w-4" />
                </button>
              </article>
              <article className="border-t p-6 md:border-t-0 landing-rule">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Code2 className="h-5 w-5" />
                </div>
                <div className="landing-eyebrow mt-5 text-[10px] font-semibold uppercase text-muted-foreground">
                  REST API
                </div>
                <h3 className="mt-2 text-xl">Connect your app</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Send a single-address request to the existing verification
                  endpoint.
                </p>
                <Link
                  href="/docs"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Read API docs <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="landing-eyebrow text-[11px] font-semibold uppercase text-primary">
              Published entry prices
            </div>
            <h2 className="mt-3 text-3xl tracking-[-0.045em] md:text-5xl">
              Compare the posted cost per check.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">
              These are published self-serve pay-as-you-go entry prices, not
              like-for-like plan equivalence. Email2Verify’s posted entry price
              is lower per check; this is a price comparison, not a claim about
              verification quality.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl border border-foreground/10 bg-card shadow-sm">
            <div
              className="overflow-x-auto"
              role="region"
              aria-label="Published price comparison table"
              tabIndex={0}
            >
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Published self-serve pay-as-you-go prices and credit expiry
                  information for four email verification services.
                </caption>
                <thead>
                  <tr className="border-b landing-rule bg-secondary/65">
                    <th
                      scope="col"
                      className="px-5 py-4 font-medium text-muted-foreground"
                    >
                      Provider
                    </th>
                    {comparison.map((item) => (
                      <th
                        scope="col"
                        key={item.name}
                        className={`px-5 py-4 align-top ${item.featured ? "bg-primary/[0.06]" : ""}`}
                      >
                        <a
                          href={item.href}
                          target={
                            item.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            item.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary"
                        >
                          {item.name}
                          {item.href.startsWith("http") && (
                            <span className="sr-only">
                              {" "}
                              (official pricing source, opens in a new tab)
                            </span>
                          )}
                        </a>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Published entry offer", "offer"],
                    ["Included checks / minimum", "allowance"],
                    ["Approx. price per 1,000", "unitPrice"],
                    ["Credit expiry", "expiry"],
                  ].map(([rowTitle, key]) => (
                    <tr
                      key={key}
                      className="border-b landing-rule last:border-0"
                    >
                      <th
                        scope="row"
                        className="w-48 px-5 py-5 font-medium text-muted-foreground"
                      >
                        {rowTitle}
                      </th>
                      {comparison.map((item) => (
                        <td
                          key={item.name}
                          className={`px-5 py-5 leading-6 ${item.featured ? "bg-primary/[0.06] font-semibold text-foreground" : "text-muted-foreground"}`}
                        >
                          {item[key as keyof typeof item]}
                          {key === "unitPrice" && (
                            <span className="text-xs font-normal text-muted-foreground">
                              {" "}
                              / 1,000
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t landing-rule px-5 py-4 text-xs leading-5 text-muted-foreground">
              Prices and features can change; check the linked official pricing
              sources. ZeroBounce credit expiry depends on plan and account
              terms. Email2Verify is a focused pre-send checker; the other
              providers also offer larger integration and deliverability suites.
            </div>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-foreground/10 bg-card">
            <div className="flex flex-col justify-between gap-3 border-b landing-rule p-6 sm:flex-row sm:items-end sm:px-8">
              <div>
                <div className="landing-eyebrow text-[10px] font-semibold uppercase text-primary">
                  Email2Verify plans
                </div>
                <h3 className="mt-2 text-2xl tracking-tight">
                  Pick a volume that fits.
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Free plan benefits are for signed-in accounts; guest checks
                  have a separate daily limit.
                </p>
              </div>
              <Link
                href="/pricing"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                All plan details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div
              className="overflow-x-auto"
              role="region"
              aria-label="Email2Verify plan limits"
              tabIndex={0}
            >
              <table className="w-full min-w-[620px] text-left text-sm">
                <caption className="sr-only">
                  Email2Verify account pricing, included credits, and maximum
                  emails per CSV.
                </caption>
                <thead className="bg-secondary/55 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Plan
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Price
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Credits
                    </th>
                    <th scope="col" className="px-6 py-3 font-semibold">
                      Emails per CSV
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Free", "$0", "100", "10"],
                    [
                      "Starter / PAYG",
                      "$29 one-time",
                      "20,000 · never expire",
                      "100",
                    ],
                    ["Pro", "$49 / month", "100,000", "1,000"],
                    ["Ultra", "$99 / month", "1,000,000", "10,000"],
                  ].map(([plan, price, credits, csvLimit]) => (
                    <tr key={plan} className="border-t landing-rule">
                      <th scope="row" className="px-6 py-4 font-semibold">
                        {plan}
                      </th>
                      <td className="px-6 py-4 text-muted-foreground">
                        {price}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {credits}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {csvLimit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
          <div className="grid gap-8 rounded-[1.75rem] bg-[hsl(var(--foreground))] p-7 text-[hsl(var(--background))] sm:p-10 md:grid-cols-[.75fr_1.25fr] md:items-center md:p-12">
            <div>
              <div className="landing-eyebrow text-[10px] font-semibold uppercase text-[hsl(var(--accent))]">
                For builders
              </div>
              <h2 className="mt-3 text-3xl leading-tight tracking-[-0.04em] md:text-4xl">
                Add a single check to your workflow.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[hsl(var(--background)/.72)]">
                Use the existing REST endpoint to submit an address. Your
                account API key is required.
              </p>
              <Link
                href="/docs"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--accent))] hover:underline"
              >
                Open API documentation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#18212b] p-5 pr-20 text-[11px] leading-6 text-[#d9e7df] sm:text-xs">
              <pre className="overflow-x-auto whitespace-pre-wrap break-words font-mono">
                {curlCommand}
              </pre>
              <Button
                size="sm"
                variant="secondary"
                className="absolute right-3 top-3 h-8 px-3 text-xs"
                onClick={() => {
                  void navigator.clipboard.writeText(curlCommand).then(() => {
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1500);
                  });
                }}
              >
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
