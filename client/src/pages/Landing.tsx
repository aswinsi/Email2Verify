import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";

import { EmailChecker } from "@/components/verification/EmailChecker";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, UploadCloud, ShieldCheck, Zap, Upload } from "lucide-react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";

export default function Landing() {
  const { user, login } = useAuth();
  const [, setLocation] = useLocation();

  const [copied, setCopied] = useState(false);

  const curlCommand = `curl -X POST https://email2verify.com/api/verify/single \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@gmail.com"
  }'`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          {/* Background Gradients */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
          <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6 leading-tight">
                  Verify thousands of Email IDs <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-lime-500">
                    in a fraction of a second.
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  Identify invalid, non-deliverable, catch-all, fake and
                  disposable emails before you hit{" "}
                  <span className="relative inline-block font-medium text-lime-500">
                    <span className="relative z-10">SEND</span>
                    <span className="absolute inset-0 bg-blue-500/10 blur-sm rounded-md animate-pulse">
                      send
                    </span>
                  </span>
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div id="verify">
                <EmailChecker />
              </div>
              <div className="mt-8 flex justify-center px-4 ">
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => (!user ? login() : setLocation("/bulk"))}
                  className="
                  w-full max-w-md
                  flex items-center justify-center gap-3
                  whitespace-normal text-center
                  px-5 py-6

                  bg-lime-100/60
                  border border-lime-300

                  shadow-[3px_4px_0_0_rgba(34,197,94,0.45)]
                  active:translate-x-[1px]
                  active:translate-y-[2px]
                  active:shadow-[1px_2px_0_0_rgba(34,197,94,0.45)]

                  hover:bg-lime-100
                  hover:border-lime-400
                  hover:-translate-y-[1px]
                  hover:shadow-[4px_6px_0_0_rgba(34,197,94,0.45)]

                  transition-all duration-150 ease-out
                  "
                >
                  <Upload className="h-5 w-5 shrink-0 group-hover:scale-110" />
                  <span className="leading-snug font-medium">
                    {user
                      ? "Go to Bulk Verification"
                      : "Upload CSV for Free Bulk Verification"}
                  </span>
                </Button>
              </div>

              {/* API Access Section */}
              <div className="mt-14 border-t border-border pt-3">
                <h3 className="text-xl text-center font-semibold mb-2">
                  Verify via API
                </h3>

                <p className="text-sm text-center text-muted-foreground mb-4">
                  Test directly from your terminal or integrate into your app.
                </p>

                <div className="relative bg-zinc-950 rounded-xl max-w-2xl mx-auto p-4 text-sm font-mono overflow-x-auto">
                  <pre className="whitespace-pre-wrap break-words text-green-400">
                    {curlCommand}
                  </pre>

                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute top-3 right-3 h-7 px-3 text-xs"
                    onClick={() => {
                      navigator.clipboard.writeText(curlCommand);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    }}
                  >
                    {copied ? "Copied ✓" : "Copy"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-4 bg-secondary/30 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-4">
              <h2 className="text-3xl font-display font-bold mb-4">
                Built for emails that actually land in inboxes
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Email2Verify helps you protect sender reputation, reduce bounce
                rates, and confidently decide which emails are safe to send -
                before you hit “Send”.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Instant, Real-Time Verification",
                  desc: "Validate emails at signup or checkout in milliseconds. Stop fake, mistyped, and unreachable addresses before they ever enter your system.",
                },
                {
                  icon: UploadCloud,
                  title: "Clean Large Lists - Safely",
                  desc: "Upload CSVs of any size and get a clear, actionable breakdown: safe to send, risky, or invalid. No guesswork. No over-cleaning.",
                },
                {
                  icon: ShieldCheck,
                  title: "Conservative by Design",
                  desc: "We prioritize sendability over vanity accuracy. Risky emails are clearly flagged so you can avoid first-touch damage to your domain reputation.",
                },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6 }}
                  className="
                    bg-card p-8 rounded-2xl
                    border border-border/60
                    shadow-[0_8px_30px_rgba(0,0,0,0.04)]
                    hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)]
                    transition-all
                  "
                >
                  <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                    <feature.icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Teaser */}
        <section className="py-24">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-display font-bold mb-4">
              Pricing that scales with your sending
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-12 text-lg">
              Start free, verify responsibly, and only pay when you’re ready to
              send at scale. No hidden limits. No risky over-promises.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-8 max-w-4xl mx-auto">
              {/* Free Plan */}
              <div className="flex-1 bg-card p-8 rounded-2xl border border-border shadow-sm">
                <h3 className="text-xl font-semibold mb-2">Free Starter</h3>
                <div className="text-4xl font-bold mb-2">$0</div>
                <p className="text-muted-foreground mb-6">
                  Try before you send - no credit card required
                </p>

                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    100 email verifications
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    Single & CSV uploads
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-500" />
                    Real-time API access
                  </li>
                </ul>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    const el = document.getElementById("verify");
                    if (el) {
                      const y =
                        el.getBoundingClientRect().top + window.scrollY - 80; // navbar height
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                >
                  Start Verifying
                </Button>
              </div>

              {/* Paid Plan */}
              <div className="relative flex-1 bg-lime-600 text-primary-foreground p-8 rounded-2xl shadow-xl transform md:-translate-y-4">
                <div className="absolute top-0 right-0 bg-blue-600 text-accent-foreground text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                  Introductory Pricing
                </div>

                <h3 className="text-xl font-semibold mb-2">Growth & Teams</h3>
                <div className="text-4xl font-bold mb-2">From $29</div>
                <p className="text-primary-foreground/80 mb-6">
                  Built for serious sending and long-term deliverability
                </p>

                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />
                    High-volume verification
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />
                    Fast, production-ready API
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />
                    Pay-as-you-go, never expires
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />
                    Monthly plans available for cheaper checks
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />9 different checks
                    on each email
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />
                    Priority support
                  </li>
                </ul>

                <Button variant="secondary" className="w-full" asChild>
                  <Link href="/pricing">View all plans</Link>
                </Button>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-8 max-w-xl mx-auto">
              No AI guesses. No hidden reselling of your data. Your lists stay
              private.
            </p>

            <div className="container mx-auto text-left px-6 py-16">
              <h1 className="text-4xl font-bold mb-8">
                How Email2Verify Works
              </h1>

              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">
                  What Email Verification Means
                </h2>
                <p>
                  Email verification is the process of validating an email
                  address before you send to it. The goal is to reduce bounce
                  rates, protect sender reputation, and improve campaign
                  performance. Emails2Verify focuses on practical deliverability
                  and real-world accuracy.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">
                  Step 1: Syntax Check
                </h2>
                <p>
                  First, we validate the email format. This includes:
                  <ul className="list-disc ml-6">
                    <li>Valid characters</li>
                    <li>Correct domain structure</li>
                    <li>Proper placement of “@” and domain extensions</li>
                  </ul>
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">
                  Step 2: Domain & MX Check
                </h2>
                <p>
                  We then verify the domain exists and has valid mail servers
                  (MX records). If the domain has no MX records, the email is
                  flagged as invalid.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">
                  Step 3: SMTP Verification
                </h2>
                <p>
                  SMTP verification checks if the email server accepts the email
                  address. We use safe handshake checks:
                  <ul className="list-disc ml-6">
                    <li>No emails are sent</li>
                    <li>No message content is transmitted</li>
                    <li>Only the server response is analyzed</li>
                  </ul>
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">
                  Step 4: Catch-All Detection
                </h2>
                <p>
                  Some domains accept every email address (catch-all). If the
                  server accepts all email handles or addresses, the domain is
                  likely catch-all and is noted in the results for you.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">
                  Step 5: Disposable Email Detection
                </h2>
                <p>
                  We check against a database of 112,000+ disposable emails.
                  This is by far the most comprehensive disposable email
                  database available on the internet. We also check for common
                  disposable email patterns. Our model is updated daily to catch
                  new disposable email domains.
                </p>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-semibold mb-4">
                  Step 6: Risk Classification
                </h2>
                <p>
                  We classify results into:
                  <ul className="list-disc ml-6">
                    <li>
                      <strong>Deliverable:</strong> High probability of
                      deliverability (includes catch-all domains, because
                      technically they accept the email)
                    </li>
                    <li>
                      <strong>Undeliverable:</strong> Disposable email, domain,
                      MX or mailbox doesn't exist
                    </li>
                    <li>
                      <strong>Unknown:</strong> Server didn’t provide a clear
                      answer which might mean that the server is blocking
                      verification. Though this is very rare.
                    </li>
                  </ul>
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">
                  Why Verification Matters
                </h2>
                <p>
                  Using an email verifier prevents bounces, improves
                  deliverability, and protects your sender reputation. It also
                  helps you maintain clean lists and improves conversion rates
                  for marketing and sales outreach.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-6">
                  Frequently Asked Questions
                </h2>

                <h3 className="text-xl font-semibold">
                  What is email verification?
                </h3>
                <p>
                  Email verification validates email addresses to ensure they
                  are deliverable and safe to send to.
                </p>

                <h3 className="text-xl font-semibold">
                  Do you send test emails?
                </h3>
                <p>
                  No. We perform SMTP checks without sending any message
                  content.
                </p>

                <h3 className="text-xl font-semibold">
                  Why are some results “unknown”?
                </h3>
                <p>
                  Some email servers block verification or respond ambiguously.
                  Unknown results are clearly flagged so you can decide how to
                  handle them.
                </p>

                <h3 className="text-xl font-semibold">
                  What does “catch-all” mean?
                </h3>
                <p>
                  Catch-all domains accept all email handles. This could mean
                  that either there is a common mailbox for all the emails
                  (mostly used by solo founders and some new start-ups) or the
                  company wants to accept all the emails (which may end up in
                  junk and unread). Some marketers avoid sending to them to keep
                  conversion metrics clean, while others still use them for lead
                  generation because the email does reach a common mailbox.
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
