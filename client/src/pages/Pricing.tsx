import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useUpgradeTier, useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    desc: "Perfect for testing",
    credits: 100,
    features: [
      "Verify 100 Emails",
      "Bulk Uploads",
      "10 emails per CSV",
      "API Access",
      "Email Support",
    ],
    button: "Current Plan",
    popular: false,
    buttonClass:
      "bg-muted text-muted-foreground border border-border cursor-not-allowed",
  },
  {
    id: "starter",
    name: "PAY-AS-YOU-GO",
    price: "$29",
    desc: "For small businesses",
    credits: 20000,
    interval: "one-time",
    features: [
      "20000 Emails (690 per $1)",
      "Credits Never Expire",
      "100 emails per CSV",
      "High Speed API",
      "Priority Support",
    ],
    button: "UPGRADE",
    popular: false,
    buttonClass:
      "bg-blue-600 text-white hover:bg-blue-700 shadow-[2px_3px_0_0_rgba(37,99,235,0.35)]",
  },
  {
    id: "pro",
    name: "PRO",
    price: "$49",
    desc: "For scaling teams",
    credits: 100000,
    interval: "/month",

    features: [
      "100000 Emails (2040 per $1)",

      "1000 emails per CSV",
      "High Speed API",
      "Priority Support",
    ],
    button: "UPGRADE",
    popular: true,
    buttonClass:
      "bg-lime-700 text-primary-foreground hover:bg-lime-700/90 shadow-[2px_3px_0_0_rgba(0,0,0,0.35)]",
  },
  {
    id: "ultra",
    name: "ULTRA",
    price: "$99",
    desc: "For high volume",
    credits: 1000000,
    interval: "/month",
    features: [
      "1000000 Emails (10101 per $1)",

      "10000 emails per CSV",
      "High Speed API",
      "Dedicated Support",
    ],
    button: "UPGRADE",
    popular: false,
    buttonClass:
      "bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white hover:opacity-90 shadow-[2px_3px_0_0_rgba(217,70,239,0.4)]",
  },
];

export default function Pricing() {
  const { user, login } = useAuth();
  const { mutate: upgrade, isPending } = useUpgradeTier();

  const handleAction = (planId: string) => {
    if (!user) {
      login();
      return;
    }
    if (planId === "free") return;
    upgrade(planId as any);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="text-center py-20 px-4">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Simple pricing that scales with you
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start free. Upgrade when you grow. No contracts. Cancel anytime.
          </p>
        </section>

        {/* Pricing cards */}
        <section className="container mx-auto px-4 pb-20">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex flex-col rounded-2xl border bg-card/60 backdrop-blur p-6 transition-all duration-300",
                  "hover:shadow-2xl hover:-translate-y-1",
                  plan.popular && "ring-2 ring-lime-400 scale-105 shadow-xl",
                )}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                {/* Plan header */}
                <div className="mb-6 text-center">
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {plan.desc}
                  </p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="flex justify-center items-end gap-1">
                    <span className="text-5xl text-zinc-800 font-bold tracking-tight">
                      {plan.price}
                    </span>
                    {plan.interval && (
                      <span className="text-muted-foreground">
                        {plan.interval}
                      </span>
                    )}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 flex-1 text-sm">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-500 mt-1 shrink-0" />
                      <span className="text-gray-700">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  onClick={() => handleAction(plan.id)}
                  disabled={isPending}
                  className={cn(
                    "mt-8 w-full font-semibold rounded-xl h-11",
                    user?.tier === plan.id
                      ? "bg-muted text-muted-foreground border"
                      : plan.popular
                        ? "bg-lime-500 text-black hover:bg-lime-400"
                        : plan.buttonClass,
                  )}
                >
                  {user?.tier === plan.id ? "Current Plan" : plan.button}
                </Button>
              </Card>
            ))}
          </div>

          {/* Enterprise CTA */}
          <div className="text-center mt-16 text-sm text-muted-foreground">
            Need more than 1000k checks/month?{" "}
            <a
              href="mailto:support@email2verify.com"
              className="text-blue-700 hover:underline"
            >
              Contact sales
            </a>
          </div>
        </section>

        {/* Trust / FAQ */}
        <section className="py-16 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            ✔ Cancel anytime &nbsp; • &nbsp; ✔ Instant upgrades &nbsp; •
            &nbsp; ✔ Secure payments
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
