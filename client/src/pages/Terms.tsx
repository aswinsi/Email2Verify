import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
          <h1 className="text-4xl font-display font-bold mb-8">Terms of Service</h1>
          <p className="text-muted-foreground mb-6">Last updated: January 21, 2026</p>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using Email2Verify, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
            <p>Email2Verify provides email verification and validation services. We reserve the right to modify or discontinue any aspect of the service at any time.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. User Obligations</h2>
            <p>You agree to provide accurate information and not to use the service for any illegal or unauthorized purposes, including the verification of stolen email lists.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Payment and Credits</h2>
            <p>Credits purchased are non-refundable. Subscription tiers are billed monthly and can be cancelled at any time through your dashboard.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
