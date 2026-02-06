import { useState } from "react";
import { useSingleVerify } from "@/hooks/use-verify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Loader2,
  MailCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Shield,
  Mail,
  Info,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function EmailChecker() {
  const [email, setEmail] = useState("");
  const { mutate: verify, isPending, data, error, reset } = useSingleVerify();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) verify(email);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-50 border-green-200";
    if (score >= 50) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-red-600 bg-red-50 border-red-200";
  };

  const CheckItem = ({ label, valid }: { label: string; valid: boolean }) => (
    <div className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      {valid ? (
        <CheckCircle2 className="h-5 w-5 text-green-500" />
      ) : (
        <XCircle className="h-5 w-5 text-red-500" />
      )}
    </div>
  );

  return (
    <div className="w-full max-w-xl mx-auto space-y-6">
      <Card className="glass-card overflow-hidden">
        <CardHeader className="bg-lime-300/50 border-b border-primary/10">
          <CardTitle className="flex items-center gap-2">
            <MailCheck className="h-5 w-5 text-primary" />
            Verify Email Address
          </CardTitle>
          <CardDescription>
            Check if an email ID is deliverable and safe to send.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="email@example.com"
                className="pl-10 h-11 text-base"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (data) reset();
                }}
                required
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="
                h-11 px-8
                flex items-center justify-center gap-2

                bg-blue-500 text-primary-foreground
                border border-primary/80

                shadow-[2px_3px_0_0_rgba(0,0,0,0.35)]
                active:translate-x-[1px]
                active:translate-y-[2px]
                active:shadow-[1px_2px_0_0_rgba(0,0,0,0.35)]

                disabled:shadow-none
                disabled:translate-x-0
                disabled:translate-y-0
                disabled:opacity-60

                transition-all
              "
            >
              {isPending ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "VERIFY NOW"
              )}
            </Button>
          </form>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              {/* Check if it's a rate limit error (429) */}
              {error.message.includes("Daily limit") ||
              error.message.includes("429") ? (
                <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">
                        Daily Limit Reached
                      </h4>
                      <p className="text-sm mb-3">
                        You've used all 5 free verifications today as a guest
                        user.
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => (window.location.href = "/login")}
                          className="bg-yellow-600 hover:bg-yellow-700"
                        >
                          Sign Up for Free
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => (window.location.href = "/dashboard")}
                        >
                          Login
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : error.message.includes("Insufficient credits") ||
                error.message.includes("402") ? (
                // Insufficient credits error (402)
                <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
                  <div className="flex items-start gap-3">
                    <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">
                        No Credits Remaining
                      </h4>
                      <p className="text-sm mb-3">
                        You've used all your free credits. Upgrade to continue
                        verifying emails.
                      </p>
                      <Button
                        size="sm"
                        onClick={() =>
                          (window.location.href = "/dashboard?tab=upgrade")
                        }
                        className="bg-red-600 hover:bg-red-700"
                      >
                        Upgrade Now
                      </Button>
                    </div>
                  </div>
                </div>
              ) : error.message.includes("Invalid API key") ||
                error.message.includes("401") ? (
                // Unauthorized / Invalid API key (401)
                <div className="p-4 rounded-lg bg-orange-50 border border-orange-200 text-orange-800">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">
                        Authentication Required
                      </h4>
                      <p className="text-sm mb-3">
                        Please log in to verify emails.
                      </p>
                      <Button
                        size="sm"
                        onClick={() => (window.location.href = "/login")}
                        className="bg-orange-600 hover:bg-orange-700"
                      >
                        Login
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                // Generic error
                <div className="p-4 rounded-lg bg-destructive/10 text-destructive border border-destructive/20">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">
                        Verification Failed
                      </h4>
                      <p className="text-sm">{error.message}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>

      <AnimatePresence>
        {data && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="shadow-xl border-t-4 border-t-primary">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Deliverable Status Section */}
                  <div className="flex flex-col items-center justify-center p-4 min-w-[160px]">
                    <div
                      className={cn(
                        "w-24 h-24 rounded-full flex items-center justify-center border-4 mb-2 shadow-sm",
                        data.mailboxExists === null
                          ? "text-yellow-600 bg-yellow-50 border-yellow-200"
                          : data.deliverable
                            ? "text-green-600 bg-green-50 border-green-200"
                            : "text-red-600 bg-red-50 border-red-200",
                      )}
                    >
                      {data.mailboxExists === null ? (
                        <AlertTriangle className="h-12 w-12" />
                      ) : data.deliverable ? (
                        <CheckCircle2 className="h-12 w-12" />
                      ) : (
                        <XCircle className="h-12 w-12" />
                      )}
                    </div>
                    <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
                      {data.mailboxExists === null
                        ? "MAYBE"
                        : data.deliverable
                          ? "YES"
                          : "NO"}
                    </span>
                    <span
                      className={cn(
                        "mt-1 text-xs font-medium px-2 py-1 rounded-full",
                        data.mailboxExists === null
                          ? "bg-yellow-100 text-yellow-700"
                          : data.deliverable
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700",
                      )}
                    >
                      {data.mailboxExists === null
                        ? "UNCONFIRMED"
                        : data.deliverable
                          ? "DELIVERABLE"
                          : "UNDELIVERABLE"}
                    </span>
                  </div>

                  {/* Details Section */}
                  <div className="flex-1 space-y-2">
                    <h3 className="font-display font-semibold text-lg text-foreground mb-4">
                      Verification Details
                    </h3>
                    {data.mailboxExists === null && (
                      <div className="mb-4 p-3 rounded-md bg-yellow-50 border border-yellow-100 text-xs text-yellow-800 flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                        <p>
                          We were unable to perform mailbox verification for
                          this particular email ID. The mail server didn't
                          provide a definitive response.
                        </p>
                      </div>
                    )}
                    <CheckItem
                      label="Syntax Valid"
                      valid={data.checks.syntax}
                    />
                    <CheckItem
                      label="Domain Exists"
                      valid={data.checks.domain}
                    />
                    <CheckItem
                      label="MX Records Found"
                      valid={data.checks.mx}
                    />
                    <CheckItem
                      label="SMTP Server Active"
                      valid={data.checks.smtp}
                    />
                    <div className="flex items-center justify-between py-2 border-b border-border/50">
                      <span className="text-sm font-medium text-muted-foreground">
                        Mailbox Exists
                      </span>
                      {data.mailboxExists === true ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : data.mailboxExists === false ? (
                        <XCircle className="h-5 w-5 text-red-500" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      )}
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm font-medium text-muted-foreground">
                        Not Disposable
                      </span>
                      {!data.checks.disposable ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      )}
                    </div>

                    {data.deliverable &&
                      data.catchAll !== null &&
                      data.catchAll !== undefined && (
                        <div className="flex items-center justify-between py-2 border-t border-border/50">
                          <span className="text-sm font-medium text-muted-foreground">
                            Catch-all Domain
                          </span>
                          <Badge
                            variant="outline"
                            className={cn(
                              data.catchAll
                                ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                : "bg-green-50 text-green-700 border-green-200",
                            )}
                          >
                            {data.catchAll ? "Yes" : "No"}
                          </Badge>
                        </div>
                      )}

                    {data.smtpProvider && (
                      <div className="flex items-start gap-2 py-2 border-t border-border/50">
                        <span className="text-sm font-medium text-muted-foreground shrink-0">
                          SMTP Provider
                        </span>
                        <span className="text-sm font-semibold text-foreground break-all min-w-0 flex-1 text-right">
                          {data.smtpProvider}
                        </span>
                      </div>
                    )}

                    {data.mxRecords && data.mxRecords.length > 0 && (
                      <div className="py-2 border-t border-border/50">
                        <span className="text-sm font-medium text-muted-foreground block mb-1">
                          MX Records
                        </span>
                        <div className="text-xs font-mono bg-muted p-2 rounded max-h-20 overflow-y-auto">
                          {data.mxRecords.map((record: string, idx: number) => (
                            <div key={idx}>{record}</div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
            {data.catchAll && (
              <div className="mt-4 p-4 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800 flex items-start gap-3">
                <Info className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-sm">
                  Catch-all is YES: This means that the server receives from all
                  email IDs in a unified inbox. Although the email may be
                  deliverable, it may not be the right email ID to send to.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
