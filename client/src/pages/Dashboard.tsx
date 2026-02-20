import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuth, useGenerateApiKey } from "@/hooks/use-auth";
import { useBulkJobs } from "@/hooks/use-verify";
import { StatCard } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Activity,
  CreditCard,
  Key,
  Copy,
  Download,
  Loader2,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { Link } from "wouter";

export default function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const { data: jobs, isLoading: jobsLoading } = useBulkJobs();
  const { mutate: generateKey, isPending: keyPending } = useGenerateApiKey();
  const { toast } = useToast();

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const copyApiKey = () => {
    if (user.apiKey) {
      navigator.clipboard.writeText(user.apiKey);
      toast({ title: "Copied to clipboard" });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-display font-bold">Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your API keys, credits, and verification tasks.
              </p>
            </div>
            <Button asChild className="shrink-0">
              <Link href="/bulk">
                <FileText className="mr-2 h-4 w-4" /> New Bulk Job
              </Link>
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard
              label="Total Credits Remaining"
              value={user.tier === "free" ? user.credits : "Based on Plan"}
              icon={CreditCard}
              trend={
                user.tier === "free" &&
                typeof user.credits === "number" &&
                user.credits < 20
                  ? "Running low"
                  : undefined
              }
              trendUp={
                user.tier !== "free" ||
                (typeof user.credits === "number" && user.credits > 20)
              }
            />
            <StatCard
              label="Credits Used In Bulk Jobs"
              value={
                jobs?.reduce(
                  (acc, job) =>
                    acc +
                    (job.status === "completed"
                      ? job.totalEmails
                      : job.processed),
                  0,
                ) || 0
              }
              icon={Activity}
            />
            <StatCard
              label="Current Plan"
              value={user.tier.toUpperCase()}
              icon={ShieldCheck}
            />
            <StatCard
              label="Total Jobs"
              value={jobs?.length || 0}
              icon={FileText}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* API Key Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5 text-primary" /> API Access
                </CardTitle>
                <CardDescription>
                  Use this key to integrate with our API.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    value={user.apiKey || "No API Key Generated"}
                    readOnly
                    className="font-mono bg-muted"
                    type="password"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={copyApiKey}
                    disabled={!user.apiKey}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-4">
                  <Button
                    onClick={() => generateKey()}
                    disabled={keyPending}
                    variant="secondary"
                  >
                    {keyPending && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    {user.apiKey ? "Regenerate Key" : "Generate Key"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle>Need more credits?</CardTitle>
                <CardDescription>
                  Upgrade your plan to increase limits.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  You are currently on the{" "}
                  <span className="font-bold text-foreground">{user.tier}</span>{" "}
                  plan. Upgrade to Pro for bulk CSV processing and priority
                  support.
                </p>
                <Button asChild>
                  <Link href="/pricing">View Plans</Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Jobs Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Bulk Jobs</CardTitle>
            </CardHeader>
            <CardContent>
              {jobsLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : jobs && jobs.length > 0 ? (
                <ScrollArea className="h-[400px]">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Deliverable</TableHead>
                        <TableHead>Undeliverable</TableHead>
                        <TableHead>Unknown</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {jobs.map((job) => (
                        <TableRow
                          key={job.id}
                          data-testid={`row-job-${job.id}`}
                        >
                          <TableCell className="font-medium">
                            {format(new Date(job.createdAt), "MMM d, yyyy")}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                job.status === "completed"
                                  ? "default"
                                  : job.status === "processing"
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {job.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{job.totalEmails}</TableCell>
                          <TableCell>
                            <span className="text-green-600 font-medium">
                              {job.deliverableYes || 0}
                              <span className="text-xs text-muted-foreground ml-1">
                                (
                                {job.totalEmails > 0
                                  ? Math.round(
                                      ((job.deliverableYes || 0) /
                                        job.totalEmails) *
                                        100,
                                    )
                                  : 0}
                                %)
                              </span>
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="text-red-600 font-medium">
                              {job.deliverableNo || 0}
                              <span className="text-xs text-muted-foreground ml-1">
                                (
                                {job.totalEmails > 0
                                  ? Math.round(
                                      ((job.deliverableNo || 0) /
                                        job.totalEmails) *
                                        100,
                                    )
                                  : 0}
                                %)
                              </span>
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="text-yellow-600 font-medium">
                              {job.deliverableMaybe || 0}
                              <span className="text-xs text-muted-foreground ml-1">
                                (
                                {job.totalEmails > 0
                                  ? Math.round(
                                      ((job.deliverableMaybe || 0) /
                                        job.totalEmails) *
                                        100,
                                    )
                                  : 0}
                                %)
                              </span>
                            </span>
                          </TableCell>
                          {/*   <TableCell>
                            {job.status === "completed" && (
                              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                                Catch-all Check Enabled
                              </Badge>
                            )} 
                          </TableCell> */}
                          <TableCell className="text-right">
                            {job.resultUrl && (
                              <Button variant="ghost" size="sm" asChild>
                                <a href={job.resultUrl} download>
                                  <Download className="h-4 w-4 mr-2" /> Download
                                </a>
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </ScrollArea>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>No bulk jobs yet.</p>
                  <Button variant="ghost" asChild className="mt-2">
                    <Link href="/bulk">Start your first job</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
