import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api, errorSchemas } from "@shared/routes";
import { z } from "zod";
import dns from "dns";
import { promisify } from "util";
import net from "net";
import crypto from "crypto";
import DodoPayments from "dodopayments";

// In-memory rate limiting for guests (resets on server restart)
const guestRateLimits = new Map<string, { count: number; resetAt: number }>();

function checkGuestRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();
  const dailyLimit = 5;

  let record = guestRateLimits.get(ip);

  // Reset if past 24 hours
  if (!record || now > record.resetAt) {
    record = {
      count: 0,
      resetAt: now + 24 * 60 * 60 * 1000, // 24 hours from now
    };
    guestRateLimits.set(ip, record);
  }

  if (record.count >= dailyLimit) {
    return { allowed: false, remaining: 0 };
  }

  return { allowed: true, remaining: dailyLimit - record.count };
}

function incrementGuestUsage(ip: string): void {
  const record = guestRateLimits.get(ip);
  if (record) {
    record.count++;
  }
}

const dodoClient = new DodoPayments({
  bearerToken: process.env.DODO_PAYMENTS_API_KEY,
});

const DODO_PRODUCT_IDS: Record<
  string,
  { productId: string; tier: string; bulkLimit: number }
> = {
  starter: {
    productId: "pdt_0NWmcZBsliFbLflIUgX12",
    tier: "starter",
    bulkLimit: 100,
  },
  pro: { productId: "pdt_0NWmciEo68YL1CoDJso7y", tier: "pro", bulkLimit: 1000 },
  ultra: {
    productId: "pdt_0NWmd1WjJFUPcJ6Hyqfap",
    tier: "ultra",
    bulkLimit: 10000,
  },
};

function getTierFromProductId(productId: string): string | null {
  for (const [tier, config] of Object.entries(DODO_PRODUCT_IDS)) {
    if (config.productId === productId) return tier;
  }
  return null;
}

const resolveMx = promisify(dns.resolveMx);
const resolveTxt = promisify(dns.resolveTxt);
const disposableDomainCache = new Map<
  string,
  { isDisposable: boolean; expiresAt: number }
>();
const disposableDomainCacheTtlMs = 60 * 60 * 1000;
const disposableDomainCacheMaxEntries = 5000;

// --- Email Verification Logic ---

async function isDisposableDomain(domain: string): Promise<boolean> {
  const normalizedDomain = domain.toLowerCase();
  const cached = disposableDomainCache.get(normalizedDomain);
  if (cached && cached.expiresAt > Date.now()) return cached.isDisposable;

  const isDisposable = await storage.checkDisposableDomain(normalizedDomain);
  disposableDomainCache.set(normalizedDomain, {
    isDisposable,
    expiresAt: Date.now() + disposableDomainCacheTtlMs,
  });
  if (disposableDomainCache.size > disposableDomainCacheMaxEntries) {
    const oldestDomain = disposableDomainCache.keys().next().value;
    if (oldestDomain) disposableDomainCache.delete(oldestDomain);
  }

  return isDisposable;
}

async function getDomainAge(domain: string): Promise<number | null> {
  try {
    // Using WHOIS data would require external API or library
    // For MVP, we'll use DNS SOA record creation date as approximation
    // This is a simplified approach - production should use proper WHOIS API
    const soa = await dns.promises.resolveSoa(domain);
    // SOA serial often contains date in YYYYMMDDNN format
    // This is an approximation - not perfectly accurate
    return null; // Return null for MVP, implement with WHOIS API later
  } catch {
    return null;
  }
}

