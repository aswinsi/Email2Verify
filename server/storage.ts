import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import {
  users,
  verifications,
  bulkJobs,
  apiUsage,
  disposableDomains,
  type User,
  type Verification,
  type BulkJob,
  type ApiUsage,
  type InsertUser,
  type InsertVerification,
  type InsertBulkJob,
} from "@shared/schema";

export interface IStorage {
  // User
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByFirebaseUid(uid: string): Promise<User | undefined>;
  getUserByApiKey(apiKey: string): Promise<User | undefined>;
  getUserByDodoCustomerId(dodoCustomerId: string): Promise<User | undefined>;
  getUserByDodoSubscriptionId(
    dodoSubscriptionId: string,
  ): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserCredits(id: number, credits: number): Promise<User>;
  updateUserTier(id: number, tier: string): Promise<User>;
  updateUserApiKey(id: number, apiKey: string): Promise<User>;
  updateUserDodoInfo(
    id: number,
    dodoCustomerId: string,
    dodoSubscriptionId?: string,
  ): Promise<User>;
  updateUserDodoSubscriptionId(
    id: number,
    dodoSubscriptionId: string,
  ): Promise<User>;

  // Verifications
  createVerification(verification: InsertVerification): Promise<Verification>;
  getVerificationsByUserId(
    userId: number,
    limit?: number,
  ): Promise<Verification[]>;

  // Bulk Jobs
  createBulkJob(job: InsertBulkJob): Promise<BulkJob>;
  getBulkJob(id: number): Promise<BulkJob | undefined>;
  getBulkJobStatus(id: number): Promise<BulkJobStatus | undefined>;
  getBulkJobsByUserId(userId: number): Promise<BulkJob[]>;
  updateBulkJobStatus(
    id: number,
    status: string,
    processed?: number,
    resultUrl?: string,
    stats?: {
      deliverableYes?: number;
      deliverableNo?: number;
      deliverableMaybe?: number;
    },
  ): Promise<BulkJob>;
  getPendingBulkJobs(): Promise<BulkJob[]>;

  // API Usage
  logApiUsage(
    userId: number,
    endpoint: string,
    credits: number,
  ): Promise<ApiUsage>;

  // Disposable Domains
  checkDisposableDomain(domain: string): Promise<boolean>;
}

export type BulkJobStatus = Pick<
  BulkJob,
  | "id"
  | "totalEmails"
  | "processed"
  | "status"
  | "resultUrl"
  | "deliverableYes"
  | "deliverableNo"
  | "deliverableMaybe"
