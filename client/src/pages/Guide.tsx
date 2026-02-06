import { Helmet } from "react-helmet";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is email verification?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Email verification is the process of checking whether an email address is valid, reachable, and safe to send emails to by validating syntax, domain, mail server, and inbox existence.",
      },
    },
    {
      "@type": "Question",
      name: "Is email verification accurate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Email verification accuracy depends on SMTP responses, catch-all domains, and server rules. High-quality verifiers provide confidence-based results instead of false guarantees.",
      },
    },
    {
      "@type": "Question",
      name: "Does email verification hurt deliverability?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Email verification improves deliverability by reducing hard bounces, spam complaints, and sender reputation damage.",
      },
    },
    {
      "@type": "Question",
      name: "Can I verify emails in bulk?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Bulk email verification allows you to upload large lists and remove invalid, risky, or disposable email addresses before sending campaigns.",
      },
    },
  ],
};

export default function EmailVerificationGuide() {
  return (
    <>
      <Helmet>
        <title>Email Verification Guide (2026) | Emails2Verify</title>
        <meta
          name="description"
          content="Learn how email verification works, why invalid emails destroy deliverability, and how to clean email lists using bulk email verification."
        />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <main className="max-w-5xl mx-auto px-6 py-16 text-gray-100">
        <h1 className="text-4xl font-bold mb-6">
          Email Verification: The Complete Guide
        </h1>

        <p className="text-lg text-gray-300 mb-10">
          Email verification is the foundation of successful email marketing.
          This guide explains how email verification works, why email lists
          decay, and how to clean email lists effectively using modern
          verification tools.
        </p>

        {/* INTERNAL LINKS */}
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 mb-12">
          <h2 className="text-xl font-semibold mb-3">Related Resources</h2>
          <ul className="space-y-2 text-blue-400">
            <li>
              <a href="/bulk-email-verification">
                Bulk Email Verification Guide
              </a>
            </li>
            <li>
              <a href="/email-verification-api">
                Email Verification API Documentation
              </a>
            </li>
            <li>
              <a href="/pricing">Email Verification Pricing</a>
            </li>
          </ul>
        </div>

        <section>
          <h2 className="text-3xl font-semibold mb-4">
            What Is Email Verification?
          </h2>
          <p className="text-gray-300 mb-6">
            Email verification is the process of validating whether an email
            address exists, can receive messages, and does not pose a risk to
            sender reputation. It removes invalid, fake, disposable, and risky
            email addresses from your list.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-semibold mb-4">
            How Email Verification Works
          </h2>
          <ol className="list-decimal pl-6 space-y-4 text-gray-300">
            <li>Syntax validation</li>
            <li>Domain and MX record check</li>
            <li>SMTP mailbox verification</li>
            <li>Catch-all detection</li>
            <li>Role-based and disposable email detection</li>
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold mb-4">
            Why Email Lists Decay Over Time
          </h2>
          <p className="text-gray-300">
            Email lists decay naturally as users change jobs, abandon inboxes,
            or domains shut down. Industry studies show email lists decay by
            20–30% every year without regular verification.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-semibold mb-4">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6 text-gray-300">
            <div>
              <h3 className="font-semibold">Is email verification legal?</h3>
              <p>
                Yes. Email verification is legal and GDPR-compliant when used
                for list hygiene and deliverability improvement.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Is disposable domain checked?</h3>
              <p>
                We check every email against a database of 112,000+ disposable
                email domains. This is by far the most comprehensive disposable
                email database available on the internet. We also check for
                common disposable email patterns. Our model is updated daily to
                catch new disposable email domains.
              </p>
            </div>

            <div>
              <h3 className="font-semibold">
                Can email verification guarantee inbox placement?
              </h3>
              <p>
                No tool can guarantee inbox placement, but verification
                dramatically improves deliverability.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
