import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code, Terminal, Globe, Shield } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export default function ApiDocs() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Terminal className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-4xl font-display font-bold">API Documentation</h1>
                <p className="text-muted-foreground">Version 1.0 (Latest)</p>
              </div>
            </div>

            <div className="grid gap-12">
              <section id="introduction">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" /> Introduction
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  The Email2Verify API allows you to programmatically verify email addresses using our advanced multi-layer verification engine. 
                  Our API is RESTful and uses standard HTTP status codes, JSON responses, and API key authentication.
                </p>
              </section>

              <section id="authentication">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" /> Authentication
                </h2>
                <p className="text-muted-foreground mb-4">
                  To authenticate your requests, include your secret API key in the <code>x-api-key</code> request header. 
                  You can generate and manage your API keys from the <a href="/dashboard" className="text-primary hover:underline">Dashboard</a>.
                </p>
                <Card className="bg-muted border-none overflow-hidden">
                  <CardContent className="p-4">
                    <pre className="text-sm font-mono whitespace-pre-wrap break-all">
                      {`# Example Header\nx-api-key: sk_live_xxxxxxxxxxxxxxxxxxxxxxxx`}
                    </pre>
                  </CardContent>
                </Card>
              </section>

              <section id="endpoints">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" /> API Endpoints
                </h2>
                
                <Tabs defaultValue="single" className="w-full">
                  <TabsList className="mb-6">
                    <TabsTrigger value="single">Single Verification</TabsTrigger>
                    <TabsTrigger value="bulk">Bulk Jobs (Coming Soon)</TabsTrigger>
                  </TabsList>

                  <TabsContent value="single" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">POST</Badge>
                          <code className="text-sm font-bold">/api/verify/single</code>
                        </div>
                        <CardTitle>Real-time Verification</CardTitle>
                        <CardDescription>Verify any email address instantly with deep SMTP probing.</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div>
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">Request Body</h4>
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
                        
                        <div>
                          <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">Successful Response</h4>
                          <Card className="bg-muted border-none">
                            <CardContent className="p-4">
                              <pre className="text-xs font-mono overflow-x-auto">
{`{
  "email": "hello@example.com",
  "deliverable": true,
  "mailboxExists": true,
  "checks": {
    "syntax": true,
    "disposable": false,
    "domain": true,
    "mx": true,
    "smtp": true,
    "mailboxExists": true
  },
  "smtpProvider": "Google Workspace",
  "creditsRemaining": 4999
}`}
                              </pre>
                            </CardContent>
                          </Card>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/10">
                            <p className="font-bold text-orange-600 mb-1">Rate Limit</p>
                            <p className="text-muted-foreground">Up to 60 req/min for Pro users.</p>
                          </div>
                          <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                            <p className="font-bold text-blue-600 mb-1">Cost</p>
                            <p className="text-muted-foreground">1 Credit per verification.</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="bulk">
                    <div className="py-12 text-center border rounded-xl border-dashed">
                      <p className="text-muted-foreground">Bulk API endpoints are currently under development.</p>
                      <p className="text-sm text-muted-foreground mt-2">Use the web interface for bulk processing in the meantime.</p>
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
