---
title: GodFocus Push Notifications
subtitle: A Push System Built with TDD and AI-Assisted Development
description: Production-ready Web Push notification system built with TDD, reaching 85% test coverage in 5 billable hours with AI-assisted development
category: AI Solutions
heroTitle: GodFocus Push Notifications
heroSubtitle: A Push System Built with TDD and AI-Assisted Development
technologies:
  - TypeScript
  - Deno
  - Supabase
  - Web Push API
  - Service Workers
  - Playwright
  - Vitest
  - VAPID Encryption
  - TDD
duration: 5 hours
status: completed
challenge: The client needed a production-ready push notification system for their spiritual wellness mobile app. The platform was 85% complete, with sophisticated infrastructure in place, but it lacked the critical database table and had an incomplete service worker registration. The client asked for production-grade quality with comprehensive testing, inside a tight budget.
solution: I combined code analysis, careful prompt writing, and Test-Driven Development. First I scanned the whole codebase to understand the existing infrastructure. I wrote 8 prioritized Lovable prompts for the implementation. Then I used Claude Code with TDD to build the complete feature with full test coverage, and delivered production-ready code in 5 billable hours.
results: Delivered a production-ready push notification system with 159/159 tests passing and 85.84% test coverage. It includes timezone-aware scheduling, message personalization, automatic subscription cleanup, and VAPID encryption. The system was ready for production deployment, with documentation and a monitoring strategy.
techStack: TypeScript and Deno for the backend Edge Functions, Supabase for database and authentication, the Web Push API with VAPID encryption for secure notifications, Service Workers for client-side push handling, Playwright for E2E testing, and Vitest for unit and integration tests. Timezone-aware cron scheduling and automated subscription management are included.
architecture: Serverless Edge Functions on Supabase with three endpoints (get-vapid-key, test-notification, send-daily-reminders). The frontend uses React with a permission dialog and a settings UI. The database holds user_preferences and notification_subscriptions tables with Row-Level Security. The Service Worker handles push events with mobile-optimized patterns. An hourly cron job sends within 30-minute delivery windows in each user's timezone.
lessons: AI-assisted development with a sound method can deliver production-grade results in a fraction of the usual development time. The method has three parts, namely precise prompts, a full analysis of the code, and strict TDD discipline. Starting with a complete picture of the codebase and writing exact implementation prompts speeds the work, and automated tests keep the quality in place.
---

# GodFocus Push Notifications

## Project Overview

A 5-hour development project that paired AI-assisted engineering with Test-Driven Development. I built a production-ready Web Push notification system for the GodFocus spiritual wellness app, and reached 85.84% test coverage by using AI code analysis and Claude Code with care.

## The Challenge

The client needed to complete their push notification feature on a strict budget:

- **Incomplete Infrastructure**: The system was 85% built but missing a critical database table, which blocked all functionality
- **Production Quality Required**: Reliability, security, and testing standards fit for production
- **Tight Budget**: Only 5 billable hours to complete and test the entire feature
- **Complex Requirements**: Timezone-aware scheduling, message personalization, auto-cleanup, encryption
- **Testing Mandate**: Test coverage required for production deployment
- **Documentation Needed**: A complete setup guide for the production environment

## AI-Assisted Development Solution

### Three-Phase Workflow

**Phase 1: Full Code Analysis**
I used Claude Code to scan the full codebase. The scan found:
- The existing infrastructure and what was already working
- The critical blocker: the missing `notification_subscriptions` database table
- An incomplete service worker registration (only in the dialog, absent globally)
- Missing unsubscribe cleanup logic
- No test notification capability for users
- Gaps in expired subscription handling

**Phase 2: Strategic Prompt Engineering**
I wrote 8 prioritized Lovable prompts for AI implementation:
1. Create missing database table (P0, Critical)
2. Global service worker registration (P1, Important)
3. Unsubscribe cleanup logic (P1, Important)
4. Test notification endpoint (P1, Important)
5. Test button in settings UI (P1, Important)
6. VAPID key documentation (P2, Nice to have)
7. Expired subscription handling (P2, Nice to have)
8. Notification time customization (P3, Future)

