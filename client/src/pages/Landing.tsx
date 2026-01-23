import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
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
                  Send Emails That <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-lime-500">
                    Actually Reach Inboxes
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  Instantly verify email addresses before you send. Block
                  invalid and risky emails, reduce bounces, and protect your
                  sender reputation — without guesswork.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <EmailChecker />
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
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-secondary/30 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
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

                <Button variant="outline" className="w-full" asChild>
                  <Link href="/pricing">View all plans</Link>
                </Button>
              </div>

              {/* Paid Plan */}
              <div className="relative flex-1 bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl transform md:-translate-y-4">
                <div className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                  Introductory Pricing
                </div>

                <h3 className="text-xl font-semibold mb-2">Growth & Teams</h3>
                <div className="text-4xl font-bold mb-2">From $29/month</div>
                <p className="text-primary-foreground/80 mb-6">
                  Built for serious sending and long-term deliverability
                </p>

                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />
                    High-volume bulk verification
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-white" />
                    Fast, production-ready API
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
                  <Link href="/pricing">Start Verifying</Link>
                </Button>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-8 max-w-xl mx-auto">
              No AI guesses. No hidden reselling of your data. Your lists stay
              private.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
