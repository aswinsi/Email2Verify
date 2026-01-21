import {
  Check,
  ArrowRight,
  LucideMailSearch,
  UploadCloud,
  ShieldCheck,
  Zap,
  Upload,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";

export default function Landing() {
  const { user, login } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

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
                Stop Bouncing. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-lime-500">
                  Start Delivering.
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Verify email addresses in real-time. Remove invalid emails,
                decrease bounce rates, and improve your sender reputation.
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
              Why choose Email2Verify?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide enterprise-grade verification accuracy with simple,
              transparent pricing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Real-time API",
                desc: "Integrate directly into your signup forms to block invalid users instantly.",
              },
              {
                icon: UploadCloud,
                title: "Bulk Processing",
                desc: "Upload CSV lists of any size. We'll clean them up and give you a downloadable report.",
              },
              {
                icon: ShieldCheck,
                title: "99% Accuracy",
                desc: "Our multi-step verification process ensures the highest deliverability rates in the industry.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 hover:shadow-lg transition-all"
              >
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
