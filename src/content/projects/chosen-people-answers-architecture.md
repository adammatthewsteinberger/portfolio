---
title: Chosen People Answers Code Review & Architecture
subtitle: Analysis and Refactor Roadmap for a Digital Missions Platform
description: Codebase analysis and an Onion Architecture refactor plan for an AI-built digital missions platform
category: System Modernization
heroTitle: Chosen People Answers Code Review & Architecture
heroSubtitle: Analysis and Refactor Roadmap for a Digital Missions Platform
technologies:
  - React
  - Deno
  - TypeScript
  - Supabase
  - Vite
  - Code Review
  - Architecture Design
  - Onion Architecture
  - CI/CD
duration: 10 hours
status: completed
challenge: "Chosen People Ministries built a digital missions platform using AI \"vibe coding.\" It worked, and it lacked professional software engineering practices. The client needed a professional assessment of performance, security, maintainability, and scalability, so the platform could grow from a self-taught prototype into an enterprise-grade system serving their mission to reach unbelieving Jewish people and Jewish believers in Jesus."
solution: "I ran a code review that began with a Claude Code scan of the full codebase and continued with detailed human analysis. I evaluated architecture, code quality, testing coverage, security practices, and technical debt. The delivery came in three parts: an initial code scan report, a human-reviewed executive summary for senior staff, and a complete Onion Architecture refactor plan with an actionable roadmap for a professional development team."
results: "Three reports assessed the codebase at B- (75/100). They named the critical issues: 5% test coverage, 59K-line monolithic files, incomplete TypeScript adoption, and 16 manual maintenance scripts. The refactor plan covers Onion Architecture, TDD methodology, and a CI/CD strategy. It gives the client prioritized phases and a 400+ hour effort estimate for reaching industry standards."
techStack: "The platform is built with React 18, Vite 7, Deno 2.5+, and Supabase PostgreSQL. It has a gamification system, OpenRouter AI integration for translations, Resend email service, YouTube API, and ESV Bible API. The frontend uses TanStack Query and Radix UI, with 35 pages and 102 dependencies."
architecture: "I recommended an Onion Architecture migration with three layers (Controllers, Services, Repositories). Controllers handle HTTP requests, Services hold business logic, and Repositories wrap all external system access, including Supabase, third-party APIs, and any LLM integration. Each concern has its own layer, and database access moves out of the frontend into a backend API layer."
lessons: "Self-taught development can produce working features, and it has natural limits. Testing, architecture, and automation keep a platform sustainable over the long term. An early review prevents costly complete rebuilds later. A platform built with AI needs human experience to move from prototype to a production-grade system serving mission-critical needs."
---

# Chosen People Answers Code Review & Architecture

## Project Overview

A 10-hour code review and architecture planning engagement for the digital missions platform of Chosen People Ministries. The platform is a social network that brings gospel content to unbelieving Jewish people and Jewish believers in Jesus. I used Claude Code for a full codebase analysis and added my own review. The result was an actionable roadmap for turning an AI-built prototype into an enterprise-grade system.

## The Challenge

Chosen People Ministries had reached a turning point with their platform:

- **Functional, With Limits on Growth**: AI "vibe coding" produced working features without professional engineering practices
- **Unknown Technical State**: No one had a clear picture of code quality, security posture, or technical debt
- **Self-Taught Limitations**: Capable missionaries built the system and had little enterprise development experience
- **Mission Critical**: The platform serves the digital missions strategy and needs reliability and scalability
- **Future Development**: An assessment had to come before investing in features such as a mobile app and LLM content moderation
- **Budget Constraints**: The client needed an efficient path forward that maximizes impact per dollar

The client asked specifically for analysis of performance, security, maintainability, and scalability, with clear recommendations for improvement.

## Three-Phase Assessment

### Phase 1: Code Scan

