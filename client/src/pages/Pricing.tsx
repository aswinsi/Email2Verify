import { Navbar } from "@/components/layout/Navbar";
import { useUpgradeTier, useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    desc: "Perfect for testing",
    credits: 100,
    features: ["100 verifications/mo", "Single email verification", "Standard API Access"],
    button: "Current Plan",
    popular: false
  },
  {
    id: "starter",
    name: "Starter",
    price: "$29",
    desc: "For small businesses",
    credits: 5000,
    features: ["5,000 verifications/mo", "Bulk CSV Upload", "High-speed API", "Email Support"],
    button: "Upgrade",
    popular: false
  },
  {
    id: "pro",
    name: "Pro",
    price: "$99",
    desc: "For scaling teams",
    credits: 25000,
    features: ["25,000 verifications/mo", "Priority Processing", "Advanced Reporting", "Priority Support"],
    button: "Upgrade",
    popular: true
  },
  {
    id: "ultimate",
    name: "Ultimate",
    price: "$299",
    desc: "For high volume",
    credits: 100000,
    features: ["100,000 verifications/mo", "Dedicated Infrastructure", "SLA Guarantee", "24/7 Phone Support"],
    button: "Upgrade",
    popular: false
  }
];

export default function Pricing() {
  const { user, login } = useAuth();
  const { mutate: upgrade, isPending } = useUpgradeTier();

  const handleAction = (planId: string) => {
    if (!user) {
      login();
      return;
    }
    if (planId === 'free') return;
    upgrade(planId as any);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-display font-bold mb-4">Plans for every stage</h1>
          <p className="text-xl text-muted-foreground">
            Simple, transparent pricing. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <Card key={plan.id} className={cn(
              "relative flex flex-col hover:shadow-xl transition-all duration-300",
              plan.popular ? "border-primary shadow-lg scale-105 z-10" : "border-border"
            )}>
              {plan.popular && (
                <div className="absolute top-0 inset-x-0 -mt-3 text-center">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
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
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => handleAction(plan.id)}
                  disabled={isPending || plan.id === 'free'}
                >
                  {isPending && plan.popular ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
                  {user?.tier === plan.id ? "Current Plan" : plan.button}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
