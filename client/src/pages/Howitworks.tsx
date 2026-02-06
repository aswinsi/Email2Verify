import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Helmet } from "react-helmet";

const HowEmailVerificationWorks = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is email verification?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Email verification is the process of checking if an email address is valid, deliverable, and safe to send to. It helps reduce bounce rates, improve sender reputation, and increase campaign performance.",
        },
      },
      {
        "@type": "Question",
        name: "How does catch-all detection work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Catch-all detection verifies whether a domain accepts all email addresses, even invalid ones. We test multiple random addresses on the domain via SMTP handshake. If the server accepts them all, it’s likely a catch-all.",
        },
      },
      {
        "@type": "Question",
        name: "Do you send test emails during verification?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. We do not send emails. Verification is done through safe SMTP checks without delivering any message content.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between “valid”, “risky”, and “unknown” results?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Valid means the email is likely deliverable. Risky means it may bounce or harm sender reputation (e.g., catch-all or disposable domains). Unknown means the server didn’t provide a clear response; it may require further checks.",
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      {/* SEO Meta Tags */}
      <Helmet>
        <title>How Email Verification Works | Emails2Verify</title>
        <meta
          name="description"
          content="Learn how email verification works: syntax checks, domain validation, SMTP checks, catch-all detection, and how to reduce bounces and improve deliverability."
        />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="container mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold mb-8">
          How Email Verification Works
        </h1>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            What Email Verification Means
          </h2>
          <p>
            Email verification is the process of validating an email address
            before you send to it. The goal is to reduce bounce rates, protect
            sender reputation, and improve campaign performance. Emails2Verify
            focuses on practical deliverability and real-world accuracy.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Step 1: Syntax Check</h2>
          <p>
            First, we validate the email format. This includes:
            <ul className="list-disc ml-6">
              <li>Valid characters</li>
              <li>Correct domain structure</li>
              <li>Proper placement of “@” and domain extensions</li>
            </ul>
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Step 2: Domain & MX Check
          </h2>
          <p>
            We then verify the domain exists and has valid mail servers (MX
            records). If the domain has no MX records, the email is flagged as
            invalid.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Step 3: SMTP Verification
          </h2>
          <p>
            SMTP verification checks if the email server accepts the email
            address. We use safe handshake checks:
            <ul className="list-disc ml-6">
              <li>No emails are sent</li>
              <li>No message content is transmitted</li>
              <li>Only the server response is analyzed</li>
            </ul>
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Step 4: Catch-All Detection
          </h2>
          <p>
            Some domains accept every email address (catch-all). If the server
            accepts all email handles or addresses, the domain is likely
            catch-all and is noted in the results for you.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Step 5: Disposable Email Detection
          </h2>
          <p>
            We check against a database of 112,000+ disposable emails. This is
            by far the most comprehensive disposable email database available on
            the internet. We also check for common disposable email patterns.
            Our model is updated daily to catch new disposable email domains.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">
            Step 6: Risk Classification
          </h2>
          <p>
            We classify results into:
            <ul className="list-disc ml-6">
              <li>
                <strong>Deliverable:</strong> High probability of deliverability
                (includes catch-all domains, because technically they accept the
                email)
              </li>
              <li>
                <strong>Undeliverable:</strong> Disposable email, domain, MX or
                mailbox doesn't exist
              </li>
              <li>
                <strong>Unknown:</strong> Server didn’t provide a clear answer
              </li>
            </ul>
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            Why Verification Matters
          </h2>
          <p>
            Using an email verifier prevents bounces, improves deliverability,
            and protects your sender reputation. It also helps you maintain
            clean lists and improves conversion rates for marketing and sales
            outreach.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6">
            Frequently Asked Questions
          </h2>

          <h3 className="text-xl font-semibold">What is email verification?</h3>
          <p>
            Email verification validates email addresses to ensure they are
            deliverable and safe to send to.
          </p>

          <h3 className="text-xl font-semibold">Do you send test emails?</h3>
          <p>No. We perform SMTP checks without sending any message content.</p>

          <h3 className="text-xl font-semibold">
            Why are some results “unknown”?
          </h3>
          <p>
            Some email servers block verification or respond ambiguously.
            Unknown results are clearly flagged so you can decide how to handle
            them.
          </p>

          <h3 className="text-xl font-semibold">What does “catch-all” mean?</h3>
          <p>
            Catch-all domains accept all email handles. This could mean that
            either there is a common mailbox for all the emails (mostly used by
            solo founders and some new start-ups) or the company wants to accept
            all the emails (which may end up in junk and unread). Some marketers
            avoid sending to them to keep conversion metrics clean, while others
            still use them for lead generation because the email does reach a
            common mailbox.
          </p>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default HowEmailVerificationWorks;