**Automated Analysis with Claude Code**
The full codebase scan covered:
- 190+ markdown documentation files
- 35 React pages with 102 dependencies
- Deno backend with custom router
- Supabase PostgreSQL database with RLS policies
- 59,000-line functions.js monolithic file
- 32,000-line supabaseFunctions.js file
- Complete gamification system (XP, shekels, 50+ achievements)

**Initial Findings Documented**
A detailed technical report assessed:
- Architecture patterns and code organization
- Testing infrastructure (or lack thereof)
- TypeScript adoption rate and type safety
- Security implementation (authentication, authorization, validation)
- Performance bottlenecks and optimization opportunities
- Technical debt across SOLID principles, DRY, error handling

**Assessment: B- Grade (75/100)**
- Strengths: Feature-rich, extensive gamification, strong security foundations, modern tech stack, well documented
- Critical Issues: 5% test coverage, monolithic files, 40% TypeScript adoption, backend auth gaps, 16 legacy manual scripts

### Phase 2: Executive Summary for Leadership

**Human Review and Analysis**
I translated the technical findings into business impact for a senior staff presentation.

**What's Working Well**
- Feature-rich user experience with sophisticated gamification
- Security-conscious implementation with proper authentication and RLS
- Modern technology choices (React 18, Deno, Supabase)
- Documentation that shows a commitment to knowledge transfer

**Critical Issues Requiring Professional Experience**
1. Near-zero testing (5% against a 60-80% industry standard): changes break functionality without detection
2. Unsustainable code organization (59K-line files against a 200-500 line standard): new developers cannot work in it
3. Incomplete TypeScript adoption (40%): runtime errors that tools should catch at build
4. Backend security gaps (missing authentication middleware): potential bypass vulnerabilities
5. 16 manual maintenance scripts: non-technical staff cannot maintain the platform

**Ministry Impact Translation**
- No testing: staff fear updates, and the platform stagnates
- Poor organization: volunteers and contractors cannot be onboarded
- Manual processes: missionary time goes to servers and away from content
- Performance issues: frustrated users in low-bandwidth regions
- Security gaps: potential data exposure of ministry partners

**Recommendation: Hire Professional Web Developers**
I made the case that self-taught development had reached its natural limit. The platform's success calls for professional skill in testing infrastructure, TypeScript migration, DevOps/CI/CD, database optimization, and security best practices.

### Phase 3: Detailed Refactor Plan

**Onion Architecture Strategy**
I designed a three-layer architecture for clarity and maintainability:

**Layer 1: Controllers** (HTTP/GraphQL request/response)
- Handle incoming requests and outgoing responses
- Validate input and format output

↓

**Layer 2: Services** (Business logic orchestration)
- Contain core business rules and domain logic
- Orchestrate workflows across multiple repositories

↓

**Layer 3: Repositories** (Supabase, 3rd-party APIs, LLM)
- Encapsulate all external system access
- Provide clean interfaces for data operations

**Key Principles**
1. Onion Architecture by default (deviate only if the framework forces another pattern)
2. Less is more (fewer files and constructs mean lower risk and easier maintenance)
3. Contracts first (strong types, explicit request/response schemas)
4. Test-Driven Development (TDD when feasible: Red → Green → Refactor)
5. Automate everything (tests, lint, security, build, deploy)
6. Separation of concerns (Frontend = UI, Backend = logic, Repositories = DB access)

**Repository Layout Redesign**