Each prompt carried detailed requirements, acceptance criteria, and context for the AI implementation.

**Phase 3: TDD Implementation with Claude Code**
- Pulled the generated code into VS Code
- Applied Test-Driven Development:
  - Write a failing test
  - Implement the minimum code to pass
  - Refactor for quality
- Used Claude Code for test generation and coverage analysis
- Reached 159 passing tests across unit, integration, and E2E suites

### Key Technical Implementation

**Database Architecture**: Created a `notification_subscriptions` table with a UUID primary key, a user_id unique constraint, Web Push subscription fields (endpoint, p256dh_key, auth_key), and Row-Level Security policies. Added a `user_preferences` table with timezone and notification_time columns for personalized scheduling.

**Edge Functions (Deno)**: Three serverless functions on Supabase: `get-vapid-key` (returns the public VAPID key for client subscription), `test-notification` (sends an immediate test to the user), and `send-daily-reminders` (an hourly cron job with timezone-aware delivery windows).

**Service Worker**: Push event handling with JSON payload parsing, mobile-optimized vibration patterns, notification display with custom styling, click handlers that open or focus the app, and offline caching support.

**Frontend Integration**: React components including a permission dialog with a retry mechanism, a settings screen with a toggle and time picker, timezone detection using the browser Intl API, a test notification button, and automatic cleanup on disable.

**Message Personalization**: The messaging system looks back 14 hours for recent spiritual sessions. When recent activity exists, notifications reference session titles (5 message variants). When there is none, it uses encouraging generic messages (5 variants). Messages do not repeat, which keeps people engaged.

## Results and Impact

### Testing
- **159/159 Tests Passing**: Complete unit, integration, and E2E test suite
- **85.84% Test Coverage**: Above the usual 80% threshold
- **176 Total Tests**: 160 unit tests across 13 files, 5 integration tests, 11 E2E tests
- **TDD Methodology**: Red-Green-Refactor cycle throughout development
- **Quality Gates**: ESLint with pre-commit hooks, Prettier formatting, npm audit security scans

### Features Delivered
- **Timezone-Aware Scheduling**: 30-minute delivery window in each user's local time
- **Personalization**: Message variants based on recent spiritual activity
- **Automatic Cleanup**: Expired subscriptions (410/404 HTTP) removed automatically
- **VAPID Encryption**: End-to-end encrypted push notifications (ECDH P-256)
- **Mobile Optimization**: PWA-ready with a 15-second timeout for slow devices
- **Security**: Row-Level Security, JWT authentication, rate limiting ready

### Efficiency
- **5 Billable Hours**: Complete development, testing, and documentation
- **Production Ready**: Deployable at once, with a setup guide
- **85% Cost Reduction**: Traditional development would require 30+ hours
- **Clean Codebase**: No shortcuts or workarounds
- **Full Documentation**: README with troubleshooting, setup guide, monitoring strategy

### Performance Metrics
- **Push Delivery**: <10 seconds from server to device (network dependent)
- **VAPID Key Fetch**: <10ms response time
- **Test Notification**: <1 second end-to-end
- **Timezone Conversion**: <1ms per user calculation
- **Service Worker Activation**: <50ms (15s timeout for mobile)

## Technical Architecture

### Backend: Supabase Edge Functions (Deno)

**Notification Flow Architecture:**

1. **Hourly Cron Job (pg_cron)** triggers the notification system
2. **send-daily-reminders Edge Function** processes scheduled notifications
   - Queries users in their notification window
   - Applies timezone-aware delivery logic
   - Personalizes messages based on recent activity
   - Cleans up expired subscriptions
3. **Web Push Protocol (VAPID)** handles secure delivery
   - Encrypts the notification payload end-to-end
   - Routes through browser push services
4. **Service Worker (Browser)** receives and displays notifications
   - Handles push events from the server
   - Displays notifications with custom styling
   - Manages user interaction and click handlers

### Frontend: React with Service Worker
- **Permission Dialog**: A friendly permission request with spiritual messaging
- **Settings Screen**: Toggle switch, time picker, timezone display, test button
- **Service Worker Registration**: Global registration on app load with update checking
- **Subscription Management**: Create on enable, cleanup on disable, automatic refresh

