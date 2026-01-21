import { Navbar } from "@/components/layout/Navbar";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export default function ApiDocs() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-display font-bold mb-4">API Documentation</h1>
          <p className="text-xl text-muted-foreground mb-12">
            Integrate Email2Verify into your application with our simple REST API.
          </p>

          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-4">Authentication</h2>
              <p className="text-muted-foreground mb-4">
                All API requests must include your API key in the <code>x-api-key</code> header. 
                You can find your API key in the dashboard.
              </p>
              <Card className="bg-muted p-4 font-mono text-sm">
                x-api-key: your_api_key_here
              </Card>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Endpoints</h2>
              
              <div className="space-y-8">
                {/* Single Verify */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="bg-blue-500/10 text-blue-500 border-blue-500/20">POST</Badge>
                      <code className="text-sm font-bold">/api/verify/single</code>
                    </div>
                    <CardTitle>Verify Single Email</CardTitle>
                    <CardDescription>Verify a single email address in real-time.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Request Body</h4>
                      <Card className="bg-muted p-4 font-mono text-sm">
                        {`{ "email": "test@example.com" }`}
                      </Card>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Response</h4>
                      <ScrollArea className="h-48 rounded border p-4 bg-muted font-mono text-sm">
                        <pre>
{`{
  "email": "test@example.com",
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
  "creditsRemaining": 99
}`}
                        </pre>
                      </ScrollArea>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
