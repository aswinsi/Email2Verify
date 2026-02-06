import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-display font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              Have questions? We're here to help.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" /> Helpful
                  Links
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-base">
                      How Email2Verify Works
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      Learn how our multi-step verification process checks
                      syntax, domain, mailbox, and SMTP to ensure accurate
                      results.
                    </p>

                    <a
                      href="/howitworks"
                      className="inline-block text-primary font-medium hover:underline"
                    >
                      Read the full guide →
                    </a>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-base">
                      How do I verify an email using the API?
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      For a quick start, open your terminal (CLI) and send a
                      POST request like this:
                    </p>

                    <pre className="bg-black/80 text-white text-xs rounded-lg p-4 overflow-x-auto">
                      {`curl -X POST https://email2verify.com/api/verify/single \\
                    -H "Content-Type: application/json" \\
                    -d '{
                      "email": "aswin.sil@gmail.com"
                    }'`}
                    </pre>

                    <a
                      href="/apidocs"
                      className="inline-block text-primary font-medium hover:underline"
                    >
                      View full API documentation →
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                <h3 className="font-bold mb-2">Email Support</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Prefer direct email? Reach out to our support team.
                </p>
                <a
                  href="mailto:support@email2verify.com"
                  className="text-primary font-medium hover:underline"
                >
                  support@email2verify.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
