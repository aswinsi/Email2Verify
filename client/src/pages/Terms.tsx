import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Terms() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
          <h1 className="text-4xl font-display font-bold mb-4">
            Terms of Service
          </h1>
          <p className="text-muted-foreground mb-6">
            Last updated: January 21, 2026
          </p>

          {/* TL;DR */}
          <div className="mb-10 p-5 rounded-xl bg-muted border border-border">
            <h2 className="text-lg font-semibold mb-3">
              TL;DR (Plain English Summary)
            </h2>
            <ul className="text-sm space-y-2">
              <li>• Use Email2Verify legally and ethically.</li>
              <li>• Don’t upload or verify stolen or purchased email lists.</li>
              <li>
                • Results are best-effort — no email delivery is guaranteed.
              </li>
              <li>
                • Credits/subscriptions are prepaid and generally
                non-refundable.
              </li>
              <li>• Abuse or spam usage may lead to suspension.</li>
              <li>• We don’t sell your data.</li>
            </ul>
          </div>

          {/* 1 */}
          <section className="mb-10">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using Email2Verify ("Service"), you agree to these
              Terms of Service. If you do not agree, please do not use the
              Service.
            </p>
          </section>

          {/* 2 */}
          <section className="mb-10">
            <h2>2. Description of the Service</h2>
            <p>
              Email2Verify provides tools that help assess whether an email
              address is likely deliverable by performing checks such as:
            </p>

            <ul>
              <li>Syntax validation</li>
              <li>Domain & DNS checks</li>
              <li>MX record detection</li>
              <li>SMTP server availability</li>
              <li>Mailbox existence probing (when supported)</li>
              <li>Disposable email detection</li>
              <li>Catch-all domain detection</li>
            </ul>

            <p>
              These checks provide probability-based insights only. We do not
              guarantee actual delivery or inbox placement.
            </p>
          </section>

          {/* 3 */}
          <section className="mb-10">
            <h2>3. Accuracy Disclaimer</h2>
            <p>
              Email verification is not an exact science. Some mail servers
              block verification attempts or intentionally provide misleading
              responses.
            </p>

            <p>Because of this:</p>

            <ul>
              <li>Results may be uncertain or marked “unconfirmed”</li>
              <li>
                Catch-all domains may accept all emails but still bounce later
              </li>
              <li>Deliverable results do not guarantee inbox delivery</li>
              <li>
                We are not responsible for bounce rates or campaign outcomes
              </li>
            </ul>
          </section>

          {/* 4 */}
          <section className="mb-10">
            <h2>4. Acceptable Use</h2>
            <p>You agree NOT to use the Service to:</p>

            <ul>
              <li>Verify purchased, scraped, or stolen email lists</li>
              <li>Send spam or unsolicited bulk emails</li>
              <li>Harass, scam, or impersonate others</li>
              <li>Bypass limits or abuse the API</li>
              <li>Perform illegal or fraudulent activities</li>
            </ul>

            <p>
              We may suspend or terminate accounts that violate these rules
              without notice.
            </p>
          </section>

          {/* 5 */}
          <section className="mb-10">
            <h2>5. Accounts, API & Limits</h2>
            <ul>
              <li>Free users may have daily verification limits</li>
              <li>Rate limiting may apply to prevent abuse</li>
              <li>API keys must be kept confidential</li>
              <li>You are responsible for activity under your account</li>
            </ul>
          </section>

          {/* 6 */}
          <section className="mb-10">
            <h2>6. Payments, Credits & Subscriptions</h2>
            <ul>
              <li>Credits and subscriptions are prepaid</li>
              <li>Payments are generally non-refundable</li>
              <li>Plans may renew automatically unless cancelled</li>
              <li>Unused credits may expire depending on your plan</li>
              <li>Pricing may change with notice</li>
            </ul>
          </section>

          {/* 7 */}
          <section className="mb-10">
            <h2>7. Data & Privacy</h2>
            <p>We only process the data necessary to perform verification.</p>

            <ul>
              <li>Email addresses are used solely for verification</li>
              <li>We do not sell your data</li>
              <li>Logs may be stored temporarily for security and debugging</li>
              <li>
                You are responsible for ensuring you have permission to process
                emails you upload
              </li>
            </ul>
          </section>

          {/* 8 */}
          <section className="mb-10">
            <h2>8. Service Availability</h2>
            <p>
              We strive for high uptime but cannot guarantee uninterrupted
              service. Maintenance, third-party mail servers, or network issues
              may impact availability.
            </p>
          </section>

          {/* 9 */}
          <section className="mb-10">
            <h2>9. Intellectual Property</h2>
            <p>
              All software, branding, and content related to Email2Verify remain
              our intellectual property. You may not copy, resell, or reverse
              engineer the Service.
            </p>
          </section>

          {/* 10 */}
          <section className="mb-10">
            <h2>10. Limitation of Liability</h2>
            <p>
              Email2Verify is provided “as is”. We are not liable for any
              damages, lost profits, email campaign results, or business losses
              resulting from use of the Service.
            </p>
          </section>

          {/* 11 */}
          <section className="mb-10">
            <h2>11. Termination</h2>
            <p>
              We may suspend or terminate access for violations of these Terms,
              abuse, or harmful activity. You may stop using the Service at any
              time.
            </p>
          </section>

          {/* 12 */}
          <section className="mb-10">
            <h2>12. Changes to Terms</h2>
            <p>
              We may update these Terms occasionally. Continued use of the
              Service after updates means you accept the revised Terms.
            </p>
          </section>

          {/* 13 */}
          <section className="mb-10">
            <h2>13. Contact</h2>
            <p>Questions? Contact us at support@email2verify.com</p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
