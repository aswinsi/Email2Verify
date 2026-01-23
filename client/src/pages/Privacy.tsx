import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
          <h1 className="text-4xl font-display font-bold mb-8">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground mb-6">
            Last updated: January 23, 2026
          </p>

          <div className="mb-10 rounded-xl border border-border bg-muted/40 p-6">
            <h2 className="text-lg font-semibold mb-3">
              TL;DR - Your Privacy, Plain English
            </h2>
            <ul className="space-y-2 text-sm">
              <li>• We collect only what’s needed to run the service.</li>
              <li>
                • Emails submitted for verification are processed temporarily.
              </li>
              <li>
                • We do not store, sell, scrape, or reuse your email data.
              </li>
              <li>• We do not train our models using submitted emails.</li>
              <li>• No tracking across websites. No hidden profiling.</li>
              <li>• You can delete your account and data anytime.</li>
              <li>• Legal disclosure happens only if lawfully required.</li>
            </ul>
          </div>

          <p>
            We believe privacy should be simple, honest, and boring — not buried
            in legal tricks. This policy explains exactly what data we collect,
            why we collect it, what we <strong>do not</strong> do with it, and
            how you stay in control.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              1. What Data We Collect
            </h2>
            <p>
              We collect only the minimum data required to operate the service:
            </p>
            <ul>
              <li>
                <strong>Account email address</strong> — used for login,
                communication, and account recovery.
              </li>
              <li>
                <strong>Emails you submit for verification</strong> — processed
                temporarily to perform verification checks.
              </li>
              <li>
                <strong>Basic usage metadata</strong> — such as timestamps,
                request counts, and error logs (not content).
              </li>
            </ul>
            <p>
              We do <strong>not</strong> collect names, phone numbers, contact
              lists, passwords, message content, or unrelated personal data.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              2. What We Do NOT Do
            </h2>
            <ul>
              <li>We do not sell your data.</li>
              <li>We do not rent your data.</li>
              <li>We do not scrape inboxes or monitor emails.</li>
              <li>We do not send emails on your behalf.</li>
              <li>We do not train AI models on submitted email data.</li>
              <li>We do not build profiles or track you across websites.</li>
            </ul>
            <p>
              If it’s not required to provide the service, we don’t want it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Legal Basis for Processing (GDPR)
            </h2>
            <p>
              If you are located in the European Economic Area (EEA), we process
              personal data only when we have a lawful basis under the GDPR,
              including:
            </p>
            <ul>
              <li>• Your explicit consent</li>
              <li>• Performance of a contract (providing the service)</li>
              <li>• Compliance with legal obligations</li>
              <li>• Legitimate interests (security, abuse prevention)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Your Privacy Rights</h2>
            <p>
              Depending on your jurisdiction (GDPR, India DPDP Act, or similar
              laws), you may have the right to:
            </p>
            <ul>
              <li>• Access the personal data we hold about you</li>
              <li>• Correct inaccurate or incomplete data</li>
              <li>• Request deletion of your data</li>
              <li>• Object to or restrict processing</li>
              <li>• Withdraw consent at any time</li>
              <li>• Request data portability (where applicable)</li>
            </ul>
            <p>
              Requests can be made via your account or by contacting us
              directly.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>
            <p>
              We retain personal data only for as long as necessary to provide
              the service or comply with legal obligations.
            </p>
            <ul>
              <li>• Account data: retained until account deletion</li>
              <li>• Verification data: processed temporarily and discarded</li>
              <li>
                • Security logs: retained for a limited period for abuse
                prevention
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              International Data Transfers
            </h2>
            <p>
              Our infrastructure may process data in multiple jurisdictions.
              When data is transferred internationally, we ensure appropriate
              safeguards such as standard contractual clauses or equivalent
              protections.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Automated Processing
            </h2>
            <p>
              Our system may use automated processes to generate verification
              results. These processes do not produce legal or similarly
              significant effects on individuals and are designed to provide
              informational outputs only.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              Data Protection Contact
            </h2>
            <p>
              For privacy-related questions, data requests, or concerns, you may
              contact:
            </p>
            <p>
              <strong>Data Protection Officer (or Privacy Contact)</strong>
              <br />
              Email: privacy@yourdomain.com
            </p>
            <p className="text-sm text-muted-foreground">
              If you believe your data protection rights have been violated, you
              also have the right to lodge a complaint with your local data
              protection authority.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              3. How Verification Data Is Handled
            </h2>
            <p>
              Email addresses submitted for verification are processed in
              real-time to generate verification results.
            </p>
            <ul>
              <li>They are not permanently stored by default.</li>
              <li>
                Temporary logs (if any) are automatically deleted within a short
                retention window.
              </li>
              <li>
                We do not reuse submitted emails for marketing, outreach, or
                datasets.
              </li>
            </ul>
            <p>
              Verification data exists only long enough to complete the request.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              4. Logs, Monitoring & Abuse Prevention
            </h2>
            <p>
              To protect the platform from abuse, fraud, and system failures, we
              maintain limited operational logs such as:
            </p>
            <ul>
              <li>Request timestamps</li>
              <li>IP-derived region (not precise location)</li>
              <li>Error and performance metrics</li>
            </ul>
            <p>
              These logs are used strictly for security, reliability, and rate
              limiting — not tracking individuals.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              5. Third-Party Services
            </h2>
            <p>
              We may use trusted infrastructure providers (such as hosting,
              analytics, or monitoring tools) to operate the service.
            </p>
            <p>
              These providers are contractually restricted from using your data
              for their own purposes and only process data on our instructions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">6. Data Security</h2>
            <p>
              We use industry-standard security practices including encryption,
              access controls, and isolation between systems to protect your
              data.
            </p>
            <p>
              No system is perfect, but we design our architecture to minimize
              exposure even in worst-case scenarios.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              7. Data Retention & Deletion
            </h2>
            <p>You are in control of your data:</p>
            <ul>
              <li>You can delete your account at any time.</li>
              <li>
                Upon deletion, associated personal data is permanently removed
                within a reasonable timeframe.
              </li>
              <li>
                Residual technical logs may persist briefly for security and
                compliance purposes.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">8. Legal Requests</h2>
            <p>
              We only disclose data if legally required to do so by a valid
              court order or lawful government request.
            </p>
            <p>
              If permitted by law, we will attempt to notify affected users
              before disclosure.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">9. Your Rights</h2>
            <p>
              Depending on your jurisdiction, you may have rights to access,
              correct, export, or delete your personal data.
            </p>
            <p>
              You can exercise these rights through your account or by
              contacting us.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">
              10. Changes to This Policy
            </h2>
            <p>
              If we make meaningful changes to this policy, we will update the
              date above and, where appropriate, notify users.
            </p>
          </section>

          <p className="text-sm text-muted-foreground">
            If you have questions, concerns, or just want clarification, we
            encourage you to reach out. Transparency beats silence.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