**backend/**
- **src/**
  - **routes/** - Wire routes to controllers
  - **controllers/** - HTTP handlers, thin
  - **services/** - Business logic
  - **repositories/** - Supabase, LLM, external APIs
  - **models/** - Domain models & types
  - **contracts/** - Request/response DTOs
  - **middleware/** - Auth, rate limiting, logging
  - **utils/** - Non-domain helpers only
- **tests/**
  - **unit/** - Isolated function/class tests
  - **integration/** - Multi-component tests
  - **contract/** - API contract validation
  - **e2e/** - End-to-end test scenarios
- **deno.json** - Configuration and scripts

**Testing Strategy (80%+ Coverage Target)**
- Unit Tests (60% coverage): Single function/class isolation with mocks
- Integration Tests (30% coverage): Multiple classes together with test DB
- Contract Tests: Validate request/response shapes, flag breaking changes
- E2E/Smoke Tests (10% coverage): Full app paths with headless browser

**Four-Phase Implementation Roadmap**

**Phase 2A: Critical Fixes (Priority 1)**
1. Testing Infrastructure: Install Vitest + React Testing Library + Playwright, CI testing with GitHub Actions, target 30% coverage from 5%
2. Code Organization: Split functions.js (59K lines) into domain modules, extract repository layer, create DTO transformers
3. Backend Security: Implement JWT verification middleware, role-based route decorators, rate limiting per endpoint
4. Environment Security: Create .env.example, Zod validation for environment variables, document all variables

**Phase 2B: TypeScript Migration (Priority 2)**
1. Enable Strict Type Checking: Set noImplicitAny: true, remove exclusions, add return types
2. Migrate Core Files: functions.js → TypeScript modules, supabaseFunctions.js → Repository classes
3. Generate Types from Schema: Use Drizzle introspection for database types, create shared type definitions

**Phase 2C: Automation & Developer Experience (Priority 3)**
1. Automate Legacy Functions: Migrate 16 scripts to backend API endpoints, implement Supabase Cron, add admin UI
2. Component Library: Extract common components, set up Storybook, create design system with Tailwind
3. CI/CD Pipeline: Automated testing on PR, bundle size analysis, automated deployments

**Phase 2D: Performance Optimization (Priority 4)**
1. Bundle Optimization: Route-based lazy loading, split Article page (400KB → chunks), target <300KB initial
2. Database Optimization: Add indexes for frequent queries, audit N+1 patterns, normalize 62-column users table
3. Asset Optimization: Image optimization pipeline with Sharp, WebP/AVIF conversion, lazy loading

**Estimated Effort: 400+ Hours**
- Testing Infrastructure: 45 points (Critical)
- Monolithic File Refactor: 30 points (Critical)
- TypeScript Migration: 60 points (High)
- Backend Auth Middleware: 14 points (High)
- Legacy Functions Automation: 21 points (High)
- Component Library + Storybook: 90 points (Medium)
- Database Optimization: 30 points (Medium)
- CI/CD Pipeline: 20 points (Medium)
- Performance Optimization: 30 points (Low)

## Results and Impact

### Deliverables Completed
1. **Initial Code Review Report**: Technical analysis from the Claude Code full scan, with findings on architecture, testing, TypeScript adoption, security, and technical debt
2. **Executive Summary**: A business-focused presentation for senior staff that translates technical issues into ministry impact, with a clear recommendation to hire professional developers
3. **Onion Architecture Refactor Plan**: An implementation roadmap with guiding principles, repository layout, testing strategy, four-phase plan, and 400+ hour effort estimate

### Technical Assessment
- **Current Grade: B- (75/100)**: Working features and security foundations, with critical technical debt
- **SOLID Principles: 6.4/10**: Monolithic files violate the Single Responsibility Principle
- **DRY: 6/10**: Duplicate API calls, validation, and component patterns
- **Type Safety: 5/10**: noImplicitAny: false, 60% JavaScript files
- **Error Handling: 6/10**: Inconsistent patterns, no global ErrorBoundary
- **Separation of Concerns: 6/10**: Business logic in components, mixed layers

### Strategic Insights for Client
- **Self-Taught Development Reality**: Capable missionaries can build working systems and lack the professional training enterprise-grade development calls for
- **Natural Limits**: What got the platform here will not get it where it needs to go
- **Cost of Inaction**: Without professional help, mounting technical debt will eventually require a complete rebuild
- **Investment Needed**: The platform's success calls for professional talent, and the past work stands on its merits
- **Question Reframed**: Whether the ministry can afford to go without developers

### Path Forward
- **Immediate Need**: Hire 1-2 professional web developers with TypeScript/React, testing infrastructure, DevOps/CI/CD, database optimization, and security skills
- **Phased Approach**: Critical fixes first (testing, security, organization), then TypeScript migration, then automation and performance
- **Sustainable Development**: Sound practices prevent technical debt from accumulating and keep long-term feature work possible
- **Mission Enablement**: A reliable, scalable platform serves the digital missions strategy

## Technical Deep Dive

### Code Quality Analysis

**Monolithic Files**
- functions.js: 59,000 lines of code (industry standard: 200-500 lines per file)
- supabaseFunctions.js: 32,000 lines
- Impact: New developers can hardly understand or modify it, and defects enter at a high rate

**Testing Infrastructure**
- Current: 5% test coverage (virtually no unit, integration, or E2E tests)
- Industry Standard: 60-80% coverage
- Impact: Every update is a gamble, bugs reach production regularly, staff fear making changes

**TypeScript Adoption**
- Current: 40% TypeScript, 60% JavaScript
- Missing: noImplicitAny: true, proper return types, interface definitions
- Impact: Runtime errors that professional tools would catch at build time

**Backend Security**
- Missing: JWT verification middleware for API endpoints
- Current: Relies on database Row-Level Security policies alone
- Risk: Potential authentication bypass vulnerabilities

**Manual Maintenance**
- Problem: 16 critical operations require developer intervention
- Impact: Non-technical staff cannot maintain the platform, and missionary time goes to server maintenance

### Architecture Recommendations

**Controllers (Request/Response Layer)**
- Validate and parse incoming requests using zod schemas
- Call appropriate service methods with parsed data
- Map service results to HTTP responses
- No business rules or database code
- Thin, with a single concern: HTTP

**Services (Business Logic Layer)**
- Orchestrate business logic using domain models
- Call multiple repositories as needed
- Small, focused methods following Single Responsibility Principle
- Stateless when possible for easier testing
- Pure domain logic, no framework coupling

**Repositories (External System Adapters)**
- One repository per external system (SupabaseUserRepo, PaymentsRepo, LlmRepo)
- All Supabase SDK calls live here exclusively
- If the database or vendor changes, only this layer changes
- Interface-driven for easy mocking in unit tests
- Encapsulates all I/O operations

**Frontend Guidance**
- Thin src/api/ layer with fetch wrappers to backend only
- Remove all direct Supabase client calls from browser
- Coalesce types into frontend/src/models/ for discoverability
- Functions are fine in React (the frontend need not mirror the backend class structure)
- Keep components focused on UI concerns

### CI/CD Pipeline Design

**On Every Pull Request**
1. Build and type-check all code
2. Run linting with automatic fixes
3. Execute full test suite (unit/integration/contract)
4. Generate coverage report and enforce 80% gate
5. Run security vulnerability scans
6. Check bundle size limits

**On Merge to Develop**
- Build production artifacts
- Deploy to development environment
- Run smoke tests against deployed version
- Generate SBOM (Software Bill of Materials)

**On Merge to Main**
- Build production artifacts
- Run full test suite one final time
- Deploy to production environment
- Send deployment notifications
- Archive build artifacts

**Quality Gates**
- Tests must pass (no failures allowed)
- Coverage must be ≥80% (temporary waivers require issue link)
- No high/critical security vulnerabilities
- Bundle size within limits
- TypeScript compilation with no errors

## Security and Best Practices

### Authentication and Authorization
- **Supabase Auth**: Continue as system of record for user identity
- **Backend JWT**: Require Bearer tokens for all API endpoints
- **Role-Based Access**: Claims in token, controllers extract and pass to services
- **Key Rotation**: Support token expiry and rotation, store secrets in environment variables
- **Rate Limiting**: Add per-endpoint rate limiting to prevent abuse
- **Audit Logging**: Log all sensitive operations for security review

### Database Best Practices
- **Migrations**: Code-reviewed, versioned, never manual modifications
- **Repositories**: Use Supabase SDK through repository layer only
- **Seed Data**: Store under backend/seed/, script-driven with ENV gates
- **Indexes**: Add for frequent queries identified through performance monitoring
- **Normalization**: Normalize 62-column users table into related entities

### Testing Discipline
- **AAA Pattern**: Arrange → Act → Assert for every test
- **TDD Loop**: RED (write failing test) → GREEN (make it pass) → REFACTOR (improve code)
- **Coverage Gates**: Global ≥80% lines/branches, critical modules ≥90%
- **Contract Tests**: Validate request/response shapes using zod schemas
- **Dependency Injection**: Use interfaces to enable easy mocking

## Key Learnings

### Self-Taught Development Reality
- **Functional Features**: Capable individuals can build working systems with modern AI tools
- **Professional Practices**: Testing, architecture, and security call for formal training and experience
- **Natural Limits**: Self-taught skill plateaus before reaching enterprise-grade standards
- **A Plain Finding**: The platform's success calls for professional experience

### Code Review Insights
- **Early Assessment Pays**: A review by an experienced engineer prevents costly complete rebuilds later
- **AI Tools Accelerate**: A Claude Code full scan gives a broad starting point quickly
- **Human Experience Matters**: Translating technical issues into business impact takes practice
- **Actionable Roadmaps**: Specific phases with effort estimates enable informed decisions

### Architecture Lessons
- **Onion Pattern Scales**: Clear layer separation keeps the code maintainable over the long term
- **Interfaces Enable Testing**: Dependency injection through interfaces makes thorough testing feasible
- **Repository Pattern Flexible**: Encapsulating external systems in repositories makes vendor swaps possible
- **Frontend Separation**: Moving database access to the backend API layer improves security and auditability

### Business Impact Translation
- **Technical Debt Has Cost**: Accumulated shortcuts eventually require a complete rebuild
- **Security Gaps Are Risk**: Vulnerabilities put user data and organizational reputation at risk
- **Slow Pages Drive Users Away**: 400KB page loads frustrate users in low-bandwidth regions
- **Manual Processes Cap Growth**: Needing a developer for maintenance prevents growth

## Documentation Consolidation Strategy

Recommended minimal documentation set:
- **README.md**: Quickstart, architecture diagram, environment setup, run commands
- **CONTRIBUTING.md**: Branch strategy, commit message style, test/lint commands, coding standards
- **LICENSE**: Project license terms
- **AI_ASSISTANT.md**: Policy for AI tools (Claude/Cursor/Lovable): prompts, limits, code review norms, "less is more" rules

All other documentation can live in GitHub issues or a single docs/notes.md file. This lowers the maintenance burden and keeps the critical information within reach.

## Optional LLM Integration Path

**Separate Layer Design**
The client expressed interest in a local LLM for content moderation. The architecture plan gives it a clean integration path:

**LLM Integration Flow:**
Frontend → Backend (Controller/Service) → LlmRepository → LLM Server (vLLM/FastLLM)

The frontend calls backend endpoints. Those use the service layer for business logic. The service layer calls the LLM Repository, which talks to the local LLM server.

**Benefits of Repository Pattern**
- Freedom from coupling to a specific LLM provider
- Ability to swap vendors or models
- Easy mocking for unit tests
- Request/response contracts for prompts and results
- Integration tests against the local LLM in CI or a nightly job

**Potential Use Cases**
- Automated comment moderation (replacing deterministic matrix multiplication)
- Content recommendations based on user interests
- Personalized spiritual content generation
- Translation assistance (complementing OpenRouter integration)

This engagement paired an automated scan with human review to give the client a clear path from prototype to production-grade system. An early investment in review and architecture planning prevents costly complete rebuilds and lets the client decide with open eyes what development team they need and how to phase the improvements.
