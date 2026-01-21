import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
          <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
          <p className="text-muted-foreground mb-6">Last updated: January 21, 2026</p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">1. Data Collection</h2>
            <p>We collect minimal data required to provide our services, including your email address for account management and the email addresses you submit for verification.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">2. Use of Data</h2>
            <p>Email addresses submitted for verification are used solely for the verification process and are not stored permanently or shared with third parties.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">3. Data Security</h2>
            <p>We implement industry-standard security measures to protect your information and the data you process through our platform.</p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">4. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information at any time through your account settings or by contacting us.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