async function verifyEmail(email: string) {
  const [localPart, domain] = email.split("@");
  if (!localPart || !domain) {
    throw new Error("Invalid email format");
  }

  const results = {
    syntax: true,
    disposable: false,
    domain: false,
    mx: false,
    smtp: false,
    mailboxExists: null as boolean | null,
    catchAll: null as boolean | null,
    mxRecords: [] as string[],
    smtpProvider: null as string | null,
    domainAge: null as number | null,
  };

  // 1. Syntax validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  results.syntax = emailRegex.test(email);
  if (!results.syntax)
    return { ...results, mailboxExists: false, deliverable: false };

  // 2. Disposable check (uses database of 72k+ domains)
  results.disposable = await isDisposableDomain(domain);
  if (results.disposable)
    return { ...results, mailboxExists: false, deliverable: false };

  // 3. Domain/MX Records
  try {
    const mxRecords = await resolveMx(domain).catch(() => []);
    if (mxRecords && mxRecords.length > 0) {
      results.domain = true;
      results.mx = true;
      results.mxRecords = mxRecords
        .sort((a, b) => a.priority - b.priority)
        .map((record) => record.exchange);

      // Determine SMTP provider from MX records
      const primaryMx = results.mxRecords[0].toLowerCase();
      if (primaryMx.includes("google") || primaryMx.includes("gmail")) {
        results.smtpProvider = "Google Workspace / Gmail";
      } else if (
        primaryMx.includes("outlook") ||
        primaryMx.includes("microsoft")
      ) {
        results.smtpProvider = "Microsoft 365 / Outlook";
      } else if (primaryMx.includes("yahoo")) {
        results.smtpProvider = "Yahoo Mail";
      } else if (
        primaryMx.includes("protonmail") ||
        primaryMx.includes("proton")
      ) {
        results.smtpProvider = "ProtonMail";
      } else if (primaryMx.includes("zoho")) {
        results.smtpProvider = "Zoho Mail";
      } else if (primaryMx.includes("icloud") || primaryMx.includes("apple")) {
        results.smtpProvider = "iCloud Mail";
      } else {
        results.smtpProvider = primaryMx;
      }
    } else {
      // MX records empty or not found
      return {
        ...results,
        domain: false,
        mx: false,
        smtp: false,
        mailboxExists: false,
        deliverable: false,
      };
    }
  } catch (err) {
    // DNS resolution failed
    return {
      ...results,
      domain: false,
      mx: false,
      smtp: false,
      mailboxExists: false,
      deliverable: false,
    };
  }

  // 4. SMTP Check with Mailbox Probing
  // First try external SMTP service (for production where port 25 is blocked)
  // Falls back to direct SMTP if external service is not configured or unavailable
  if (results.mx && results.mxRecords.length > 0) {
    const smtpServiceUrl = process.env.SMTP_SERVICE_URL;
    const smtpServiceSecret = process.env.SMTP_SERVICE_SECRET;

    if (smtpServiceUrl) {
      // Use external SMTP verification service
      try {
        const response = await fetch(`${smtpServiceUrl}/verify`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(smtpServiceSecret ? { "x-api-secret": smtpServiceSecret } : {}),
          },
          body: JSON.stringify({ email }),
          signal: AbortSignal.timeout(20000),
        });

        if (response.ok) {
          const smtpResult = (await response.json()) as {
            smtpConnected?: boolean;
            mailboxExists?: boolean | null;
            catchAll?: boolean | null;
          };
          results.smtp = smtpResult.smtpConnected ?? false;
          results.mailboxExists = smtpResult.mailboxExists ?? null;
          results.catchAll = smtpResult.catchAll ?? null;

          // If SMTP connection failed, we consider it undeliverable
          if (!results.smtp) {
            return { ...results, mailboxExists: false, deliverable: false };
          }

          console.log(
            `External SMTP check for ${email}: connected=${results.smtp}, exists=${results.mailboxExists}`,
          );
        } else {
          console.warn(
            `External SMTP service returned ${response.status}, failing`,
          );
          return {
            ...results,
            smtp: false,
            mailboxExists: false,
            deliverable: false,
          };
        }
      } catch (err) {
        console.warn(
          `External SMTP service error for ${email}, failing:`,
          (err as Error).message,
        );
        return {
          ...results,
          smtp: false,
          mailboxExists: false,
          deliverable: false,
        };
      }
    } else {
      // Fallback: Direct SMTP verification (works in dev, blocked in prod on most platforms)
      try {
        const smtpHost = results.mxRecords[0];
        await new Promise((resolve, reject) => {
          const socket = net.createConnection(25, smtpHost);
          const timeout = setTimeout(() => {
            socket.destroy();
            reject(new Error("SMTP connection timeout"));
          }, 10000);

          let step = 0;
          const send = (data: string) => {
            if (!socket.destroyed) socket.write(data + "\r\n");
          };

          socket.on("data", (data) => {
            const response = data.toString();
            const code = parseInt(response.substring(0, 3));

            if (step === 0 && code === 220) {
              send(`EHLO email2verify.com`);
              step = 1;
            } else if (step === 1 && code === 250) {
              send(`MAIL FROM:<verify@email2verify.com>`);
              step = 2;
            } else if (step === 2 && code === 250) {
              setTimeout(
                () => {
                  send(`RCPT TO:<${email}>`);
                  step = 3;
                },
                Math.random() * 1000 + 1000,
              );
            } else if (step === 3) {
              results.smtp = true;
              if (code === 250 || code === 251 || response.includes("2.1.5")) {
                results.mailboxExists = true;
              } else if (
                code === 550 ||
                code === 551 ||
                code === 554 ||
                response.includes("5.1.1")
              ) {
                results.mailboxExists = false;
              } else if (code >= 400 && code < 500) {
                console.log(`SMTP Greylist for ${email}: ${response}`);
                results.mailboxExists = null;
              }
              send("QUIT");
              socket.end();
              resolve(true);
            }
          });

          socket.on("connect", () => {
            console.log(`SMTP Connected to ${smtpHost} for ${email}`);
            results.smtp = true;
          });

          socket.on("error", (err) => {
            console.error(
              `SMTP Error for ${email} at ${smtpHost}:`,
              err.message,
            );
            results.smtp = false;
            clearTimeout(timeout);
            reject(err);
          });

          socket.on("timeout", () => {
            console.error(`SMTP Timeout for ${email} at ${smtpHost}`);
            results.smtp = false;
            socket.destroy();
            reject(new Error("SMTP connection timeout"));
          });

          socket.on("end", () => {
            clearTimeout(timeout);
            resolve(true);
          });
        });
      } catch (err) {
        // Network restrictions often block port 25 in cloud environments
        console.warn(
          `Direct SMTP failed for ${email}: ${(err as Error).message}`,
        );
        results.smtp = false;
        results.mailboxExists = false;
        return { ...results, deliverable: false };
      }
    }
  }

  // 5. Domain age (placeholder for future WHOIS integration)
  results.domainAge = await getDomainAge(domain);

  // Deliverable determination
  // Now includes mailbox existence check if available
  const deliverable =
    results.syntax &&
    !results.disposable &&
    results.domain &&
    results.mx &&
    results.smtp &&
    results.mailboxExists !== false;

  return { ...results, deliverable, catchAll: results.catchAll };
}

