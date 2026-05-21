# 📋 Product Requirements Document (PRD)

## PerformIQ — 360° Employee Performance Management Platform

---

| Field            | Details                                      |
|------------------|----------------------------------------------|
| **Document Version** | v1.0.0                                   |
| **Status**       | Draft                                        |
| **Created**      | May 2026                                     |
| **Author**       | Product Team                                 |
| **Tech Stack**   | React + Vite · Node.js · Express · MongoDB   |
| **Target Release** | Q3 2026                                    |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Success Metrics](#3-goals--success-metrics)
4. [User Personas](#4-user-personas)
5. [System Architecture Overview](#5-system-architecture-overview)
6. [Feature Requirements](#6-feature-requirements)
   - 6.1 Authentication & User Management
   - 6.2 HR Configuration Module
   - 6.3 Review Cycle Management
   - 6.4 Self-Assessment Module
   - 6.5 Peer Review Module
   - 6.6 Manager Evaluation Module
   - 6.7 Goal Tracking & OKRs
   - 6.8 Calibration Session
   - 6.9 Analytics & Performance Trend Charts
   - 6.10 Notifications & Reminders
7. [API Design](#7-api-design)
8. [Database Schema (MongoDB)](#8-database-schema-mongodb)
9. [Frontend Architecture (React + Vite)](#9-frontend-architecture-react--vite)
10. [Non-Functional Requirements](#10-non-functional-requirements)
11. [Milestones & Timeline](#11-milestones--timeline)
12. [Risk Register](#12-risk-register)
13. [Out of Scope](#13-out-of-scope)
14. [Appendix — Glossary](#14-appendix--glossary)

---

## 1. Executive Summary

PerformIQ is a **360-degree performance management web application** that enables organisations to run structured, fair, and data-driven employee review cycles. The platform covers every stage of the performance lifecycle — from HR configuring the review framework, to employees completing self-assessments, to peers giving anonymous feedback, to managers evaluating and calibrating final ratings — all culminating in individual performance trend charts that surface patterns across cycles.

Built on a modern **React + Vite** frontend and a **Node.js + Express + MongoDB** backend, PerformIQ is designed to be fast, scalable, and easy to integrate into existing HR workflows.

---

## 2. Problem Statement

Most organisations struggle with performance reviews because:

- Review processes are **manual and inconsistent** — managed in spreadsheets or disconnected email threads.
- **Peer feedback is rarely collected** or, when it is, the process is disorganised and biased.
- Managers lack **data across review cycles** to identify growth trends or stagnation.
- HR has no centralised way to **configure, monitor, and close** review cycles with visibility into completion.
- Improvement plans are written in isolation with **no tracking mechanism**.

PerformIQ solves these problems by unifying every part of the review process in one intelligent, role-aware platform.

---

## 3. Goals & Success Metrics

### 3.1 Product Goals

| Goal | Description |
|------|-------------|
| **Structured 360° feedback** | Support self, peer, and manager reviews in a single unified cycle |
| **HR control** | HR can configure cycles, competency frameworks, and timelines without engineering help |
| **Manager insight** | Managers can calibrate, write improvement plans, and track goal completion |
| **Trend visibility** | Auto-generate per-employee performance trend charts across cycles |
| **High adoption** | Simple, guided UX that keeps review completion rates above 90% |

### 3.2 Key Success Metrics (KPIs)

| Metric | Target |
|--------|--------|
| Review cycle completion rate | ≥ 90% |
| Average time to complete self-assessment | < 20 minutes |
| Peer review anonymity satisfaction | ≥ 85% positive |
| HR cycle setup time | < 30 minutes for a new cycle |
| Performance trend chart load time | < 1.5 seconds |
| Monthly Active Users (MAU) at 6 months | ≥ 500 employees |

---

## 4. User Personas

### 4.1 HR Administrator — *"The Orchestrator"*

> **Name:** Sunita · **Role:** VP People Operations · **Company Size:** 200–500 employees

**Goals:**
- Configure review cycles with minimal technical effort
- Define competency frameworks per job level or department
- Monitor overall completion without manual follow-up
- Export reports for leadership and compliance

**Pain Points:**
- Chasing employees via email to complete reviews
- Inconsistent rating scales across managers
- No audit trail for performance decisions

---

### 4.2 Engineering Manager — *"The Calibrator"*

> **Name:** Aarav · **Role:** Engineering Manager · **Direct Reports:** 8–12

**Goals:**
- View all direct reports' reviews in one place
- Calibrate ratings fairly against team benchmarks
- Write meaningful, tracked improvement plans
- Identify high-performers for promotion

**Pain Points:**
- Conflicting signals from self-assessment vs peer reviews
- No structured way to write and follow up on improvement plans
- Can't easily compare this cycle to previous ones

---

### 4.3 Individual Contributor — *"The Employee"*

> **Name:** Priya · **Role:** Senior Frontend Engineer · **Experience:** 4 years

**Goals:**
- Understand how their performance is perceived by others
- Give honest peer feedback without fear of identification
- Track progress on personal goals
- Receive clear, actionable feedback from their manager

**Pain Points:**
- Review forms feel vague and time-consuming
- Peer feedback is rarely anonymous in practice
- No visibility into their own growth over time

---

## 5. System Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                        │
│          React 18 + Vite 5 + React Router v6            │
│   Zustand (state) · Axios (HTTP) · Recharts (charts)    │
└────────────────────────┬────────────────────────────────┘
                         │ HTTPS / REST API
┌────────────────────────▼────────────────────────────────┐
│                    API LAYER                            │
│          Node.js 20 + Express 5                         │
│   JWT Auth · Role-based middleware · Zod validation     │
└────────────────────────┬────────────────────────────────┘
                         │ Mongoose ODM
┌────────────────────────▼────────────────────────────────┐
│                   DATA LAYER                            │
│              MongoDB Atlas (Cloud)                      │
│   Collections: Users · Cycles · Reviews · Goals ·       │
│                Competencies · Notifications             │
└─────────────────────────────────────────────────────────┘
```

### 5.1 Project Folder Structure

```
performiq/
├── client/                          # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/              # Button, Input, Modal, Badge
│   │   │   ├── layout/              # Sidebar, Topbar, PageShell
│   │   │   ├── reviews/             # ReviewCard, CompetencyRating
│   │   │   ├── goals/               # GoalRow, GoalForm
│   │   │   └── charts/              # TrendChart, Heatmap, BarChart
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ReviewCycles.jsx
│   │   │   ├── SelfAssessment.jsx
│   │   │   ├── PeerReviews.jsx
│   │   │   ├── ManagerEvaluation.jsx
│   │   │   ├── Goals.jsx
│   │   │   ├── Analytics.jsx
│   │   │   └── HRConfig.jsx
│   │   ├── store/                   # Zustand stores
│   │   ├── hooks/                   # useAuth, useCycle, useReview
│   │   ├── services/                # api.js, axios instance
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
│
└── server/                          # Node.js + Express backend
    ├── src/
    │   ├── config/
    │   │   ├── db.js                # MongoDB connection
    │   │   └── env.js
    │   ├── models/
    │   │   ├── User.model.js
    │   │   ├── Cycle.model.js
    │   │   ├── Review.model.js
    │   │   ├── Goal.model.js
    │   │   ├── Competency.model.js
    │   │   └── Notification.model.js
    │   ├── controllers/
    │   │   ├── auth.controller.js
    │   │   ├── cycle.controller.js
    │   │   ├── review.controller.js
    │   │   ├── goal.controller.js
    │   │   └── analytics.controller.js
    │   ├── routes/
    │   │   ├── auth.routes.js
    │   │   ├── cycle.routes.js
    │   │   ├── review.routes.js
    │   │   ├── goal.routes.js
    │   │   └── analytics.routes.js
    │   ├── middleware/
    │   │   ├── auth.middleware.js   # JWT verify
    │   │   ├── role.middleware.js   # HR / Manager / Employee guards
    │   │   └── validate.middleware.js
    │   ├── utils/
    │   │   ├── mailer.js
    │   │   └── aggregations.js
    │   └── app.js
    ├── .env
    └── package.json
```

---

## 6. Feature Requirements

---

### 6.1 Authentication & User Management

#### Description
Secure JWT-based authentication with role-based access control (RBAC) for three roles: **HR Admin**, **Manager**, and **Employee**.

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| AUTH-01 | Users can register with name, email, password, department, and role |
| AUTH-02 | Passwords are hashed using **bcryptjs** (salt rounds ≥ 12) |
| AUTH-03 | Login returns a signed **JWT** (access token: 15 min) and a **refresh token** (7 days) stored in `httpOnly` cookie |
| AUTH-04 | Role-based route protection: HR Admin sees all employees, Manager sees direct reports only, Employee sees themselves |
| AUTH-05 | HR Admin can invite users via email link |
| AUTH-06 | Password reset via tokenised email link (expires in 1 hour) |

#### API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh-token
POST   /api/auth/forgot-password
POST   /api/auth/reset-password/:token
```

---

### 6.2 HR Configuration Module

#### Description
HR Admins configure the competency framework (skills, weightages, rating scales) and general platform settings per organisation.

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| HR-01 | HR can create, edit, and delete **competency categories** (e.g., Technical Excellence, Communication) |
| HR-02 | Each competency has a name, description, **weight percentage**, and applicable roles |
| HR-03 | Rating scale is configurable: 1–5 (default), 1–10, or custom labels |
| HR-04 | HR can toggle **anonymous peer reviews** on/off per cycle |
| HR-05 | HR can set minimum peer nominations required per employee (default: 3) |
| HR-06 | HR can configure **review cycle frequency**: Quarterly, Semi-annual, Annual |
| HR-07 | All config changes are logged with timestamp and HR user ID |

#### UI Pages
- `/hr/config` — Competency framework editor, cycle settings, anonymity toggle

---

### 6.3 Review Cycle Management

#### Description
HR creates and manages time-boxed review cycles. Each cycle has defined phases with open/close dates.

#### Cycle Phases

```
Phase 1: Self-Assessment     (Employee fills form)
Phase 2: Peer Reviews        (Nominated peers submit)
Phase 3: Manager Evaluation  (Manager rates + writes plan)
Phase 4: Calibration         (Manager reviews all data)
Phase 5: Results Published   (Employee can view summary)
```

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| CYC-01 | HR can create a new cycle with a name, type, and phase dates |
| CYC-02 | System auto-advances phases based on configured deadlines |
| CYC-03 | HR can manually pause, extend, or close any phase |
| CYC-04 | Employees receive notifications when their phase opens |
| CYC-05 | Cycle dashboard shows real-time completion % per phase |
| CYC-06 | Archived cycles are read-only and accessible for analytics |
| CYC-07 | A cycle can be scoped to a specific department or all employees |

#### API Endpoints

```
GET    /api/cycles                   # List all cycles (HR)
POST   /api/cycles                   # Create new cycle (HR)
GET    /api/cycles/:id               # Get cycle details
PATCH  /api/cycles/:id               # Update cycle / advance phase (HR)
DELETE /api/cycles/:id               # Archive cycle (HR)
GET    /api/cycles/:id/completion    # Completion stats per phase
```

---

### 6.4 Self-Assessment Module

#### Description
Employees evaluate themselves across configured competencies with star ratings and free-text responses during the Self-Assessment phase.

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| SA-01 | Employee sees a guided form with one competency section at a time |
| SA-02 | Each competency has a rating selector (1–5 stars) + optional free-text justification |
| SA-03 | Three standard free-text questions: Key Accomplishments, Areas for Growth, Support Needed |
| SA-04 | Auto-save every 30 seconds; employee can return and resume a draft |
| SA-05 | Submission is final — no edits after submitting (HR can unlock if needed) |
| SA-06 | Progress bar shows % of form completed |
| SA-07 | Employee can view their submitted self-assessment read-only after submission |

#### API Endpoints

```
GET    /api/cycles/:cycleId/self-assessment          # Get own assessment (or draft)
POST   /api/cycles/:cycleId/self-assessment          # Create / update draft
PATCH  /api/cycles/:cycleId/self-assessment/submit   # Final submission
```

---

### 6.5 Peer Review Module

#### Description
Employees nominate peers for review. Nominated peers submit structured, optionally anonymous feedback during the Peer Review phase.

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| PR-01 | Employee nominates 3–5 peers from a searchable employee list |
| PR-02 | Manager can add or override peer nominations |
| PR-03 | Nominated peers receive an email notification to complete the review |
| PR-04 | Peer review form mirrors the competency framework with ratings + free-text |
| PR-05 | If anonymity is enabled, reviewer identity is hidden from employee and manager during review phase |
| PR-06 | System tracks which nominated peers have submitted (without revealing identity) |
| PR-07 | Manager can see aggregate peer scores and anonymised comments after phase closes |
| PR-08 | Peer review completion is displayed as "X of Y submitted" |

#### API Endpoints

```
POST   /api/cycles/:cycleId/nominations              # Submit peer nominations
GET    /api/cycles/:cycleId/nominations/:userId      # Get nominations for a user
GET    /api/cycles/:cycleId/peer-reviews/pending     # Reviews I need to write
POST   /api/cycles/:cycleId/peer-reviews             # Submit a peer review
GET    /api/cycles/:cycleId/peer-reviews/:userId     # Aggregated peer data (manager only)
```

---

### 6.6 Manager Evaluation Module

#### Description
Managers evaluate each direct report by calibrating ratings, writing structured improvement plans, and linking goal completion to the evaluation.

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| ME-01 | Manager sees a unified view: self-assessment, peer review aggregates, and goal progress for each report |
| ME-02 | Manager assigns a **final rating** per competency (can deviate from peer/self with a required justification note) |
| ME-03 | Manager writes a **structured improvement plan** with: areas to develop, action steps, support provided, timeline |
| ME-04 | Improvement plan has a status field: `Draft`, `Shared with Employee`, `In Progress`, `Completed` |
| ME-05 | Manager can add private notes (not visible to employee) |
| ME-06 | Manager can view the previous cycle's evaluation side-by-side for context |
| ME-07 | Evaluation is locked after manager submits; unlockable by HR only |

#### API Endpoints

```
GET    /api/cycles/:cycleId/evaluations              # All evals for my team (manager)
GET    /api/cycles/:cycleId/evaluations/:userId      # Single employee eval
POST   /api/cycles/:cycleId/evaluations/:userId      # Create evaluation
PATCH  /api/cycles/:cycleId/evaluations/:userId      # Update / submit
POST   /api/cycles/:cycleId/evaluations/:userId/improvement-plan  # Write improvement plan
PATCH  /api/improvement-plans/:planId/status         # Update plan status
```

---

### 6.7 Goal Tracking & OKRs

#### Description
Employees and managers set individual goals aligned to OKRs. Progress is tracked through check-ins and linked directly to the manager evaluation.

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| GT-01 | Goals have: title, description, owner, due date, category (Personal Dev / Team / Company OKR), status |
| GT-02 | Progress is tracked as a percentage (0–100%) updated manually via check-ins |
| GT-03 | Employees can add weekly check-in notes |
| GT-04 | Managers can view and comment on all direct reports' goals |
| GT-05 | Goal completion % is surfaced automatically in the manager evaluation form |
| GT-06 | HR can create **company-level OKRs** that employees can link their goals to |
| GT-07 | Goals carry over between cycles unless archived |
| GT-08 | Goal status: `Not Started`, `In Progress`, `At Risk`, `Completed`, `Dropped` |

#### API Endpoints

```
GET    /api/goals                                    # All my goals
POST   /api/goals                                    # Create goal
PATCH  /api/goals/:id                               # Update goal / progress
DELETE /api/goals/:id                               # Archive goal
POST   /api/goals/:id/checkins                      # Add check-in note
GET    /api/goals/team/:managerId                   # All team goals (manager)
GET    /api/goals/company                           # Company OKRs (all roles)
```

---

### 6.8 Calibration Session

#### Description
After manager evaluations are submitted, managers participate in a calibration view to ensure rating consistency across the team and prevent grade inflation or deflation.

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| CAL-01 | Calibration view shows all direct reports' final ratings in a single table |
| CAL-02 | Rating distribution chart (bell curve) shows spread across the 1–5 scale |
| CAL-03 | Manager can adjust ratings during calibration before results are published |
| CAL-04 | System flags outliers: employees rated significantly above/below department average |
| CAL-05 | HR can view cross-team calibration heatmap for department-level analysis |
| CAL-06 | Calibration is time-boxed; HR sets the open/close dates |
| CAL-07 | Calibration adjustments are logged with before/after values and timestamp |

---

### 6.9 Analytics & Performance Trend Charts

#### Description
Auto-generated visual analytics for HR and managers to understand performance patterns at individual and team levels.

#### Charts & Reports

| Chart | Description | Audience |
|-------|-------------|----------|
| **Individual Trend Line** | Score per competency across all cycles | Employee, Manager, HR |
| **Team Heatmap** | All employees × all competencies in a colour-coded grid | Manager, HR |
| **Rating Distribution** | Bell curve of all ratings in a cycle | HR, Manager |
| **Goal Completion Rate** | % of goals completed per cycle | Manager, HR |
| **Review Completion Tracker** | Phase-by-phase completion bar | HR |
| **Peer vs Manager Deviation** | Gap between peer aggregate and manager final rating | HR, Manager |

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| AN-01 | Trend line chart shows score history for each competency across up to 8 cycles |
| AN-02 | Charts are rendered using **Recharts** on the frontend |
| AN-03 | Data is aggregated server-side using MongoDB aggregation pipelines |
| AN-04 | Charts are exportable as PNG (client-side via `html2canvas`) |
| AN-05 | Analytics page loads in < 1.5 seconds for teams of up to 100 |
| AN-06 | Employee can only see their own trend charts; manager sees full team |

#### API Endpoints

```
GET    /api/analytics/employee/:userId/trends        # Score trends across cycles
GET    /api/analytics/team/:managerId/heatmap        # Team competency heatmap
GET    /api/analytics/cycles/:cycleId/distribution   # Rating distribution for a cycle
GET    /api/analytics/goals/completion               # Goal completion rates
GET    /api/analytics/cycles/:cycleId/deviation      # Peer vs manager deviation
```

---

### 6.10 Notifications & Reminders

#### Description
Automated email and in-app notifications keep employees and managers on track through every phase.

#### Notification Triggers

| Event | Recipients | Channel |
|-------|------------|---------|
| Cycle phase opened | All employees in scope | Email + In-App |
| Phase deadline in 3 days | Employees with incomplete forms | Email |
| Peer review request received | Nominated peer | Email + In-App |
| Manager evaluation available | Manager | Email + In-App |
| Improvement plan shared | Employee | In-App |
| Results published | Employee | Email + In-App |
| Goal check-in overdue (7 days) | Employee | In-App |

#### Functional Requirements

| ID | Requirement |
|----|-------------|
| NT-01 | Emails sent via **Nodemailer** with an HTML template |
| NT-02 | In-app notifications stored in MongoDB with `read`/`unread` status |
| NT-03 | Notification bell in topbar shows unread count |
| NT-04 | HR can configure which notification types are active per cycle |
| NT-05 | Reminders are scheduled using `node-cron` (daily at 9:00 AM local time) |

---

## 7. API Design

### 7.1 Base URL

```
Development:  http://localhost:5000/api
Production:   https://api.performiq.app/api
```

### 7.2 Authentication Headers

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

### 7.3 Standard Response Format

```json
{
  "success": true,
  "message": "Review submitted successfully",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 145
  }
}
```

### 7.4 Error Response Format

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "rating", "message": "Rating must be between 1 and 5" }
  ]
}
```

### 7.5 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200  | Success |
| 201  | Created |
| 400  | Bad Request / Validation Error |
| 401  | Unauthorised (invalid/expired token) |
| 403  | Forbidden (wrong role) |
| 404  | Resource Not Found |
| 409  | Conflict (e.g., already submitted) |
| 500  | Internal Server Error |

---

## 8. Database Schema (MongoDB)

### 8.1 User

```js
{
  _id: ObjectId,
  name: String,                         // required
  email: String,                        // required, unique, lowercase
  password: String,                     // bcrypt hashed
  role: { type: String, enum: ['hr', 'manager', 'employee'] },
  department: String,
  jobLevel: String,                     // e.g., "Senior", "Lead"
  managerId: ObjectId,                  // ref: User (null for managers/HR)
  isActive: Boolean,                    // default: true
  refreshToken: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 8.2 Cycle

```js
{
  _id: ObjectId,
  name: String,                         // e.g., "Q2 2026 Annual Review"
  type: { type: String, enum: ['quarterly', 'semi-annual', 'annual'] },
  scope: { type: String, enum: ['all', 'department'] },
  department: String,                   // if scope = department
  phases: {
    selfAssessment:  { open: Date, close: Date },
    peerReview:      { open: Date, close: Date },
    managerEval:     { open: Date, close: Date },
    calibration:     { open: Date, close: Date },
    resultsPublished: { open: Date }
  },
  currentPhase: {
    type: String,
    enum: ['not_started','self_assessment','peer_review',
           'manager_eval','calibration','completed']
  },
  settings: {
    anonymousPeerReviews: Boolean,
    minPeerNominations: Number,
    ratingScale: Number                 // 5 or 10
  },
  competencyFrameworkId: ObjectId,      // ref: CompetencyFramework
  createdBy: ObjectId,                  // ref: User (HR)
  isArchived: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 8.3 CompetencyFramework

```js
{
  _id: ObjectId,
  name: String,
  competencies: [
    {
      _id: ObjectId,
      name: String,                     // e.g., "Technical Excellence"
      description: String,
      weight: Number,                   // percentage, all must sum to 100
      applicableRoles: [String]
    }
  ],
  createdBy: ObjectId,
  createdAt: Date,
  updatedAt: Date
}
```

### 8.4 Review

```js
{
  _id: ObjectId,
  cycleId: ObjectId,                    // ref: Cycle
  revieweeId: ObjectId,                 // ref: User (who is being reviewed)
  reviewerId: ObjectId,                 // ref: User (who wrote the review)
  type: { type: String, enum: ['self', 'peer', 'manager'] },
  status: { type: String, enum: ['draft', 'submitted'] },
  competencyRatings: [
    {
      competencyId: ObjectId,
      rating: Number,                   // 1–5
      comment: String
    }
  ],
  freeText: {
    accomplishments: String,
    areasForGrowth: String,
    supportNeeded: String
  },
  overallScore: Number,                 // computed: weighted average
  improvementPlan: {
    areas: String,
    actionSteps: String,
    support: String,
    timeline: String,
    status: { type: String, enum: ['draft','shared','in_progress','completed'] }
  },
  privateNotes: String,                 // manager only, not shown to employee
  submittedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### 8.5 Goal

```js
{
  _id: ObjectId,
  title: String,
  description: String,
  ownerId: ObjectId,                    // ref: User
  category: { type: String, enum: ['personal_dev', 'team', 'company_okr'] },
  linkedOKRId: ObjectId,               // optional, ref: Goal (company-level)
  dueDate: Date,
  progress: { type: Number, min: 0, max: 100, default: 0 },
  status: {
    type: String,
    enum: ['not_started','in_progress','at_risk','completed','dropped'],
    default: 'not_started'
  },
  checkIns: [
    {
      note: String,
      progress: Number,
      createdAt: Date
    }
  ],
  isArchived: { type: Boolean, default: false },
  createdAt: Date,
  updatedAt: Date
}
```

### 8.6 Nomination

```js
{
  _id: ObjectId,
  cycleId: ObjectId,
  revieweeId: ObjectId,                 // who is being nominated
  nominatedPeerIds: [ObjectId],         // peers nominated to review
  approvedByManagerId: ObjectId,
  status: { type: String, enum: ['pending_approval','approved'] },
  createdAt: Date
}
```

### 8.7 Notification

```js
{
  _id: ObjectId,
  userId: ObjectId,                     // recipient
  type: String,                         // e.g., 'cycle_phase_open'
  title: String,
  body: String,
  link: String,                         // frontend route to navigate to
  isRead: { type: Boolean, default: false },
  createdAt: Date
}
```

---

## 9. Frontend Architecture (React + Vite)

### 9.1 Tech Stack

| Package | Purpose |
|---------|---------|
| `react@18` | UI framework |
| `vite@5` | Dev server and bundler |
| `react-router-dom@6` | Client-side routing |
| `zustand` | Global state management |
| `axios` | HTTP client with interceptors |
| `recharts` | Performance trend charts and heatmaps |
| `react-hook-form` | Form state management |
| `zod` | Form validation schemas |
| `date-fns` | Date formatting |
| `tailwindcss` | Utility-first styling |
| `html2canvas` | Chart export to PNG |

### 9.2 Route Structure

```
/                          → Redirect based on role
/login                     → LoginPage
/register                  → RegisterPage

/dashboard                 → DashboardPage (all roles)
/cycles                    → ReviewCyclesPage
/cycles/:id                → CycleDetailPage

/self-assessment/:cycleId  → SelfAssessmentPage (employee)
/peer-reviews              → PeerReviewListPage (employee)
/peer-reviews/:cycleId/:revieweeId → PeerReviewFormPage

/evaluations               → EvaluationListPage (manager)
/evaluations/:cycleId/:userId → EvaluationDetailPage (manager)
/calibration/:cycleId      → CalibrationPage (manager + HR)

/goals                     → GoalsPage (all roles)
/goals/team                → TeamGoalsPage (manager)

/analytics                 → AnalyticsPage (all roles, scoped by role)
/analytics/:userId         → EmployeeTrendPage

/hr/config                 → HRConfigPage (HR only)
/hr/cycles/new             → CreateCyclePage (HR only)

/profile                   → ProfilePage
/notifications             → NotificationsPage
```

### 9.3 State Management (Zustand)

```js
// stores/authStore.js
{
  user: null,
  token: null,
  isAuthenticated: false,
  login: (user, token) => ...,
  logout: () => ...
}

// stores/cycleStore.js
{
  activeCycle: null,
  cycles: [],
  setActiveCycle: (cycle) => ...,
  fetchCycles: () => ...
}

// stores/notificationStore.js
{
  notifications: [],
  unreadCount: 0,
  markAsRead: (id) => ...
}
```

### 9.4 Axios Instance

```js
// services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,   // for httpOnly refresh token cookie
});

// Attach access token to every request
api.interceptors.request.use(config => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto refresh on 401
api.interceptors.response.use(
  res => res,
  async err => {
    if (err.response?.status === 401) {
      const { data } = await axios.post('/api/auth/refresh-token', {}, { withCredentials: true });
      useAuthStore.getState().login(data.user, data.accessToken);
      return api(err.config);
    }
    return Promise.reject(err);
  }
);
```

---

## 10. Non-Functional Requirements

### 10.1 Performance

| Requirement | Target |
|-------------|--------|
| API response time (P95) | < 300ms |
| Dashboard page load | < 2 seconds |
| Chart render time | < 1.5 seconds |
| Concurrent users supported | 500 |

### 10.2 Security

| Requirement | Implementation |
|-------------|----------------|
| Password hashing | `bcryptjs`, 12 salt rounds |
| Token authentication | JWT (access 15 min) + refresh token in `httpOnly` cookie |
| Role-based access control | Middleware guard on every protected route |
| Input validation | `zod` on frontend + backend |
| XSS prevention | `helmet.js` + `express-validator` |
| CORS | Whitelist of allowed origins only |
| Rate limiting | `express-rate-limit`: 100 req/15 min per IP |
| Peer review anonymity | Reviewer ID stored but never returned to non-HR roles |

### 10.3 Scalability

- MongoDB Atlas with horizontal scaling via sharding on `cycleId`
- Stateless Express API — deployable behind a load balancer
- Static frontend deployable on **Vercel** or **Netlify**

### 10.4 Accessibility

- WCAG 2.1 AA compliance
- All form fields have visible labels and ARIA attributes
- Keyboard navigable review forms and goal forms
- Colour contrast ratio ≥ 4.5:1 throughout

### 10.5 Browser Support

| Browser | Minimum Version |
|---------|----------------|
| Chrome | 110+ |
| Firefox | 110+ |
| Safari | 16+ |
| Edge | 110+ |

---

## 11. Milestones & Timeline

| Phase | Milestone | Duration | Target Date |
|-------|-----------|----------|-------------|
| **Phase 1** | Project setup, auth, user management, HR config | 2 weeks | Week 2 |
| **Phase 2** | Cycle management, self-assessment module | 2 weeks | Week 4 |
| **Phase 3** | Peer review, nominations, anonymity logic | 2 weeks | Week 6 |
| **Phase 4** | Manager evaluation, improvement plans | 2 weeks | Week 8 |
| **Phase 5** | Goal tracking, OKR linking, check-ins | 1.5 weeks | Week 9.5 |
| **Phase 6** | Calibration module, analytics, trend charts | 2 weeks | Week 11.5 |
| **Phase 7** | Notifications, email reminders, polishing | 1.5 weeks | Week 13 |
| **Phase 8** | QA, performance testing, bug fixes | 1 week | Week 14 |
| **Launch** | Production deployment | — | Week 14 |

---

## 12. Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Anonymity breach in peer reviews | Medium | High | Never expose `reviewerId` in API responses; encrypt IDs |
| Low review completion rates | Medium | High | Automated reminders via cron + in-app nudges |
| MongoDB performance on large orgs | Low | Medium | Indexes on `cycleId`, `userId`, `type`; aggregation pipeline optimisation |
| Scope creep from stakeholders | High | Medium | Lock scope per sprint; change requests go through a formal process |
| JWT token leakage | Low | High | Short expiry (15 min) + `httpOnly` cookie for refresh token |
| Calibration data inconsistency | Medium | Medium | DB transactions on calibration adjustment writes |

---

## 13. Out of Scope

The following features are **explicitly out of scope** for v1.0 and will be considered for v2.0:

- **AI-generated review summaries** (planned for v2.0 using LLM APIs)
- **HRIS integrations** (BambooHR, Workday, Darwinbox)
- **SSO / SAML** authentication
- **Mobile native app** (iOS / Android)
- **360° upward reviews** (employees reviewing their managers)
- **Compensation management** linked to performance ratings
- **Multi-language / i18n support**
- **White-label / custom branding** per organisation

---

## 14. Appendix — Glossary

| Term | Definition |
|------|------------|
| **360° Review** | A performance evaluation method collecting feedback from the employee, peers, and their manager |
| **Competency Framework** | A structured set of skills/behaviours with defined weights used to evaluate employees |
| **Calibration** | A session where managers review and adjust ratings to ensure fairness and consistency |
| **OKR** | Objectives and Key Results — a goal-setting framework linking individual work to company strategy |
| **Improvement Plan** | A structured document written by the manager outlining areas for development and action steps |
| **Phase** | A time-boxed stage within a review cycle (e.g., Self-Assessment, Peer Review) |
| **Anonymity** | When enabled, peer reviewers' identities are hidden from the reviewee and their manager |
| **Trend Chart** | A line graph showing an employee's performance scores across multiple past review cycles |
| **HR Admin** | A platform role with full access to configure cycles, frameworks, and all employee data |
| **JWT** | JSON Web Token — a compact, signed token used for stateless authentication |
| **Vite** | A fast frontend build tool and dev server optimised for React |
| **Mongoose** | An ODM (Object Document Mapper) for MongoDB, used in the Node.js backend |

---

*End of Document — PerformIQ PRD v1.0.0*

> 💡 **Next Steps:** Share this PRD with your tech lead and designer for sprint planning. Break Phase 1 into individual GitHub issues and assign story points before kickoff.
