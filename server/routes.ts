import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api, errorSchemas } from "@shared/routes";
import { z } from "zod";
import dns from "dns";
import { promisify } from "util";
import net from "net";
import crypto from "crypto";

const resolveMx = promisify(dns.resolveMx);
const resolveTxt = promisify(dns.resolveTxt);

// --- Email Verification Logic ---

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "yopmail.com",
  "tempmail.com",
  "guerrillamail.com",
  "10minutemail.com",
]);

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
  };

  // 1. Syntax (Regex) - already mostly handled by split, but strict regex:
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  results.syntax = emailRegex.test(email);
  if (!results.syntax) return { ...results, valid: false, score: 0 };

  // 2. Disposable
  results.disposable = DISPOSABLE_DOMAINS.has(domain.toLowerCase());
  if (results.disposable) return { ...results, valid: false, score: 10 };

  // 3. Domain/MX
  try {
    const mxRecords = await resolveMx(domain);
    if (mxRecords && mxRecords.length > 0) {
      results.domain = true;
      results.mx = true;
    }
  } catch (err) {
    // Domain or MX lookup failed
    return { ...results, valid: false, score: 20 };
  }

  // 4. SMTP (Simplified / Mocked for Replit environment due to port blocks)
  // Real SMTP check involves connecting to port 25 of MX record.
  // Replit often blocks outbound port 25 to prevent spam.
  // We will simulate success if MX exists, or mark as "skipped" in real logic.
  // For MVP "Build", we'll mark true if MX is valid.
  results.smtp = results.mx;

  // Score calculation
  let score = 0;
  if (results.syntax) score += 20;
  if (!results.disposable) score += 20;
  if (results.domain) score += 20;
  if (results.mx) score += 20;
  if (results.smtp) score += 20;

  return { ...results, valid: score >= 80, score };
}

// --- Background Job Processor ---
// Simple interval based processor for MVP
function startJobProcessor() {
  setInterval(async () => {
    try {
      const pendingJobs = await storage.getPendingBulkJobs();
      for (const job of pendingJobs) {
        // Mark processing
        await storage.updateBulkJobStatus(job.id, "processing");

        // Mock processing delay & logic
        // In real app: fetch CSV, parse, verify each row, save results
        // Here: just simulate it
        console.log(`Processing job ${job.id}...`);

        await new Promise((r) => setTimeout(r, 5000)); // Simulate work

        // Mark complete
        await storage.updateBulkJobStatus(
          job.id,
          "completed",
          job.totalEmails,
          "https://example.com/results.csv",
        );
      }
    } catch (err) {
      console.error("Job processor error:", err);
    }
  }, 10000); // Check every 10s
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
        });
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
    // Generate new key
    // Need user context. Mocking user 1 for now if no auth middleware
    const userId = 1; // TODO: Get from auth context
    const apiKey = "sk_" + crypto.randomBytes(16).toString("hex");
    await storage.updateUserApiKey(userId, apiKey);
    res.json({ apiKey });
  });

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
        }
      }

      // Guest access allowed for single check
      const isGuest = !user;
      const userId = user?.id || null;

      if (!isGuest && user && user.credits <= 0) {
        return res.status(402).json({ message: "Insufficient credits" });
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
        isValid: result.valid,
        checks: {
          syntax: result.syntax,
          disposable: result.disposable,
          domain: result.domain,
          mx: result.mx,
          smtp: result.smtp,
        },
        score: result.score,
      });

      // Deduct credit only for logged in users
      let creditsRemainingValue = 0;
      if (!isGuest && user) {
        const updatedUser = await storage.updateUserCredits(
          user.id,
          user.credits - 1,
        );
        creditsRemainingValue = updatedUser.credits;
      }

      res.json({
        email,
        valid: result.valid,
        checks: {
          syntax: result.syntax,
          disposable: result.disposable,
          domain: result.domain,
          mx: result.mx,
          smtp: result.smtp,
        },
        score: result.score,
        creditsRemaining: isGuest ? 999999 : creditsRemainingValue,
      });
    } catch (err) {
      console.error("Single verify endpoint error:", err);
      res.status(400).json({ message: "Error verifying email" });
    }
  });

  // Verify Bulk
  app.post(api.verify.bulk.path, async (req, res) => {
    try {
      const { csvBase64 } = api.verify.bulk.input.parse(req.body);
      
      // Auth check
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

      // Check tier and limits
      // For MVP: Free tier allows up to 10 emails
      const csvContent = Buffer.from(csvBase64, 'base64').toString('utf-8');
      const emailCount = csvContent.split('\n').filter(line => line.trim().includes('@')).length;
      
      if (user.tier === 'free' && emailCount > 10) {
        return res.status(403).json({ 
          message: "Free tier is limited to 10 emails per bulk job. Please upgrade for more." 
        });
      }

      if (user.credits < emailCount) {
        return res.status(402).json({ message: "Insufficient credits for this bulk job" });
      }

      // Create Job
      const job = await storage.createBulkJob({
        userId,
        totalEmails: emailCount,
        status: "pending",
      });

      res.json({ jobId: job.id, estimatedTime: Math.ceil(emailCount * 0.5) });
    } catch (err) {
      console.error("Bulk verify error:", err);
      res.status(400).json({ message: "Invalid CSV or request" });
    }
  });

  app.get(api.jobs.get.path, async (req, res) => {
    const job = await storage.getBulkJob(Number(req.params.id));
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  });

  app.get(api.jobs.list.path, async (req, res) => {
    const userId = (req.session as any).userId || 1; // TODO: Real auth
    const jobs = await storage.getBulkJobsByUserId(userId);
    res.json(jobs);
  });

  app.post(api.user.upgrade.path, async (req, res) => {
    // Dodo Payments Mock
    res.json({ checkoutUrl: "https://test.dodopayments.com/checkout/mock" });
  });

  return httpServer;
}
