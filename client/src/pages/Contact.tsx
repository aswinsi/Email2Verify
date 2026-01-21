import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-display font-bold mb-4">Get in Touch</h1>
            <p className="text-xl text-muted-foreground">Have questions? We're here to help.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" /> Send us a Message
                </CardTitle>
                <CardDescription>We typically respond within 24 hours.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Name</label>
                    <Input placeholder="Your Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input type="email" placeholder="your@email.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Message</label>
                    <Textarea placeholder="How can we help?" className="min-h-[120px]" />
                  </div>
                  <Button className="w-full">Send Message</Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" /> FAQ
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">How accurate is the verification?</h4>
                    <p className="text-muted-foreground text-sm">Our multi-step process ensures over 99% accuracy for most mail providers.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Do you store my email lists?</h4>
                    <p className="text-muted-foreground text-sm">No, we only store the metadata of the job. Your email data is processed in-memory and not stored permanently.</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                <h3 className="font-bold mb-2">Email Support</h3>
                <p className="text-sm text-muted-foreground mb-4">Prefer direct email? Reach out to our support team.</p>
                <a href="mailto:support@email2verify.com" className="text-primary font-medium hover:underline">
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