>;

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserByFirebaseUid(uid: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.firebaseUid, uid));
    return user;
  }

  async getUserByApiKey(apiKey: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.apiKey, apiKey));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserCredits(id: number, credits: number): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ credits })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserTier(id: number, tier: string): Promise<User> {
    const tierCredits: Record<string, number> = {
      starter: 20000,
      onetime: 20000,
      pro: 100000,
      ultra: 1000000,
    };

    const user = await this.getUser(id);
    if (!user) throw new Error("User not found");

    let newCredits = tierCredits[tier] ?? 100;

    // For starter (pay-as-you-go) and onetime, add credits to existing balance
    if (tier === "starter") {
      newCredits = (user.credits || 0) + tierCredits.starter;
    } else if (tier === "onetime") {
      newCredits = (user.credits || 0) + tierCredits.onetime;
    }

    const [updatedUser] = await db
      .update(users)
      .set({
        // Keep existing tier if starter is PAYG; store "onetime" as its own tier
        tier: tier === "starter" ? user.tier : tier,
        credits: newCredits,
      } as any)
      .where(eq(users.id, id))
      .returning();

    return updatedUser;
  }

  async updateUserApiKey(id: number, apiKey: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ apiKey })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getUserByDodoCustomerId(
    dodoCustomerId: string,
  ): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.dodoCustomerId, dodoCustomerId));
    return user;
  }

  async getUserByDodoSubscriptionId(
    dodoSubscriptionId: string,
  ): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.dodoSubscriptionId, dodoSubscriptionId));
    return user;
  }

  async updateUserDodoInfo(
    id: number,
    dodoCustomerId: string,
    dodoSubscriptionId?: string,
  ): Promise<User> {
    const updates: any = { dodoCustomerId };
    if (dodoSubscriptionId) updates.dodoSubscriptionId = dodoSubscriptionId;
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserDodoSubscriptionId(
    id: number,
    dodoSubscriptionId: string,
  ): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ dodoSubscriptionId })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async createVerification(verification: any): Promise<Verification> {
    const [v] = await db.insert(verifications).values(verification).returning();
    return v;
  }

  async getVerificationsByUserId(
    userId: number,
    limit = 10,
  ): Promise<Verification[]> {
    return db
      .select()
      .from(verifications)
      .where(eq(verifications.userId, userId))
      .orderBy(desc(verifications.createdAt))
      .limit(limit);
  }

  async createBulkJob(job: InsertBulkJob): Promise<BulkJob> {
    const [j] = await db.insert(bulkJobs).values(job).returning();
    return j;
  }

  async getBulkJob(id: number): Promise<BulkJob | undefined> {
    const [job] = await db.select().from(bulkJobs).where(eq(bulkJobs.id, id));
    return job;
  }

  async getBulkJobStatus(id: number): Promise<BulkJobStatus | undefined> {
    const [job] = await db
      .select({
        id: bulkJobs.id,
        totalEmails: bulkJobs.totalEmails,
        processed: bulkJobs.processed,
        status: bulkJobs.status,
        resultUrl: bulkJobs.resultUrl,
        deliverableYes: bulkJobs.deliverableYes,
        deliverableNo: bulkJobs.deliverableNo,
        deliverableMaybe: bulkJobs.deliverableMaybe,
      })
      .from(bulkJobs)
      .where(eq(bulkJobs.id, id));
    return job;
  }

  async getBulkJobsByUserId(userId: number): Promise<BulkJob[]> {
    return db
      .select()
      .from(bulkJobs)
      .where(eq(bulkJobs.userId, userId))
      .orderBy(desc(bulkJobs.createdAt));
  }

  async updateBulkJobStatus(
    id: number,
    status: string,
    processed?: number,
    resultUrl?: string,
    stats?: {
      deliverableYes?: number;
      deliverableNo?: number;
      deliverableMaybe?: number;
    },
  ): Promise<BulkJob> {
    const updates: Partial<BulkJob> = { status };
    if (processed !== undefined) updates.processed = processed;
    if (resultUrl !== undefined) updates.resultUrl = resultUrl;
    if (stats?.deliverableYes !== undefined)
      updates.deliverableYes = stats.deliverableYes;
    if (stats?.deliverableNo !== undefined)
      updates.deliverableNo = stats.deliverableNo;
    if (stats?.deliverableMaybe !== undefined)
      updates.deliverableMaybe = stats.deliverableMaybe;

    const [job] = await db
      .update(bulkJobs)
      .set(updates)
      .where(eq(bulkJobs.id, id))
      .returning();
    return job;
  }

  async getPendingBulkJobs(): Promise<BulkJob[]> {
    return db.select().from(bulkJobs).where(eq(bulkJobs.status, "pending"));
  }

  async logApiUsage(
    userId: number,
    endpoint: string,
    credits: number,
  ): Promise<ApiUsage> {
    const [usage] = await db
      .insert(apiUsage)
      .values({ userId, endpoint, creditsUsed: credits })
      .returning();
    return usage;
  }

  async checkDisposableDomain(domain: string): Promise<boolean> {
    const [result] = await db
      .select()
      .from(disposableDomains)
      .where(eq(disposableDomains.domain, domain));
    return !!result;
  }
}

export const storage = new DatabaseStorage();
