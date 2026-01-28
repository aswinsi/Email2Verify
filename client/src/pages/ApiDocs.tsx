import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Terminal, Globe, Shield } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";

export default function ApiDocs() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-4 mb-12">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Terminal className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-4xl font-display font-bold">
                  Email2Verify API Documentation
                </h1>
                <p className="text-muted-foreground">Version 1.0 (Latest)</p>
              </div>
            </div>

            <div className="grid gap-16">
              {/* Introduction */}
              <section id="introduction">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" /> Introduction
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Email2Verify API allows developers to verify email
                  addresses programmatically using our multi-layer verification
                  engine. It is RESTful, returns JSON responses, and uses Bearer
                  token authentication. This documentation shows how to call our
                  API from terminal, server, or frontend (with proper CORS
                  handling).
                </p>
              </section>

              {/* Authentication */}
              <section id="authentication">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" /> Authentication
                </h2>
                <p className="text-muted-foreground mb-4">
                  All requests must include your secret API key as a{" "}
                  <strong>Bearer token</strong> in the Authorization header. You
                  can manage API keys from the{" "}
                  <a href="/dashboard" className="text-primary hover:underline">
                    Dashboard
                  </a>
                  .
                </p>

                <Card className="bg-muted border-none overflow-hidden">
                  <CardContent className="p-4">
                    <pre className="text-sm font-mono whitespace-pre-wrap break-all">
                      {`# Example Header
Authorization: Bearer sk_live_xxxxxxxxxxxxxxxxxxxx
Content-Type: application/json`}
                    </pre>
                  </CardContent>
                </Card>
              </section>

              {/* API Endpoints */}
              <section id="endpoints">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" /> API Endpoints
                </h2>

                <Tabs defaultValue="single" className="w-full">
                  <TabsList className="mb-6">
                    <TabsTrigger value="single">
                      Single Verification
                    </TabsTrigger>
                    <TabsTrigger value="bulk">
                      Bulk Jobs (Coming Soon)
                    </TabsTrigger>
                  </TabsList>

                  {/* Single Verification */}
                  <TabsContent value="single" className="space-y-8">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge
                            variant="outline"
                            className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                          >
                            POST
                          </Badge>
                          <code className="text-sm font-bold">
                            /api/verify/single
                          </code>
                        </div>
                        <CardTitle>Real-time Email Verification</CardTitle>
                        <CardDescription>
                          Verify any email instantly with deep SMTP and mailbox
                          checks.
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-6">
                        {/* Request Body */}
                        <div>
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                            Request Body
                          </h4>
                          <Card className="bg-muted border-none">
                            <CardContent className="p-4">
                              <pre className="text-xs font-mono">
                                {`{
  "email": "hello@example.com"
}`}
                              </pre>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Success Response */}
                        <div>
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                            Successful Response
                          </h4>
                          <Card className="bg-muted border-none">
                            <CardContent className="p-4 overflow-x-auto">
                              <pre className="text-xs font-mono">
                                {`{
  "email": "hello@example.com",
  "deliverable": true,
  "mailboxExists": true,
  "catchAll": true,
  "checks": {
    "syntax": true,
    "disposable": false,
    "domain": true,
    "mx": true,
    "smtp": true,
    "mailboxExists": true,
    "catchAll": true
  },
  "mxRecords": ["mx1.improvmx.com", "mx2.improvmx.com"],
  "smtpProvider": "Google Workspace",
  "domainAge": 365,
  "creditsRemaining": 4999
}`}
                              </pre>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Checks Explanation */}
                        <div>
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                            Checks Explanation
                          </h4>
                          <ul className="text-sm list-disc list-inside text-muted-foreground">
                            <li>
                              <strong>syntax</strong>: Valid email format
                            </li>
                            <li>
                              <strong>disposable</strong>: Temporary email
                              provider?
                            </li>
                            <li>
                              <strong>domain</strong>: Domain exists & has MX
                              records
                            </li>
                            <li>
                              <strong>mx</strong>: MX records found
                            </li>
                            <li>
                              <strong>smtp</strong>: SMTP server accepts mail
                            </li>
                            <li>
                              <strong>mailboxExists</strong>: Mailbox exists (if
                              determinable)
                            </li>
                            <li>
                              <strong>catchAll</strong>: Domain accepts all
                              emails
                            </li>
                            <li>
                              <strong>mxRecords</strong>: Array of MX servers
                            </li>
                            <li>
                              <strong>smtpProvider</strong>: Provider name of
                              SMTP server
                            </li>
                            <li>
                              <strong>domainAge</strong>: Age of domain in days
                            </li>
                            <li>
                              <strong>creditsRemaining</strong>: Remaining API
                              credits
                            </li>
                          </ul>
                        </div>

                        {/* Multi-Language Examples */}
                        <div>
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                            Example Usage
                          </h4>
                          <Card className="bg-muted border-none">
                            <CardContent className="p-4 space-y-4">
                              <pre className="text-xs font-mono">
                                {`# Curl
curl -X POST https://email2verify.com/api/verify/single \\
  -H "Authorization: Bearer sk_live_xxx" \\
  -H "Content-Type: application/json" \\
  -d '{"email":"hello@example.com"}'`}
                              </pre>

                              <pre className="text-xs font-mono">
                                {`// JavaScript / Fetch
fetch("https://email2verify.com/api/verify/single", {
  method: "POST",
  headers: {
    "Authorization": "Bearer sk_live_xxx",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ email: "hello@example.com" })
})
.then(r => r.json())
.then(console.log);`}
                              </pre>

                              <pre className="text-xs font-mono">
                                {`# Python / requests
import requests

res = requests.post(
    "https://email2verify.com/api/verify/single",
    headers={"Authorization": "Bearer sk_live_xxx", "Content-Type": "application/json"},
    json={"email":"hello@example.com"}
)
print(res.json())`}
                              </pre>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Rate / Cost */}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/10">
                            <p className="font-bold text-orange-600 mb-1">
                              Rate Limit
                            </p>
                            <p className="text-muted-foreground">
                              Up to 60 requests per minute for Pro users.
                            </p>
                          </div>
                          <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                            <p className="font-bold text-blue-600 mb-1">Cost</p>
                            <p className="text-muted-foreground">
                              1 credit per verification.
                            </p>
                          </div>
                        </div>

                        {/* Error Responses */}
                        <div>
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">
                            Error Responses
                          </h4>
                          <Card className="bg-muted border-none">
                            <CardContent className="p-4 text-sm text-muted-foreground">
                              <ul className="list-disc list-inside">
                                <li>
                                  <strong>400</strong>: Invalid request (e.g.,
                                  missing email)
                                </li>
                                <li>
                                  <strong>401</strong>: Unauthorized (invalid
                                  API key)
                                </li>
                                <li>
                                  <strong>402</strong>: Payment required /
                                  insufficient credits
                                </li>
                                <li>
                                  <strong>429</strong>: Too many requests (rate
                                  limit exceeded)
                                </li>
                                <li>
                                  <strong>500</strong>: Internal server error
                                </li>
                              </ul>
                            </CardContent>
                          </Card>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* Bulk Jobs */}
                  <TabsContent value="bulk">
                    <div className="py-12 text-center border rounded-xl border-dashed">
                      <p className="text-muted-foreground">
                        Bulk API endpoints are currently under development.
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Use the web interface for bulk processing in the
                        meantime.
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
