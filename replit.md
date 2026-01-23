# Email2Verify

## Overview

Email2Verify is a self-hosted email verification SaaS platform that provides single and bulk email verification capabilities. The application validates email addresses through multiple verification layers including syntax validation, disposable domain detection, DNS checks (MX records, SPF), and SMTP verification. It features user authentication via Firebase, a credit-based usage system, and tiered pricing plans.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter for client-side routing with protected route wrappers
- **State Management**: TanStack React Query for server state management and caching
- **Styling**: Tailwind CSS with CSS variables for theming, shadcn/ui component library (New York style)
- **Animations**: Framer Motion for UI transitions
- **Build Tool**: Vite with custom path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Framework**: Express.js 5 with TypeScript
- **API Design**: Type-safe API contracts defined in `shared/routes.ts` using Zod schemas
- **Server Pattern**: Single HTTP server serving both API routes and static frontend assets
- **Development**: Hot module replacement via Vite middleware in development mode

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all database table definitions
- **Migrations**: Drizzle Kit for database migrations (`drizzle-kit push`)
- **Storage Pattern**: Repository pattern implemented in `server/storage.ts` with a `DatabaseStorage` class

### Authentication
- **Provider**: Firebase Authentication with Google Sign-In
- **Flow**: Client obtains Firebase ID token, server validates and creates/retrieves user session
- **Session Management**: Server-side session handling with connect-pg-simple for PostgreSQL session storage

### Email Verification Engine
Multi-layer verification approach:
1. Syntax validation (regex pattern matching)
2. Disposable domain detection (72,000+ domains stored in `disposable_domains` database table, updatable via `scripts/import_domains.cjs`)
3. DNS checks (domain A record, MX records, SPF records)
4. SMTP verification (via external microservice or direct connection)
5. Mailbox existence check

### Bulk Job Stats
Bulk verification jobs track deliverability statistics:
- `deliverableYes`: Count of emails that passed all checks
- `deliverableNo`: Count of emails that definitively failed (syntax, disposable, domain, MX, SMTP failures)
- `deliverableMaybe`: Count of emails with uncertain status (SMTP greylisting only)

Stats are displayed in:
- Bulk Verification page: Visual cards near download button showing counts and percentages
- Dashboard: Table columns showing Deliverable/Undeliverable/Unknown with counts and percentages

### SMTP Verification Architecture
Port 25 (SMTP) is blocked in Replit's production environment. To enable mailbox verification in production:

1. **External SMTP Service** (`smtp-service/`): Standalone Node.js microservice deployable on a VPS with port 25 access
2. **Environment Variables**:
   - `SMTP_SERVICE_URL`: URL of the deployed SMTP service (e.g., `https://smtp.yourdomain.com`)
   - `SMTP_SERVICE_SECRET`: Shared secret for authentication
3. **Fallback Behavior**: If no external service is configured, falls back to direct SMTP (works in dev, fails silently in prod)

### Shared Code Structure
- `shared/schema.ts`: Database schema definitions and Zod validation schemas
- `shared/routes.ts`: API endpoint contracts with request/response type definitions
- Type safety enforced across frontend and backend through shared types

## External Dependencies

### Authentication
- **Firebase Auth**: Google Sign-In provider for user authentication
- Environment variables: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`

### Database
- **PostgreSQL**: Primary data store
- Environment variable: `DATABASE_URL`
- Uses `pg` driver with Drizzle ORM

### Payment Processing
- **Dodo Payments**: Subscription billing integration (live mode)
- Pricing tiers: Free (100 credits), Starter ($29/mo, unlimited), Pro ($49/mo, unlimited), Ultra ($99/mo, unlimited)
- Product IDs: Starter (pdt_0NWmcZBsliFbLflIUgX12), Pro (pdt_0NWmciEo68YL1CoDJso7y), Ultra (pdt_0NWmd1WjJFUPcJ6Hyqfap)
- Webhook endpoint: POST /dodo/webhook with signature verification
- Environment variables: `DODO_PAYMENTS_API_KEY`, `DODO_PAYMENTS_WEBHOOK_KEY`
- User fields: `dodoCustomerId`, `dodoSubscriptionId` for subscription tracking

### UI Components
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Accessible component primitives (dialog, dropdown, toast, etc.)
- **Recharts**: Dashboard analytics visualization
- **Embla Carousel**: Carousel component

### Build & Development
- **Vite**: Frontend build tool and dev server
- **esbuild**: Server-side bundling for production
- **tsx**: TypeScript execution for development
- Replit-specific plugins for development experience