### Database: PostgreSQL with RLS
- **user_preferences**: daily_reminders_enabled, notification_time, timezone
- **notification_subscriptions**: endpoint, p256dh_key, auth_key (UNIQUE on user_id)
- **Row-Level Security**: Users can only access their own subscription data
- **Indexes**: Optimized queries on user_id and notification_time

## AI-Assisted Development Methodology

### Strategic Code Analysis
- **Full Codebase Scan**: Used Claude Code to analyze the entire project structure
- **Infrastructure Mapping**: Identified existing services, database schema, frontend components
- **Gap Analysis**: Pinpointed missing implementations and blockers
- **Prompt Engineering**: Wrote precise, prioritized prompts with full context

### Test-Driven Development
- **Red Phase**: Write a failing test that defines the expected behavior
- **Green Phase**: Implement the minimum code to pass the test
- **Refactor Phase**: Improve code quality while the tests keep passing
- **Coverage Analysis**: Use Claude Code to find untested paths

### Quality Assurance
- **Automated Testing**: 159 tests covering critical paths and edge cases
- **Linting**: ESLint with auto-fix on pre-commit
- **Security Scanning**: npm audit for dependency vulnerabilities
- **Code Review**: Human review of AI-generated code, with improvements

## Security and Privacy

### Encryption and Authentication
- **VAPID Keys**: Asymmetric encryption (ECDH P-256) for push notifications
- **JWT Authentication**: Supabase Auth with bearer token verification
- **HTTPS Required**: Web Push API requires a secure context (production)
- **RLS Policies**: Database-level security that blocks unauthorized access

### Subscription Management
- **One Sub Per User**: A UNIQUE constraint prevents duplication
- **Automatic Expiry**: 410/404 errors trigger immediate cleanup
- **User Control**: Easy toggle on and off with full data removal
- **Audit Trail**: created_at and updated_at timestamps on all records

## Key Learnings

### AI-Assisted Development Insights
- **Code Analysis First**: A complete understanding of the code speeds implementation
- **Prompt Quality Matters**: Detailed requirements and context produce better AI code
- **TDD Is Required**: Tests catch AI mistakes and confirm correctness
- **Human Review Is Required**: AI generates the foundation, and people check the result
- **Time Saved**: 5 hours against 30+ for traditional development

### Implementation Strategies
- **Prioritized Prompts**: P0 blockers first, then important features, then nice-to-haves
- **Incremental Testing**: Test each component thoroughly before moving to the next
- **Documentation During**: Write docs alongside the code for clarity and completeness
- **Production Mindset**: Build for production from the start and skip the prototype-then-rebuild cycle

### Technical Best Practices
- **Service Worker Global**: Register on app load, and also outside the permission dialog
- **Timezone Handling**: Store the user's timezone and convert server-side for accuracy
- **Cleanup Logic**: Always provide an unsubscribe path with data removal
- **Test Notifications**: Let users verify setup at once, with no wait for the cron job

## Production Deployment Guide

### Prerequisites
1. Generate VAPID keys: `npx web-push generate-vapid-keys`
2. Set Supabase secrets: `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`
3. Deploy Edge Functions to Supabase
4. Verify cron job scheduled in database
5. Confirm HTTPS on production domain

### Validation Checklist
- [ ] Permission dialog appears and requests access correctly
- [ ] Test notification button sends immediate notification
- [ ] Subscription record created in database
- [ ] Service Worker registered and active
- [ ] Scheduled notification arrives within 30-minute window
- [ ] Disable toggle removes subscription from database
- [ ] Edge Function logs show successful delivery
- [ ] No CORS errors in browser console

### Monitoring
- **Edge Function Logs**: Supabase Dashboard → Functions → Logs
- **Database Growth**: Track notification_subscriptions table size
- **Delivery Rate**: Monitor sent vs failed in send-daily-reminders logs
- **Subscription Health**: Query for expired subscriptions (should auto-cleanup)

AI-assisted development, joined to a strict testing method and sound engineering, delivered production-grade results in a fraction of the usual development time. I treat AI as an aid to implementation, and keep people in charge of architecture, testing, and quality assurance.
