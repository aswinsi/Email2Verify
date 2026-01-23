import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
          <h1 className="text-4xl font-display font-bold mb-8">About Us</h1>

          <section className="mb-10">
            <p className="text-lg text-muted-foreground">
              We build simple, reliable tools for email verification and
              deliverability - with a focus on real-world sendability.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p>
              Email verification is often overcomplicated and oversold. Our goal
              is to provide a transparent, conservative email verification
              service that helps teams reduce bounces, protect sender
              reputation, and make better sending decisions.
            </p>
            <p>
              We prioritize clarity over guesswork — clearly flagging risky,
              unknown, and catch-all addresses instead of forcing false
              confidence.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">
              Built for Modern Email Infrastructure
            </h2>
            <p>
              Many legacy email verification tools were designed for a time when
              mail servers behaved differently. Today, catch-all domains, silent
              accepts, and anti-enumeration techniques are common.
            </p>
            <p>
              Our online email verifier is built to handle modern SMTP behavior,
              using non-intrusive checks, conservative classification, and clear
              results you can actually act on.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">About This Domain</h2>
            <p>
              This domain previously hosted a desktop-based email verification
              tool called Dr Email Verifier operated by a former owner. The
              current service is a completely independent, cloud-based rebuild
              designed for modern workflows and API-driven use cases.
            </p>
            <p>
              There is no affiliation with the previous product or its owners.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Why Teams Use Us</h2>
            <ul>
              <li>Conservative email verification focused on deliverability</li>
              <li>Clear handling of catch-all and unknown domains</li>
              <li>No email sending, no inbox testing, no data resale</li>
              <li>Built for SaaS teams, marketers, and developers</li>
              <li>Simple API and privacy-first approach</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-6">FAQs</h2>

            <h3 className="text-xl font-semibold">
              Is this the same as Dr Email Verifier?
            </h3>
            <p>
              No. A previous owner operated a desktop email verification
              software on this domain. The current product is independently
              built, fully online, and designed for modern email systems.
            </p>

            <h3 className="text-xl font-semibold">Do you send test emails?</h3>
            <p>
              No. We do not send emails or attempt inbox delivery. All checks
              are performed using safe SMTP handshakes without transmitting
              message content.
            </p>

            <h3 className="text-xl font-semibold">
              Do you store uploaded email lists?
            </h3>
            <p>
              No. Email addresses submitted for verification are processed
              temporarily and are not stored or shared with third parties.
            </p>

            <h3 className="text-xl font-semibold">
              How accurate is email verification?
            </h3>
            <p>
              No email verification tool can guarantee perfect accuracy. We
              intentionally take a conservative approach and clearly label risky
              or unknown results so users can make informed decisions.
            </p>

            <h3 className="text-xl font-semibold">Who is this tool for?</h3>
            <p>
              Our email verifier is used by marketers, SaaS teams, sales teams,
              and developers who care about sender reputation and long-term
              deliverability.
            </p>
          </section>

          <section>
            <p className="text-muted-foreground">
              If you have questions about how our email verification works or
              want to understand our approach in more detail, feel free to
              contact us.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
