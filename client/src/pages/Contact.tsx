"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { MessageSquare, Mail, Copy, Check } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const curlCommand = `curl -X POST https://email2verify.com/api/verify/single \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@gmail.com"
  }'`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(curlCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-4xl font-display font-bold">Get in Touch</h1>
            <p className="text-xl text-muted-foreground">
              Have questions? We’re here to help.
            </p>
          </div>

          {/* 2 Column Layout */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* ================= LEFT COLUMN ================= */}
            <div className="space-y-10">
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Helpful Links
                </h3>

                <div className="space-y-8">
                  {/* How it works */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-base">
                      How Email2Verify Works
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      Learn how our multi-step verification process checks
                      syntax, domain validity, mailbox existence, and SMTP
                      responses to ensure highly accurate results.
                    </p>

                    <a
                      href="/how-it-works"
                      className="inline-block text-primary font-medium hover:underline"
                    >
                      Read the full guide →
                    </a>
                  </div>

                  {/* API quick start */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-base">
                      How do I verify an email using the API?
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      For a quick start, open your terminal (CLI) and send this
                      POST request (change the email):
                    </p>

                    {/* Code block */}
                    <div className="relative">
                      <pre className="bg-black/90 text-white text-xs rounded-lg p-4 pr-20 overflow-x-auto">
                        {curlCommand}
                      </pre>

                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleCopy}
                        className="absolute top-2 right-2 h-8 gap-1"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>

                    <a
                      href="/docs"
                      className="inline-block text-primary font-medium hover:underline"
                    >
                      View full API documentation →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* ================= RIGHT COLUMN ================= */}
            <div className="space-y-8">
              <Card className="bg-primary/5 border-primary/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" />
                    Email Support
                  </CardTitle>
                  <CardDescription>
                    You can reach out to our support team anytime. 
                    (We respond
                    within 3 hours)
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <a
                    href="mailto:support@email2verify.com"
                    className="text-primary font-medium hover:underline break-all"
                  >
                    support@email2verify.com
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
