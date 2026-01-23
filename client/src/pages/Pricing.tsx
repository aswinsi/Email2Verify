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
    name: "STARTER",
    price: "$29",
    desc: "For small businesses",
    credits: "Unlimited",
    features: [
      "Unlimited Emails",
      "Unlimited Bulk Uploads",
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
    credits: "Unlimited",
    features: [
      "Unlimited Emails",
      "Unlimited Bulk Uploads",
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
    credits: "Unlimited",
    features: [
      "Unlimited Emails",
      "Unlimited Bulk Uploads",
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
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-display font-bold mb-4">
              Plans for every stage
            </h1>
            <p className="text-xl text-muted-foreground">
              Simple, transparent pricing. No hidden fees. Cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex flex-col hover:shadow-xl transition-all duration-300",
                  plan.popular
                    ? "border-lime-400 shadow-lg scale-105 z-10"
                    : "border-border",
                )}
              >
                {plan.popular && (
                  <div className="absolute top-0 inset-x-0 -mt-3 text-center">
                    <span className="bg-lime-700 text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.desc}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    onClick={() => handleAction(plan.id)}
                    disabled={isPending || (plan.id === "free" && user?.tier !== "free")}
                    className={cn(
                       "w-full font-semibold transition-all",
                       "active:translate-x-[1px] active:translate-y-[2px]",
                       isPending && "opacity-70 pointer-events-none",
                       user?.tier === plan.id
                         ? "bg-muted text-muted-foreground border border-border"
                         : plan.buttonClass
                    )}
                  >
                    {isPending && user?.tier !== plan.id ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : null}
                    {user?.tier === plan.id 
                      ? "Current Plan" 
                      : plan.id === "free" 
                        ? "Included" 
                        : plan.button}
                  </Button>
                </CardFooter>

              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