// --- Background Job Processor ---
let bulkJobProcessorRunning = false;
let bulkJobProcessorRequested = false;

// Recover pending work on startup and wake when a job is submitted. Do not
// query PostgreSQL on a recurring timer while the queue is idle.
function startJobProcessor() {
  if (bulkJobProcessorRunning) {
    bulkJobProcessorRequested = true;
    return;
  }

  bulkJobProcessorRunning = true;
  void (async () => {
    try {
      const pendingJobs = await storage.getPendingBulkJobs();
      for (const job of pendingJobs) {
        await storage.updateBulkJobStatus(job.id, "processing", 0);

        try {
          // Fetch job data
          const jobData = await storage.getBulkJob(job.id);
          if (!jobData || !jobData.csvData) {
            console.error(`No CSV data for job ${job.id}`);
            await storage.updateBulkJobStatus(job.id, "failed");
            continue;
          }

          // Parse CSV
          const csvContent = Buffer.from(jobData.csvData, "base64").toString(
            "utf-8",
          );
          const lines = csvContent.split("\n").filter((line) => line.trim());
          const emails = lines.slice(1).filter((line) => line.includes("@")); // Skip header

          // Enforce tier-based bulk limits
          let maxEmails = 10;
          const user = jobData.userId
            ? await storage.getUser(jobData.userId)
            : null;
          if (user) {
            if (user.tier === "starter" || user.tier === "onetime") maxEmails = 100;
            else if (user.tier === "pro") maxEmails = 1000;
            else if (user.tier === "ultra") maxEmails = 10000;
          }

          const processEmails = emails.slice(0, maxEmails);
          const results: any[] = [];
          let deliverableYes = 0;
          let deliverableNo = 0;
          let deliverableMaybe = 0;

          // Process each email
          for (let i = 0; i < processEmails.length; i++) {
            const email = emails[i].trim();
            if (!email) continue;

            try {
              const verificationResult = await verifyEmail(email);
              results.push({
                email,
                deliverable: verificationResult.deliverable,
                mailboxExists: verificationResult.mailboxExists,
                catchAll: verificationResult.catchAll || null,
                syntax: verificationResult.syntax,
                disposable: verificationResult.disposable,
                domain: verificationResult.domain,
                mx: verificationResult.mx,
                smtp: verificationResult.smtp,
                smtpProvider: verificationResult.smtpProvider || "Unknown",
                mxRecords: verificationResult.mxRecords.join("; "),
                domainAge: verificationResult.domainAge || "N/A",
              });

              // Track deliverability stats
              if (verificationResult.deliverable === true) {
                deliverableYes++;
              } else if (verificationResult.deliverable === false) {
                deliverableNo++;
              } else {
                deliverableMaybe++;
              }

              // Save individual verification
              await storage.createVerification({
                userId: jobData.userId,
                email,
                isValid: verificationResult.deliverable,
                checks: {
                  syntax: verificationResult.syntax,
                  disposable: verificationResult.disposable,
                  domain: verificationResult.domain,
                  mx: verificationResult.mx,
                  smtp: verificationResult.smtp,
                  mailboxExists: verificationResult.mailboxExists,
                  catchAll: verificationResult.catchAll || null,
                },
                score: 0, // No longer using score
              });

              // The UI refreshes every few seconds, so persist progress in
              // batches instead of writing once for every email.
              if ((i + 1) % 5 === 0 || i === processEmails.length - 1) {
                await storage.updateBulkJobStatus(job.id, "processing", i + 1);
              }

              // Small delay to avoid overwhelming DNS/SMTP servers
              await new Promise((r) => setTimeout(r, 100));
            } catch (err) {
              console.error(`Error verifying ${email}:`, err);
              results.push({
                email,
                deliverable: false,
                syntax: false,
                disposable: false,
                domain: false,
                mx: false,
                smtp: false,
                smtpProvider: "Error",
                mxRecords: "",
                domainAge: "N/A",
              });
              deliverableNo++;
            }
          }

          // Generate results CSV
          const resultsCsv = [
            "Email,Deliverable,Mailbox Exists,Catch-all,Syntax,Disposable,Domain,MX,SMTP,SMTP Provider,MX Records,Domain Age",
            ...results.map(
              (r) =>
                `${r.email},${r.deliverable},${r.mailboxExists === null ? "Unknown" : r.mailboxExists},${r.deliverable === false ? "-" : r.catchAll === true ? "Yes" : r.catchAll === false ? "No" : "Unknown"},${r.syntax},${!r.disposable},${r.domain},${r.mx},${r.smtp},${r.smtpProvider},"${r.mxRecords}",${r.domainAge}`,
            ),
          ].join("\n");

          // For MVP, store as base64 in database
          // In production, upload to S3/cloud storage
          const resultsBase64 = Buffer.from(resultsCsv).toString("base64");
          const resultUrl = `data:text/csv;base64,${resultsBase64}`;

          await storage.updateBulkJobStatus(
            job.id,
            "completed",
            job.totalEmails,
            resultUrl,
            { deliverableYes, deliverableNo, deliverableMaybe },
          );

          // Deduct credits
          if (jobData.userId) {
            const user = await storage.getUser(jobData.userId);
            if (user && typeof user.credits === "number") {
              await storage.updateUserCredits(
                user.id,
                (user.credits as number) - job.totalEmails,
              );
            }
          }

          console.log(`Job ${job.id} completed successfully`);
        } catch (err) {
          console.error(`Job ${job.id} processing error:`, err);
          await storage.updateBulkJobStatus(job.id, "failed");
        }
      }
    } catch (err) {
      console.error("Job processor error:", err);
    } finally {
      bulkJobProcessorRunning = false;
      if (bulkJobProcessorRequested) {
        bulkJobProcessorRequested = false;
        startJobProcessor();
      }
    }
  })();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  // Start background jobs
  startJobProcessor();

  // Auth: Sync Firebase User
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const { idToken, email } = api.auth.login.input.parse(req.body);

      let user = await storage.getUserByEmail(email);
      if (!user) {
        const firebaseUid = "mock_" + crypto.randomBytes(8).toString("hex");
        const apiKey = "sk_" + crypto.randomBytes(16).toString("hex");

        user = await storage.createUser({
          email,
          firebaseUid,
          apiKey,
        } as any);
      }

      // Auto-assign onetime tier for specific invited users (only on first login)
      const ONETIME_EMAILS = ["casey@pbjmarketing.com", "ethan@pbjmarketing.com"];
      if (ONETIME_EMAILS.includes(user.email.toLowerCase()) && user.tier !== "onetime") {
        user = await storage.updateUserTier(user.id, "onetime");
        console.log(`Auto-assigned onetime tier to ${user.email}`);
      }

      // Set session
      (req.session as any).userId = user.id;
      res.json(user);
    } catch (err) {
      console.error("Login error:", err);
      res.status(400).json({ message: "Invalid request" });
    }
  });

  app.get(api.auth.me.path, async (req, res) => {
    try {
      const userId = (req.session as any).userId;
      if (userId) {
        const user = await storage.getUser(userId);
        if (user) return res.json(user);
      }

      const apiKey = req.headers["x-api-key"] as string;
      if (apiKey) {
        const user = await storage.getUserByApiKey(apiKey);
        if (user) return res.json(user);
      }
      res.status(401).json({ message: "Unauthorized" });
    } catch (err) {
      console.error("Auth me error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.auth.apiKey.path, async (req, res) => {
    try {
      const userId = (req.session as any).userId;

      if (!userId) {
        return res
          .status(401)
          .json({ message: "Unauthorized - Please log in first" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      const apiKey = "sk_" + crypto.randomBytes(16).toString("hex");
      await storage.updateUserApiKey(userId, apiKey);
      res.json({ apiKey });
    } catch (err) {
      console.error("API key generation error:", err);
      res.status(500).json({ message: "Failed to generate API key" });
    }
  });

  // Verify Single
  // Verify Single
  app.post(api.verify.single.path, async (req, res) => {
    try {
      const { email } = api.verify.single.input.parse(req.body);

      // Auth check
      let user = null;
      const userIdFromSession = (req.session as any).userId;
      if (userIdFromSession) {
        user = await storage.getUser(userIdFromSession);
      } else {
        const apiKey = req.headers["x-api-key"] as string;
        if (apiKey) {
          user = await storage.getUserByApiKey(apiKey);
          if (!user) {
            return res.status(401).json({ message: "Invalid API key" });
          }
        }
      }

      // Guest access with rate limiting
      const isGuest = !user;
      const userId = user?.id || null;

      if (isGuest) {
        // Get client IP (handles proxies/load balancers)
        const ip =
          (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
          (req.headers["x-real-ip"] as string) ||
          req.socket.remoteAddress ||
          "unknown";

        const rateLimit = checkGuestRateLimit(ip);

        if (!rateLimit.allowed) {
          return res.status(429).json({
            message:
              "Daily limit reached (5 verifications per day for guests). Please sign up for more free checks.",
            dailyLimit: 5,
            remaining: 0,
          });
        }

        console.log(
          `Guest request from IP ${ip}: ${rateLimit.remaining} remaining`,
        );
      }

      // Check credits for authenticated users
      if (!isGuest && user && user.credits <= 0) {
        return res.status(402).json({
          message: "Insufficient credits. Please purchase more credits.",
        });
      }

      // Verify with detailed error logging
      let result;
      try {
        result = await verifyEmail(email);
      } catch (err: any) {
        console.error("Verification logic error:", err);
        return res.status(500).json({
          message: `Verification failed: ${err.message}`,
        });
      }

      // Save verification (userId can be null for guests)
      await storage.createVerification({
        userId,
        email,
        isValid: !!result.deliverable,
        checks: {
          syntax: !!result.syntax,
          disposable: !!result.disposable,
          domain: !!result.domain,
          mx: !!result.mx,
          smtp: !!result.smtp,
          mailboxExists: result.mailboxExists,
          catchAll: result.catchAll,
        },
        score: 0,
      } as any);

      // Deduct credit for authenticated users OR increment guest usage
      let creditsRemainingValue = 0;
      let guestRemaining = 0;

      if (isGuest) {
        const ip =
          (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
          (req.headers["x-real-ip"] as string) ||
          req.socket.remoteAddress ||
          "unknown";
        incrementGuestUsage(ip);
        const rateLimit = checkGuestRateLimit(ip);
        guestRemaining = rateLimit.remaining;
      } else if (user && typeof user.credits === "number") {
        const updatedUser = await storage.updateUserCredits(
          user.id,
          user.credits - 1,
        );
        creditsRemainingValue = updatedUser.credits;
      }

      res.json({
        email,
        deliverable: result.deliverable,
        mailboxExists: result.mailboxExists,
        catchAll: result.catchAll,
        checks: {
          syntax: result.syntax,
          disposable: result.disposable,
          domain: result.domain,
          mx: result.mx,
          smtp: result.smtp,
          mailboxExists: result.mailboxExists,
          catchAll: result.catchAll,
        },
        mxRecords: result.mxRecords,
        smtpProvider: result.smtpProvider,
        domainAge: result.domainAge,
        creditsRemaining: isGuest ? guestRemaining : creditsRemainingValue,
        isGuest: isGuest,
        ...(isGuest && { dailyLimit: 5 }), // Show limit to guests
      });
    } catch (err) {
      console.error("Single verify endpoint error:", err);
      res.status(400).json({ message: "Error verifying email" });
    }
  });

  // Verify Bulk
  app.get(`${api.verify.bulk.path}/:id`, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const job = await storage.getBulkJobStatus(id);
      if (!job) return res.status(404).json({ message: "Job not found" });
      res.json(job);
    } catch (err) {
      console.error("Get bulk job error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.verify.bulk.path, async (req, res) => {
    try {
      const { csvBase64 } = api.verify.bulk.input.parse(req.body);

      let user = null;
      const userIdFromSession = (req.session as any).userId;
      if (userIdFromSession) {
        user = await storage.getUser(userIdFromSession);
      } else {
        const apiKey = req.headers["x-api-key"] as string;
        if (apiKey) {
          user = await storage.getUserByApiKey(apiKey);
        }
      }

      if (!user) return res.status(401).json({ message: "Unauthorized" });
      const userId = user.id;

      const csvContent = Buffer.from(csvBase64, "base64").toString("utf-8");
      const emailCount = csvContent
        .split("\n")
        .filter((line) => line.trim().includes("@")).length;

      let maxEmails = 10;
      if (user.tier === "starter" || user.tier === "onetime") maxEmails = 100;
      else if (user.tier === "pro") maxEmails = 1000;
      else if (user.tier === "ultra") maxEmails = 10000;

      if (emailCount > maxEmails) {
        return res.status(403).json({
          message: `${user.tier.charAt(0).toUpperCase() + user.tier.slice(1)} tier is limited to ${maxEmails} emails per bulk job. Please upgrade for more.`,
        });
      }

      if (
        user.credits !== null &&
        user.credits < emailCount &&
        user.tier === "free"
      ) {
        return res
          .status(402)
          .json({ message: "Insufficient credits for this bulk job" });
      }

      // Create Job with CSV data stored
      const job = await storage.createBulkJob({
        userId,
        totalEmails: emailCount,
        status: "pending",
        csvData: csvBase64, // Store the CSV data
      } as any);

      startJobProcessor();
      res.json({ jobId: job.id, estimatedTime: Math.ceil(emailCount * 0.5) });
    } catch (err) {
      console.error("Bulk verify error:", err);
      res.status(400).json({ message: "Invalid CSV or request" });
    }
  });

  app.get(api.jobs.list.path, async (req, res) => {
    const userId = (req.session as any).userId || 1; // TODO: Real auth
    const jobs = await storage.getBulkJobsByUserId(userId);
    res.json(jobs);
  });

  app.post(api.user.upgrade.path, async (req, res) => {
    try {
      if (!process.env.DODO_PAYMENTS_API_KEY) {
        console.error("DODO_PAYMENTS_API_KEY not configured");
        return res
          .status(500)
          .json({ message: "Payment system not configured" });
      }

      const userId = (req.session as any).userId;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      const { tier } = api.user.upgrade.input.parse(req.body);
      const productConfig = DODO_PRODUCT_IDS[tier];
      if (!productConfig) {
        return res.status(400).json({ message: "Invalid tier" });
      }

      const host = req.get("host") || "";
      const protocol = host.includes("localhost") ? "http" : "https";
      const returnUrl = `${protocol}://${host}/dashboard?payment=success`;

      const session = await dodoClient.checkoutSessions.create({
        product_cart: [{ product_id: productConfig.productId, quantity: 1 }],
        customer: {
          email: user.email,
          name: user.email.split("@")[0],
        },
        return_url: returnUrl,
        metadata: {
          userId: String(user.id),
          tier: tier,
        },
      });

      console.log("Dodo checkout session created:", session.session_id);
      res.json({ checkoutUrl: session.checkout_url });
    } catch (err) {
      console.error("Upgrade error:", err);
      res.status(500).json({ message: "Failed to create checkout session" });
    }
  });

  app.post("/dodo/webhook", async (req: Request, res: Response) => {
    try {
      const webhookKey = process.env.DODO_PAYMENTS_WEBHOOK_KEY;
      if (!webhookKey) {
        console.error("Webhook key not configured");
        return res.status(500).json({ message: "Webhook key not configured" });
      }

      const signature = req.headers["webhook-signature"] as string;
      const webhookId = req.headers["webhook-id"] as string;
      const webhookTimestamp = req.headers["webhook-timestamp"] as string;

      if (!signature || !webhookId || !webhookTimestamp) {
        console.error("Missing webhook headers");
        return res.status(400).json({ message: "Missing webhook headers" });
      }

      const rawBody = (req as any).rawBody;
      if (!rawBody) {
        console.error("Missing raw body");
        return res.status(400).json({ message: "Missing raw body" });
      }

      const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody.toString()}`;

      let secretBytes: Buffer;
      if (webhookKey.startsWith("whsec_")) {
        secretBytes = Buffer.from(webhookKey.slice(6), "base64");
      } else {
        secretBytes = Buffer.from(webhookKey, "base64");
      }

      const expectedSignature = crypto
        .createHmac("sha256", secretBytes)
        .update(signedContent)
        .digest("base64");

      const signatures = signature.split(" ");
      const isValid = signatures.some((sig) => {
        const parts = sig.split(",");
        if (parts.length !== 2) return false;
        const [version, hash] = parts;
        return version === "v1" && hash === expectedSignature;
      });

      if (!isValid) {
        console.error(
          "Invalid webhook signature. Expected:",
          expectedSignature,
          "Got signatures:",
          signatures,
        );
        return res.status(401).json({ message: "Invalid signature" });
      }

      const event = JSON.parse(rawBody.toString());
      console.log("Dodo webhook event received:", event.type, event);

      if (
        event.type === "subscription.active" ||
        event.type === "subscription.renewed" ||
        event.type === "subscription.created"
      ) {
        const subscription = event.data;
        const subscriptionId = subscription.subscription_id;
        const customerId = subscription.customer?.customer_id || subscription.customer_id;
        const productId = subscription.product_id;

        const tier = getTierFromProductId(productId);
        if (!tier) {
          console.error("Unknown product ID:", productId);
          return res.status(200).json({ received: true });
        }

        let user = await storage.getUserByDodoSubscriptionId(subscriptionId);
        if (!user && customerId) {
          user = await storage.getUserByDodoCustomerId(customerId);
        }

        if (!user && (subscription.customer?.email || subscription.customer_email)) {
          user = await storage.getUserByEmail(subscription.customer?.email || subscription.customer_email);
        }

        if (user) {
          const customerIdToStore = customerId || user.dodoCustomerId || null;
          if (customerIdToStore) {
            await storage.updateUserDodoInfo(
              user.id,
              customerIdToStore,
              subscriptionId,
            );
          } else if (subscriptionId) {
            await storage.updateUserDodoSubscriptionId(user.id, subscriptionId);
          }
          await storage.updateUserTier(user.id, tier);
          console.log(
            `Updated user ${user.id} to tier ${tier} with subscription ${subscriptionId}`,
          );
        } else {
          console.error(
            "Could not find user for subscription:",
            subscriptionId,
          );
        }
      } else if (event.type === "payment.succeeded" || event.type === "order.succeeded") {
        const eventData = event.data;
        const paymentId = eventData.payment_id;

        console.log(`Processing ${event.type}: paymentId=${paymentId}`);
        console.log(`Event data keys: ${JSON.stringify(Object.keys(eventData))}`);
        console.log(`Metadata: ${JSON.stringify(eventData.metadata)}`);
        console.log(`Product: ${JSON.stringify(eventData.product)}`);
        console.log(`Customer: ${JSON.stringify(eventData.customer)}`);

        // Strategy 1: Use metadata from checkout session (most reliable)
        const metadata = eventData.metadata;
        if (metadata && metadata.userId && metadata.tier) {
          const userId = parseInt(metadata.userId);
          const tier = metadata.tier;
          console.log(`Found metadata: userId=${userId}, tier=${tier}`);

          const user = await storage.getUser(userId);
          if (user) {
            await storage.updateUserTier(user.id, tier);
            console.log(`Successfully added credits to user ${user.id} via metadata, tier=${tier}`);
          } else {
            console.error(`User not found by metadata userId=${userId}`);
          }
        } else {
          // Strategy 2: Use product.id or product_id from event data
          const productId = eventData.product?.id || eventData.product_id;
          const customerEmail = eventData.customer?.email;
          console.log(`No metadata, trying productId=${productId}, email=${customerEmail}`);

          const tier = getTierFromProductId(productId);
          if (tier) {
            let user = customerEmail ? await storage.getUserByEmail(customerEmail) : null;
            if (user) {
              await storage.updateUserTier(user.id, tier);
              console.log(`Added credits to user ${user.id} via product lookup, tier=${tier}`);
            } else {
              console.error(`Could not find user for payment: email=${customerEmail}`);
            }
          } else {
            console.log(`Unknown product_id=${productId}, skipping credit addition`);
          }
        }
      } else if (
        event.type === "subscription.on_hold" ||
        event.type === "subscription.failed"
      ) {
        const subscription = event.data;
        const subscriptionId = subscription.subscription_id;

        const user = await storage.getUserByDodoSubscriptionId(subscriptionId);
        if (user) {
          await storage.updateUserTier(user.id, "free");
          console.log(
            `Downgraded user ${user.id} to free due to ${event.type}`,
          );
        }
      } else if (event.type === "payment.failed") {
        console.log("Payment failed:", event.data?.payment_id);
      }

      res.status(200).json({ received: true });
    } catch (err) {
      console.error("Webhook error:", err);
      res.status(500).json({ message: "Webhook processing error" });
    }
  });

  return httpServer;
}
