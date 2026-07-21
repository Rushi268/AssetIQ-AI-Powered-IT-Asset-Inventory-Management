# AssetIQ — AI-Powered IT Asset & Inventory Management System

**A full-stack MERN application for tracking, allocating, and maintaining an organization's IT assets — from onboarding an employee's first laptop to retiring it years later.**

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [System Architecture](#3-system-architecture)
4. [System Workflow / Project Flow](#4-system-workflow--project-flow)
5. [Project Folder Structure](#5-project-folder-structure)
6. [Module and Component Explanation](#6-module-and-component-explanation)
7. [Application Pages Explanation](#7-application-pages-explanation)
8. [Coding Practices and Concepts Used](#8-coding-practices-and-concepts-used)
9. [Phase-wise Development Implementation](#9-phase-wise-development-implementation)
10. [Database Design](#10-database-design)
11. [API Documentation](#11-api-documentation)
12. [Security Implementation](#12-security-implementation)
13. [Testing and Debugging](#13-testing-and-debugging)
14. [Running the Project](#14-running-the-project)

---

## 1. Project Overview

### 1.1 Problem Statement

Most small-to-mid-sized organizations track IT assets (laptops, monitors, peripherals) in spreadsheets. This breaks down quickly: nobody has a single source of truth for who has what, warranty dates go untracked until something breaks, asset requests happen over email or chat with no audit trail, and IT admins have no visibility into maintenance patterns until a device fails.

### 1.2 Motivation

This project was built to solve that problem with a proper, purpose-built system rather than a general-purpose spreadsheet — while also serving as a complete demonstration of practical full-stack MERN engineering: authentication, role-based access control, file handling, relational data modeling in a NoSQL database, and a real (not decorative) AI integration.

### 1.3 Proposed Solution

A two-role web application:
- **Admins** get full visibility and control: manage the asset inventory, manage employee accounts, approve or reject asset requests, resolve maintenance tickets, and view analytics — including an AI-generated written report summarizing the state of the whole system.
- **Employees** get a focused, self-service view: see only what's assigned to them, request new equipment when they need it, and report problems without going through email.

### 1.4 Key Objectives

- Give a company one place to see every asset's status, owner, and history.
- Replace ad-hoc asset requests with a trackable approve/reject workflow.
- Replace ad-hoc "my laptop is broken" messages with a structured ticket system that automatically reflects on the asset's own status.
- Surface warranty and maintenance risk before it becomes an emergency.
- Give an admin a plain-English summary of system health without them having to interpret raw charts themselves.

### 1.5 Real-World Use Cases

- A new employee joins → requests a laptop → admin approves and assigns a specific unit from inventory → asset history begins.
- An employee's monitor stops working → raises a maintenance ticket → asset automatically flips to "Under Maintenance" → admin resolves it → asset automatically returns to "Assigned".
- An admin wants a monthly health check → opens the dashboard → generates an AI report summarizing allocation trends, maintenance load, and warranty risk in seconds instead of manually reading through spreadsheets.

### 1.6 Major Features and Capabilities

- JWT-based authentication with two roles (Admin, Employee)
- Full asset CRUD with image/invoice file uploads, search, filtering, and pagination
- Employee directory with per-employee asset visibility
- Asset request → approve/reject → allocation workflow
- Maintenance ticket system with automatic asset status synchronization
- Analytics dashboard: summary metrics, category/department charts, warranty risk alerts
- AI-generated system report built from the same live analytics data
- Fully responsive UI with role-aware navigation

---

## 2. Technology Stack

### 2.1 Frontend

| Technology | Role | Why it was chosen |
|---|---|---|
| **React (Vite)** | UI library + build tool | Component-based UI matches the app's repeating patterns (asset cards, forms, tables). Vite gives near-instant dev server start and HMR, much faster than older tooling for a project this size. |
| **React Router** | Client-side routing | Handles navigating between pages without full reloads, and (via `ProtectedRoute`) enforces role-based access on the frontend. |
| **Tailwind CSS** | Styling | Utility classes keep styling co-located with markup — no separate CSS files to keep in sync, and it enforces visual consistency (spacing, color palette) across dozens of components with minimal custom CSS. |
| **Axios** | HTTP client | Its interceptor system is the backbone of the app's auth handling — one place to attach the JWT to every request and to catch expired sessions globally. |
| **Recharts** | Data visualization | Used on the dashboard for the category pie chart and department bar chart — a React-native charting library that integrates directly as components rather than imperative canvas code. |

### 2.2 Backend

| Technology | Role | Why it was chosen |
|---|---|---|
| **Node.js** | Runtime | JavaScript on both frontend and backend means one language, one mental model, shared JSON structures without translation. |
| **Express** | Web framework | Minimal and unopinionated — routes, middleware, and controllers are all explicit and visible, nothing "magic" happening behind the scenes. |
| **Mongoose** | MongoDB ODM | Gives schema definition, validation, and relationships (via `ObjectId` refs + `.populate()`) on top of MongoDB's native flexibility. |
| **jsonwebtoken (JWT)** | Authentication | Stateless auth — the server doesn't need to store sessions; the token itself carries identity and role, verified on every request. |
| **bcryptjs** | Password hashing | Industry-standard one-way hashing so plaintext passwords are never stored, never logged, never recoverable. |
| **Multer** | File uploads | Handles multipart form data for asset images/invoices, with type and size validation before anything touches disk. |
| **Helmet** | HTTP security headers | One line of middleware that removes/sets several security-relevant headers by default. |
| **CORS** | Cross-origin control | The frontend (port 5173) and backend (port 5000) are different origins in development; `cors` explicitly allows the frontend's origin to call the API. |
| **Morgan** | Request logging | Console-logs every incoming request in development, useful for debugging without a dedicated logging service. |

### 2.3 Database

| Technology | Role |
|---|---|
| **MongoDB** | Primary data store. Chosen because the data (assets, requests, tickets) is naturally document-shaped, and relationships between users/assets/requests/tickets are shallow enough that Mongoose's `.populate()` covers them without needing SQL joins. |

### 2.4 AI Integration

This project does **not** include a custom-trained machine learning model. Instead, it integrates a **hosted large language model (LLM)** for one specific, genuinely useful feature: turning raw analytics numbers into a written report.

| Technology | Role | Why it was chosen |
|---|---|---|
| **Groq API** | LLM inference | Groq offers a free tier with fast inference and an OpenAI-compatible request format, so no SDK is needed — a single `fetch()` call is enough. |
| **llama-3.3-70b-versatile** | The specific model used | A capable, general-purpose open-weight model available on Groq's free tier, well-suited to structured report writing from JSON input. |

The AI feature is entirely **optional and isolated**: if no API key is configured, the rest of the application is completely unaffected — the endpoint simply returns a clear "not configured" message instead of crashing or degrading anything else.

### 2.5 Development Tools

| Tool | Purpose |
|---|---|
| **nodemon** | Auto-restarts the backend server on file changes during development |
| **oxlint** | Fast linter for the frontend, catching unused imports and common React mistakes |
| **Vite dev server** | Hot module reloading for the frontend during development |
| **Git** | Version control |

### 2.6 Deployment Tools (planned, not yet executed)

| Tool | Intended Role |
|---|---|
| **MongoDB Atlas** | Managed, free-tier MongoDB hosting |
| **Render** | Backend hosting (Express API) |
| **Vercel** | Frontend hosting (static React build) |

---

## 3. System Architecture

### 3.1 High-Level Architecture

```
+-----------------------+
|   Browser (Client)    |
|                        |
|   React SPA (Vite)     |
|   - Pages, Components  |
|   - AuthContext        |
|   - Axios instance     |
+-----------+------------+
            |  HTTPS / REST (JSON)
            |  Authorization: Bearer <JWT>
            v
+------------------------+
|   Express API Server    |
|                          |
|   app.js (middleware,    |
|   routes registered)     |
|            |              |
|            v              |
|   routes/ -> middleware/  |
|   -> controllers/         |
+-----------+--------------+
            |  Mongoose queries
            v
+------------------------+
|      MongoDB             |
|   users, assets,          |
|   assetrequests, tickets  |
+------------------------+
            ^
            | (optional, only for AI report)
            |
+------------------------+
|   Groq LLM API            |
|   (external, hosted)       |
+------------------------+
```

### 3.2 Frontend Architecture

The frontend is a **single-page application (SPA)**. `main.jsx` mounts one root component tree: `BrowserRouter` -> `AuthProvider` -> `App`. `App.jsx` contains every `<Route>` definition directly — the entire site map is readable in one file.

Three layers make up the UI:
- **Pages** (`src/pages/`) — one file per screen, each responsible for its own data fetching (via `useEffect`) and local state (via `useState`).
- **Components** (`src/components/`) — small, reusable, presentation-focused pieces (`Input`, `Button`, `StatusBadge`, etc.) with no data-fetching logic of their own; they receive data via props.
- **Layouts** (`src/layouts/`) — `AdminLayout` and `EmployeeLayout` wrap their respective pages with a shared `Navbar` and consistent page padding, using React Router's `<Outlet />` to render whichever child page is active.

State is intentionally minimal: one global `AuthContext` (who's logged in) plus local `useState` per page. There is no Redux, no global store — the app's data doesn't need to be shared across unrelated parts of the tree, so a heavier state management library would add complexity without solving a real problem here.

### 3.3 Backend Architecture

The backend follows the **MVC (Model-View-Controller) pattern**, adapted for an API (React is the "view" — it lives in a separate application):

```
HTTP Request
     |
     v
routes/*.js          -> matches the URL + HTTP method to a controller function
     |
     v
middleware (if any)   -> protect (verifies JWT) -> adminOnly (checks role)
     |
     v
controllers/*.js      -> the actual business logic: talks to models, sends the response
     |
     v
models/*.js           -> Mongoose schema definitions, talk to MongoDB
```

`app.js` and `server.js` are deliberately separate:
- **`app.js`** defines the Express application — every middleware and every route lives here. It never starts a server.
- **`server.js`** is the entry point — it loads environment variables, connects to MongoDB, then starts `app.js` listening on a port. Its only job is startup sequencing.

**No global error-handling middleware and no async-wrapper utility function exist in this codebase.** Every controller function is a plain `async` function using its own `try/catch` block and sending its own response directly. This was a deliberate simplicity choice: any single controller function can be read top-to-bottom with zero hidden behavior in another file.

### 3.4 Database Architecture

Four collections, related via Mongoose `ObjectId` references rather than embedding, because each entity (user, asset, request, ticket) has an independent lifecycle and is queried independently:

```
User --+
       +--< Asset.assignedTo
       +--< AssetRequest.requestedBy
       +--< Ticket.createdBy

Asset --+
        +--< AssetRequest.resolvedAsset
        +--< Ticket.asset
```

Relationships are read using Mongoose's `.populate()` — e.g. `Asset.find().populate('assignedTo', 'name email department')` returns each asset with the assigned user's basic info embedded in the response, without a manual join.

### 3.5 AI Processing Layer

There is no persistent AI "layer" — it's a single request/response round trip, triggered on demand:

1. Admin clicks **Generate Report** on the dashboard.
2. Backend's `buildSummary()` (the same function powering the analytics dashboard) computes fresh aggregate numbers from MongoDB.
3. That summary is serialized into a structured prompt.
4. The prompt is sent to Groq's chat completions endpoint.
5. The model's text response is returned as-is to the frontend and displayed.

No data is stored from this interaction, no model is fine-tuned, and no user data beyond aggregate counts (never individual names or personal details) is sent externally.

### 3.6 Communication Between Layers

- **Frontend <-> Backend:** REST over HTTPS, JSON payloads, JWT bearer token authentication, CORS-restricted to the frontend's origin.
- **Backend <-> Database:** Mongoose ODM over MongoDB's native driver.
- **Backend <-> AI service:** Plain HTTPS `fetch()` to Groq's OpenAI-compatible REST endpoint — no persistent connection, no SDK dependency.

### 3.7 Request Flow Example (end to end)

**Scenario: An employee raises a maintenance ticket.**

1. Employee fills out the ticket form in `EmployeeTickets.jsx`, clicks submit.
2. `ticketService.createTicket()` calls `POST /api/tickets` via the shared Axios instance, which automatically attaches `Authorization: Bearer <token>`.
3. Express receives the request -> `helmet`, `cors`, `express.json()` middleware run -> matches `POST /api/tickets` in `ticketRoutes.js`.
4. `authMiddleware.protect` verifies the JWT, attaches the real user document to `req.user`.
5. `ticketController.createTicket` runs: verifies the asset is actually assigned to this employee (`403` if not), creates the `Ticket` document, and updates the linked `Asset`'s status to `"Under Maintenance"`.
6. Response (`201` + the created ticket) flows back through Express -> Axios -> the React component, which updates local state and re-renders the ticket list.

---

## 4. System Workflow / Project Flow

### 4.1 User Interaction Flow

```
Visit site -> no token found -> redirected to /login
   |
   +-- Register (new account, defaults to role "employee")
   |       or
   +-- Login (existing account)
            |
            v
   Redirected based on role:
      admin -> /admin (Dashboard)
      employee -> /employee (My Assets)
```

### 4.2 Authentication Flow

1. `POST /api/auth/register` or `/login` — backend verifies/creates the user, hashes the password with bcrypt on save, and on successful login compares the submitted password against the stored hash via `user.matchPassword()`.
2. On success, `generateToken(userId, role)` signs a JWT (`{ id, role }`, expires per `JWT_EXPIRE`).
3. Frontend receives `{ token, ...user }`, stores it in `localStorage` and in `AuthContext`.
4. Every subsequent request automatically includes the token via an Axios request interceptor.
5. If the backend ever returns `401` (invalid/expired token), an Axios response interceptor clears `localStorage` and redirects to `/login` — handled globally, once, not per-component.

### 4.3 Authorization Flow

Two independent layers enforce the same rule, deliberately redundant:

- **Frontend:** `ProtectedRoute.jsx` reads the logged-in user's role from `AuthContext`. No user -> redirect to `/login`. Wrong role for this section -> redirect to their own dashboard.
- **Backend:** `authMiddleware.protect` (valid token?) and `authMiddleware.adminOnly` (is this user an admin?) run before any protected controller. Additionally, some controllers (like `assetController.getAssets`) apply *data-level* scoping — an employee calling the exact same endpoint an admin uses will only ever receive assets assigned to themselves, enforced in the query itself, not just the route.

This means the backend rule holds even if someone bypasses the UI entirely and calls the API directly.

### 4.4 Data Processing Flow (example: asset search/filter)

`GET /api/assets?search=dell&status=Available&category=Laptop&page=1&limit=10` -> `assetController.getAssets` builds a MongoDB filter object incrementally, only adding conditions for query params that were actually provided, then runs `Asset.find(filter).populate(...).sort(...).skip(...).limit(...)` alongside a `countDocuments(filter)` call to compute pagination metadata — all combined into one JSON response the frontend renders directly.

### 4.5 API Request-Response Lifecycle

Every request follows the same shape:
```
Client -> Axios (attaches JWT) -> Express middleware chain ->
route match -> auth middleware -> controller (try/catch) ->
Mongoose query -> MongoDB -> controller formats response ->
JSON back to client -> Axios resolves/rejects promise ->
component updates state
```

### 4.6 AI Workflow / Report Generation Flow

```
Admin clicks "Generate Report"
     |
     v
POST /api/ai/report (admin-only)
     |
     v
Is GROQ_API_KEY configured?
     |
     +-- No -> 503 "not configured" (graceful, no crash)
     |
     +-- Yes -> buildSummary() computes fresh analytics
                     |
                     v
              Prompt built from that JSON data
                     |
                     v
              POST to Groq chat completions API
                     |
                     v
              Model returns structured text report
                     |
                     v
              Returned to frontend, displayed as-is
```

---

## 5. Project Folder Structure

```
assetiq/
├── LICENSE
├── README.md
├── .gitignore
│
├── server/                        # Express + MongoDB backend
│   ├── config/
│   │   └── db.js                   # Connects to MongoDB via Mongoose
│   ├── controllers/                # Business logic - one file per feature
│   │   ├── authController.js        # register, login, getMe
│   │   ├── userController.js        # admin: list/view/edit employees
│   │   ├── assetController.js       # asset CRUD, search/filter/pagination
│   │   ├── requestController.js     # asset request workflow
│   │   ├── ticketController.js      # maintenance tickets + asset sync
│   │   ├── analyticsController.js   # dashboard aggregation queries
│   │   └── aiController.js          # AI report generation (Groq)
│   ├── middleware/
│   │   ├── authMiddleware.js        # protect (JWT check), adminOnly (role check)
│   │   └── uploadMiddleware.js      # Multer config for file uploads
│   ├── models/                     # Mongoose schemas
│   │   ├── User.js
│   │   ├── Asset.js
│   │   ├── AssetRequest.js
│   │   └── Ticket.js
│   ├── routes/                     # URL -> controller mappings
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── assetRoutes.js
│   │   ├── requestRoutes.js
│   │   ├── ticketRoutes.js
│   │   ├── analyticsRoutes.js
│   │   └── aiRoutes.js
│   ├── utils/
│   │   └── generateToken.js         # signs a JWT for a given user id + role
│   ├── uploads/                    # uploaded asset images/invoices (gitignored contents)
│   ├── app.js                      # Express app: middleware + all routes
│   ├── server.js                   # entry point: env, DB connect, start server
│   ├── .env.example                 # template for required environment variables
│   └── package.json
│
└── client/                        # React (Vite) frontend
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── components/              # ALL reusable UI pieces, flat (no subfolders)
    │   │   ├── Input.jsx
    │   │   ├── Button.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── BrandPanel.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── StatusBadge.jsx
    │   │   ├── SummaryCard.jsx
    │   │   ├── Loader.jsx
    │   │   ├── AssetForm.jsx
    │   │   └── AssetTable.jsx
    │   ├── pages/                   # ALL full pages, flat
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AssetList.jsx
    │   │   ├── AssetDetail.jsx
    │   │   ├── EmployeeList.jsx
    │   │   ├── EmployeeDetail.jsx
    │   │   ├── RequestQueue.jsx
    │   │   ├── TicketBoard.jsx
    │   │   ├── EmployeeDashboard.jsx
    │   │   ├── RequestAsset.jsx
    │   │   └── EmployeeTickets.jsx
    │   ├── layouts/
    │   │   ├── AdminLayout.jsx
    │   │   └── EmployeeLayout.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx       # the ONLY React Context in the app
    │   ├── services/                # one file per feature, wraps Axios calls
    │   │   ├── api.js                 # shared Axios instance (token + 401 handling)
    │   │   ├── authService.js
    │   │   ├── userService.js
    │   │   ├── assetService.js
    │   │   ├── requestService.js
    │   │   ├── ticketService.js
    │   │   ├── analyticsService.js
    │   │   └── aiService.js
    │   ├── App.jsx                   # every <Route> defined here
    │   ├── main.jsx                  # entry point: BrowserRouter + AuthProvider
    │   └── index.css                 # single line: @import "tailwindcss";
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

### 5.1 Why This Structure Was Chosen

- **Flat `components/` and `pages/` folders** (no `components/common/`, `pages/admin/` subfolders) — every file is exactly one level deep from its category, so there's never a "which subfolder is this in?" question. This was a deliberate simplification made after starting with a more nested structure that proved harder to navigate at this project's size.
- **`app.js` / `server.js` split** — isolates "what the app is" (routes, middleware) from "how it starts" (env, DB, listen).
- **No `services/` layer on the backend** — controllers talk to Mongoose models directly. At this project's scale, an extra service layer would be indirection without payoff; the business logic isn't complex enough to need separating from the HTTP handling.
- **`utils/` kept minimal** — only `generateToken.js`, because it's the one piece of logic genuinely reused across two controllers (register and login).

---

## 6. Module and Component Explanation

### 6.1 Frontend Modules

**Pages** — each page owns its own data fetching (`useEffect` + a service function) and local UI state (`useState`). No page fetches data on behalf of another page.

**Components** — pure/presentational where possible:
- `Input.jsx`, `Button.jsx` — the base form building blocks, used by every form in the app so styling and behavior (like the loading-disabled state) stay consistent.
- `StatusBadge.jsx` — one generic colored-pill component that renders correctly for asset statuses, request statuses, ticket statuses, *and* priority levels, driven by a single style lookup object.
- `AssetForm.jsx` — one component serving both "Add Asset" and "Edit Asset" — determined by whether an `asset` prop was passed in.
- `AssetTable.jsx` — pure display: given a list of assets and two callbacks (`onEdit`, `onDelete`), it renders rows. It does not fetch data itself.
- `ProtectedRoute.jsx` — a route-level gatekeeper component using React Router's `<Outlet />` pattern.
- `Loader.jsx` — a shared spinner used across all ten data-fetching pages instead of each page implementing its own loading UI.

**Hooks** — no custom hooks beyond React Router's and the app's own `useAuth()` (exported from `AuthContext.jsx`). `useAuth()` gives any component access to `{ user, login, register, logout }` without prop drilling.

**State management** — `AuthContext` (global) + `useState`/`useCallback` (local per page). Deliberately no Redux/Zustand — the data doesn't need cross-tree sharing beyond auth state.

**API integration** — every network call goes through `services/*.js`, never directly through `axios` inside a component. This means a component like `AssetList.jsx` calls `getAssets({...})` and never needs to know the URL, method, or header details.

**Routing** — all routes defined in `App.jsx`, nested under `ProtectedRoute` + layout components so role protection and shared navigation apply automatically to every child page.

### 6.2 Backend Modules

**Routes** — thin mapping files; each line is `router.METHOD(path, [middleware...], controllerFunction)`.

**Controllers** — the actual logic. Every function follows the same shape: validate input -> query the database -> respond, wrapped in `try/catch`.

**Models** — Mongoose schemas with field-level validation (`required`, `enum`, `unique`) so invalid data is rejected before it reaches business logic. `User.js` also defines a `pre('save')` hook (auto-hashes passwords) and an instance method `matchPassword()`.

**Middleware:**
- `authMiddleware.protect` — verifies the JWT, loads the real user from the database, attaches it to `req.user`.
- `authMiddleware.adminOnly` — checks `req.user.role === 'admin'`, must run after `protect`.
- `uploadMiddleware` — configures Multer's disk storage, filename strategy (timestamp-prefixed to avoid collisions), file type filter, and size limit.

**Authentication system** — fully described in Section 4.2 and Section 12.

**Business logic highlights** (the parts that go beyond simple CRUD):
- `requestController.approveRequest` — updates *two* documents in sequence: the chosen `Asset` (status -> Assigned, `assignedTo` set) and the `AssetRequest` (status -> Approved, `resolvedAsset` linked).
- `ticketController.createTicket` / `updateTicketStatus` — keeps `Ticket.status` and `Asset.status` in sync: opening a ticket marks the asset "Under Maintenance"; resolving it restores "Assigned" or "Available" depending on whether the asset still has an owner.
- `analyticsController.buildSummary` — six aggregation queries run in parallel via `Promise.all`, including a `$lookup` (join) from `assets` to `users` to compute department-wise allocation, since `department` lives on `User`, not `Asset`.

### 6.3 AI Module

- **Input:** the same JSON object `analyticsController.buildSummary()` produces for the dashboard.
- **Prompt construction:** a fixed instruction template (`aiController.buildPrompt`) asks the model to write specific named sections (Asset Overview, Allocation Trends, Maintenance Health, Warranty & Lifecycle Risk, Recommendations) and explicitly instructs it not to invent numbers not present in the data.
- **Inference:** one `fetch()` call to Groq's `/openai/v1/chat/completions` endpoint.
- **Output:** raw text returned to the frontend and rendered with `whitespace-pre-wrap` — no parsing, no post-processing.
- **Explainability:** since the report is generated directly from the same numbers visible on the dashboard (not a black-box prediction), any admin can cross-check every claim in the report against the charts right above it.
- There is no training or fine-tuning step in this project — the "AI/ML" component is entirely inference against a pre-trained, third-party-hosted model.

---

## 7. Application Pages Explanation

| Page | Purpose | Key UI Components | Backend API(s) | Data Displayed |
|---|---|---|---|---|
| **Login** | Authenticate an existing user | `Input`, `Button`, `BrandPanel` | `POST /api/auth/login` | Login form only |
| **Register** | Create a new (employee) account | `Input`, `Button`, `BrandPanel` | `POST /api/auth/register` | Registration form only |
| **AdminDashboard** | Admin landing page: system overview | `SummaryCard`, Recharts `PieChart`/`BarChart`, `Loader`, `Button` | `GET /api/analytics/summary`, `POST /api/ai/report` | Total/available/assigned asset counts, pending requests, open tickets, warranty risk, category/department charts, AI report text |
| **AssetList** | Browse, search, filter, manage all assets | `AssetTable`, `AssetForm`, `Loader` | `GET/POST/PUT/DELETE /api/assets` | Paginated asset table with search + status/category filters |
| **AssetDetail** | Full detail view of one asset | `StatusBadge`, `Loader` | `GET /api/assets/:id` | All asset fields, uploaded image, invoice link, assigned user |
| **EmployeeList** | Browse all employees | plain table, `Loader` | `GET /api/users` | Name, email, department per employee |
| **EmployeeDetail** | One employee's profile + their assets | `StatusBadge`, `Loader` | `GET /api/users/:id`, `GET /api/assets?assignedTo=` | Employee info, list of assigned assets |
| **RequestQueue** | Admin reviews pending asset requests | `StatusBadge`, `Button`, approve modal | `GET /api/requests`, `PUT /api/requests/:id/approve`, `PUT /api/requests/:id/reject` | All requests with status; approve modal lists matching available assets |
| **TicketBoard** | Admin manages all maintenance tickets | `StatusBadge`, status `<select>`, `Loader` | `GET /api/tickets`, `PUT /api/tickets/:id` | All tickets, asset, requester, priority, status, resolution notes |
| **EmployeeDashboard** ("My Assets") | Employee's own assigned assets | `StatusBadge`, `Loader` | `GET /api/assets` (auto-scoped) | Cards for each asset currently assigned to the logged-in employee |
| **RequestAsset** | Submit + track asset requests | `Button`, `StatusBadge`, `Loader` | `POST /api/requests`, `GET /api/requests/my` | Request form + history of the employee's own requests |
| **EmployeeTickets** | Raise + track maintenance tickets | `Button`, `StatusBadge`, `Loader` | `POST /api/tickets`, `GET /api/tickets/my`, `GET /api/assets` | Ticket form (asset dropdown from own assets) + ticket history |

---

## 8. Coding Practices and Concepts Used

| Concept | Where it's used | Why |
|---|---|---|
| **MVC Architecture** | Entire backend (`models/`, `controllers/`, `routes/`) | Separates data shape, business logic, and URL mapping into distinct, independently understandable layers |
| **REST API Design** | Every backend route | Predictable resource-based URLs (`/api/assets/:id`), correct HTTP verbs (GET/POST/PUT/DELETE), consistent JSON responses |
| **JWT Authentication** | `authController`, `authMiddleware`, `generateToken.js` | Stateless auth — no server-side session storage needed; token carries identity + role |
| **Role-Based Access Control (RBAC)** | `adminOnly` middleware, role-scoped queries in `assetController`, `ProtectedRoute.jsx` | Two distinct permission levels enforced both server-side (unavoidable) and client-side (better UX) |
| **Middleware Pattern** | `authMiddleware`, `uploadMiddleware`, plus Express's own (`helmet`, `cors`, `express.json`) | Cross-cutting concerns (auth checks, file parsing, security headers) applied to many routes without repeating code in every controller |
| **Error Handling** | `try/catch` in every controller | No error escapes silently; every failure path returns an explicit status code and message |
| **Input Validation** | Mongoose schema-level (`required`, `enum`, `unique`) + manual checks in controllers (e.g. "please provide a category and reason") | Two layers: schema catches structural issues, controllers catch business-rule issues (like ownership checks) |
| **Database Schema Design** | `models/*.js` | Normalized via `ObjectId` references rather than deep embedding, since each entity has an independent lifecycle |
| **CRUD Operations** | `assetController` (full CRUD), `userController` (read/update), `requestController`/`ticketController` (create/read/update, no delete by design — history should persist) | Standard operations, implemented consistently across every resource |
| **Async/Await** | Every controller and every service function | Cleaner than callback or raw `.then()` chains, and pairs naturally with `try/catch` |
| **API Communication Layer** | `services/*.js` on the frontend | Components never call `axios` directly — every network call goes through a named function describing intent (`getAssets`, `approveRequest`) |
| **Component-Based Architecture** | Entire frontend | UI broken into small, single-purpose, reusable pieces |
| **Security Practices** | Section 12 (below) | Password hashing, JWT expiry, environment-based secrets, RBAC, file type/size validation |
| **Clean Code Practices** | Consistent naming, one responsibility per function, no deeply nested logic, comments only where they add real understanding | Keeps every file readable without needing outside context |
| **Environment Configuration** | `.env` / `.env.example` on both client and server | Secrets and environment-specific values (DB URI, JWT secret, API URL) never hardcoded, never committed |
| **Git Workflow** | `.gitignore` excluding `node_modules`, `.env`, `dist`, uploaded files; single clean initial commit | Standard hygiene for a shareable, cloneable repository |

---

## 9. Phase-wise Development Implementation

### Phase 1 — Project Planning & Initial Setup
**What:** Scaffolded two independent applications (Express backend, Vite/React frontend), established the MVC folder skeleton, connected them with a basic health-check endpoint.
**Why:** Prove the foundation works — network connectivity, environment configuration, folder structure — before any feature logic is added on top.
**Tech/concepts:** Express app initialization, Vite scaffolding, Tailwind setup, environment variables, CORS.
**Challenge solved:** Establishing a clean `app.js`/`server.js` split and a flat, navigable frontend structure from the start (later refined further after initial nested-folder attempts proved harder to work with).

### Phase 2 — Authentication & Security Implementation
**What:** `User` model with password hashing, register/login endpoints, JWT issuing and verification, role-based middleware, and the corresponding frontend (`AuthContext`, `Login`/`Register` pages, `ProtectedRoute`).
**Why:** Every other feature depends on knowing who's making the request and what they're allowed to do.
**Tech/concepts:** bcrypt hashing, JWT signing/verification, Mongoose pre-save hooks, React Context.
**Challenge solved:** Deciding where authentication middleware belongs without introducing a broader "hide everything in middleware" pattern — resolved by keeping `authMiddleware` as the one deliberate exception to the app's no-shared-middleware philosophy, since it's a genuinely reusable check, not error-hiding.

### Phase 3 — Backend Development: Asset Management (Database Design + API Creation)
**What:** `Asset` model, full CRUD API, server-side search/filter/pagination, Multer-based file uploads for images and invoices.
**Why:** The core entity every other feature (allocation, tickets, analytics) depends on.
**Tech/concepts:** Mongoose queries with dynamic filter building, Multer configuration, REST conventions.
**Challenge solved:** Designing a single `getAssets` endpoint flexible enough to support search + multiple simultaneous filters + pagination without the code becoming unreadable — solved by building the filter object incrementally, only adding conditions that were actually requested.

### Phase 4 — Frontend Development: Employee Management + Allocation Workflow
**What:** Admin views for employees, and the full asset request lifecycle (employee requests -> admin approves/rejects -> asset reassigned).
**Why:** This is the first real cross-entity business logic and the first genuinely two-sided workflow in the app.
**Tech/concepts:** Role-scoped queries (same endpoint returning different results per role), multi-document updates within one controller, modal UI patterns.
**Challenge solved:** Avoiding duplicate asset endpoints for admin vs. employee — solved by scoping results inside the existing controller based on `req.user.role`, rather than building a second parallel API.

### Phase 5 — Maintenance Ticket System
**What:** `Ticket` model and workflow, with automatic two-way status synchronization between tickets and their linked assets.
**Why:** Demonstrates genuine relational business logic beyond simple CRUD.
**Tech/concepts:** Cross-model updates within a single controller function, ownership validation.
**Challenge solved:** Keeping `Asset.status` and `Ticket.status` consistent without a database trigger (not available/appropriate in MongoDB) — solved by handling both updates explicitly inside `ticketController`.

### Phase 6 — AI/ML Integration + Analytics
**What:** Aggregation-based analytics dashboard (`buildSummary()`), Recharts visualizations, and the AI report generation feature via Groq.
**Why:** Turns raw data into decision-useful information, and demonstrates a real, scoped AI integration rather than a superficial one.
**Tech/concepts:** MongoDB aggregation pipelines (`$group`, `$lookup`), Recharts, external API integration via `fetch()`, graceful degradation when a third-party service isn't configured.
**Challenge solved:** Avoiding duplicate aggregation logic between the dashboard endpoint and the AI endpoint — solved by extracting `buildSummary()` once and having both consume it.

### Phase 7 — UI Polish
**What:** Consistent loading states (`Loader` component), a functional mobile navigation menu (previously links simply vanished on small screens), click-outside-to-close modals, responsive row layouts.
**Why:** Real usability gaps, not cosmetic churn — the mobile nav issue in particular meant part of the app was previously unusable on a phone.
**Tech/concepts:** Responsive Tailwind utilities, component extraction to avoid repetition.

### Phase 8 — Testing (Deployment intentionally not yet performed)
**What:** Logic-level tests against every major controller and middleware function using mocked Mongoose model methods (since this development environment has no access to a live MongoDB), plus full build and lint verification on both applications.
**Why:** Confirm business logic correctness (status codes, side effects like asset/ticket status sync) without requiring live infrastructure.
**Tech/concepts:** Manual test harness using Node's module caching to substitute mocked model methods, `assert` module, build tooling (`vite build`), linting (`oxlint`).
**Result:** 12/12 logic tests passed; zero syntax errors across 22 backend files; zero lint errors across 36 frontend files.
**Note:** Live end-to-end testing against a real MongoDB instance and a live Groq API call still needs to be performed by the developer in their own environment, since this development sandbox has restricted network access.

---

## 10. Database Design

### 10.1 Collections Overview

| Collection | Purpose |
|---|---|
| `users` | Every person who can log in — both admins and employees |
| `assets` | Every physical IT asset the organization owns |
| `assetrequests` | Employee requests for new equipment, and their resolution |
| `tickets` | Maintenance issues raised against assigned assets |

### 10.2 Schema Details

**User**
```js
{
  name: String, required,
  email: String, required, unique, lowercase,
  password: String, required, minlength 6 (stored as a bcrypt hash),
  role: String, enum ['admin', 'employee'], default 'employee',
  department: String, default 'Unassigned',
  timestamps: true   // createdAt, updatedAt
}
```

**Asset**
```js
{
  name: String, required,
  category: String, required,
  brand: String,
  serialNumber: String, required, unique,
  purchaseDate: Date,
  warrantyExpiry: Date,
  status: String, enum ['Available','Assigned','Under Maintenance','Retired'], default 'Available',
  assignedTo: ObjectId -> User, nullable,
  imageUrl: String,
  invoiceUrl: String,
  timestamps: true
}
```

**AssetRequest**
```js
{
  requestedBy: ObjectId -> User, required,
  category: String, required,
  reason: String, required,
  status: String, enum ['Pending','Approved','Rejected'], default 'Pending',
  resolvedAsset: ObjectId -> Asset, nullable,
  adminNote: String,
  timestamps: true
}
```

**Ticket**
```js
{
  asset: ObjectId -> Asset, required,
  createdBy: ObjectId -> User, required,
  issueDescription: String, required,
  priority: String, enum ['Low','Medium','High'], default 'Medium',
  status: String, enum ['Open','In Progress','Resolved'], default 'Open',
  resolutionNotes: String,
  timestamps: true
}
```

### 10.3 Relationships

- One `User` can have many `Asset`s assigned (`Asset.assignedTo`).
- One `User` can have many `AssetRequest`s (`AssetRequest.requestedBy`) and many `Ticket`s (`Ticket.createdBy`).
- One `Asset` can be linked to at most one *active* `AssetRequest` resolution (`AssetRequest.resolvedAsset`) and many `Ticket`s over its lifetime (`Ticket.asset`).

These are modeled with references, not embedding, because assets, requests, and tickets each need to be queried and paginated independently — embedding would make that awkward and would duplicate data unnecessarily.

### 10.4 Data Flow Example

Approving a request touches two documents in one controller call:
```
AssetRequest.status: 'Pending' -> 'Approved'
AssetRequest.resolvedAsset: null -> <chosen Asset._id>

Asset.status: 'Available' -> 'Assigned'
Asset.assignedTo: null -> <requesting User._id>
```

---

## 11. API Documentation

All protected endpoints require header: `Authorization: Bearer <JWT>`

### Auth — `/api/auth`

| Endpoint | Method | Purpose | Auth Required | Request Body | Response |
|---|---|---|---|---|---|
| `/register` | POST | Create a new account | No | `{ name, email, password, department }` | `201` + `{ _id, name, email, role, department, token }` |
| `/login` | POST | Authenticate | No | `{ email, password }` | `200` + same shape as register |
| `/me` | GET | Get current user profile | Yes | — | `200` + user object |

### Users — `/api/users` (Admin only)

| Endpoint | Method | Purpose | Request Body | Response |
|---|---|---|---|---|
| `/` | GET | List all employees | — | `200` + array of users |
| `/:id` | GET | Get one employee | — | `200` + user object |
| `/:id` | PUT | Update name/department | `{ name, department }` | `200` + updated user |

### Assets — `/api/assets`

| Endpoint | Method | Auth | Request | Response |
|---|---|---|---|---|
| `/` | POST | Admin | `multipart/form-data`: name, category, brand, serialNumber, purchaseDate, warrantyExpiry, image, invoice | `201` + created asset |
| `/` | GET | Any logged-in user | Query: `search, status, category, assignedTo, page, limit` (employees auto-scoped to their own assets) | `200` + `{ assets, totalAssets, totalPages, currentPage }` |
| `/:id` | GET | Any logged-in user | — | `200` + asset (employees get `403` if not theirs) |
| `/:id` | PUT | Admin | Same fields as POST, all optional | `200` + updated asset |
| `/:id` | DELETE | Admin | — | `200` + confirmation message |

### Requests — `/api/requests`

| Endpoint | Method | Auth | Request Body | Response |
|---|---|---|---|---|
| `/` | POST | Employee | `{ category, reason }` | `201` + created request |
| `/my` | GET | Employee | — | `200` + array of own requests |
| `/` | GET | Admin | Query: `status` (optional) | `200` + array of all requests |
| `/:id/approve` | PUT | Admin | `{ assetId }` | `200` + `{ message, request }` |
| `/:id/reject` | PUT | Admin | `{ adminNote }` (optional) | `200` + `{ message, request }` |

### Tickets — `/api/tickets`

| Endpoint | Method | Auth | Request Body | Response |
|---|---|---|---|---|
| `/` | POST | Employee | `{ assetId, issueDescription, priority }` | `201` + created ticket |
| `/my` | GET | Employee | — | `200` + array of own tickets |
| `/` | GET | Admin | Query: `status` (optional) | `200` + array of all tickets |
| `/:id` | PUT | Admin | `{ status, resolutionNotes }` | `200` + updated ticket |

### Analytics — `/api/analytics` (Admin only)

| Endpoint | Method | Purpose | Response |
|---|---|---|---|
| `/summary` | GET | Dashboard data | `200` + `{ totalAssets, assetsByStatus, assetsByCategory, departmentAllocation, ticketsByStatus, pendingRequests, expiredWarrantyCount, expiringSoonCount }` |

### AI — `/api/ai` (Admin only)

| Endpoint | Method | Purpose | Response |
|---|---|---|---|
| `/report` | POST | Generate a written system report | `200` + `{ report: "..." }`, or `503` if `GROQ_API_KEY` isn't configured, or `502` if the AI service call fails |

---

## 12. Security Implementation

- **JWT Authentication** — every protected route requires a valid, unexpired bearer token, verified server-side on every single request (no trust placed in the frontend's own role checks).
- **Password Hashing** — bcrypt with a generated salt, applied automatically via a Mongoose `pre('save')` hook; plaintext passwords are never stored or logged.
- **Role-Based Access Control** — enforced at two levels: route-level (`adminOnly` middleware blocks entire endpoints) and data-level (`assetController` scopes *results* by role even on shared endpoints).
- **Ownership Validation** — beyond role checks, some actions verify the specific resource belongs to the requester (e.g. an employee can only raise a ticket for an asset actually assigned to them — checked explicitly in `ticketController.createTicket`).
- **Input Validation** — Mongoose schema constraints (`required`, `unique`, `enum`) reject malformed data before it's persisted; controllers add business-rule checks schemas can't express (e.g. "this request has already been resolved").
- **Environment Variables** — all secrets (`JWT_SECRET`, `MONGO_URI`, `GROQ_API_KEY`) live in `.env`, excluded from git via `.gitignore`; only `.env.example` (placeholder values) is committed.
- **File Upload Security** — Multer configuration restricts uploads to specific MIME types (`image/jpeg`, `image/png`, `image/webp`, `application/pdf`) and a 5MB size cap, rejecting anything else before it touches disk.
- **HTTP Security Headers** — `helmet` middleware applies a set of protective headers by default (e.g. disabling `X-Powered-By`).
- **CORS Restriction** — the API only accepts cross-origin requests from the configured `CLIENT_URL`, not from arbitrary origins.
- **Generic Auth Error Messages** — login failures return the same "Invalid email or password" message whether the email doesn't exist or the password is wrong, preventing user enumeration.
- **No Sensitive Data to Third Parties** — the AI report only ever receives aggregate counts (e.g. "12 laptops assigned"), never individual employee names, emails, or asset serial numbers.

---

## 13. Testing and Debugging

### 13.1 Testing Strategy

Given this development environment has no access to a live MongoDB instance or external network beyond package registries, testing was done at two levels:

1. **Logic-level tests with mocked Mongoose models** — Node caches required modules as singletons, so a model's static methods (`findOne`, `findById`, `create`) can be safely overridden in a test script to simulate specific database responses, without needing a real database connection. This verified the actual controller code paths: correct status codes, correct side effects (e.g. approving a request really does update both the asset and the request document in memory), and correct rejection of invalid states.
2. **Static verification** — syntax checking every backend file (`node -c`), a full frontend production build (`vite build`), and linting (`oxlint`) to catch unused imports, broken JSX, and common React mistakes before they'd surface at runtime.

### 13.2 Tools Used

| Tool | Purpose |
|---|---|
| Node's built-in `assert` module | Test assertions in the mocked logic test suite |
| `node -c` | Backend syntax verification, file by file |
| `vite build` | Frontend production build verification |
| `oxlint` | Frontend linting |

### 13.3 Test Results Summary

- **12/12** mocked logic tests passed, covering: JWT round-trip, password hashing/matching, registration (duplicate email + success), login (wrong password), request approval (asset availability check + successful linking), ticket creation (ownership check), ticket resolution (asset status restoration), and auth middleware (missing token, valid token, non-admin rejection).
- **0 syntax errors** across all 22 backend files.
- **0 lint errors** across all 36 frontend files (one expected, harmless Fast Refresh warning on `AuthContext.jsx`, which exports both a Provider and a hook from the same file — a standard, common pattern).

### 13.4 Error Handling Approach

Every controller uses `try/catch` and returns an explicit status code with a JSON `{ message }` body on failure — `400` for bad input, `401` for auth failures, `403` for authorization/ownership failures, `404` for missing resources, `409` for conflicts (duplicate email/serial number), `500` for unexpected errors. There is no generic fallback error handler — if a controller doesn't explicitly handle a case, that's a bug to fix in that specific function, not something to be silently caught elsewhere.

### 13.5 Debugging Methods

- `morgan('dev')` request logging in development, showing every incoming request's method, path, and response time.
- Console error logging (`console.error`) inside `catch` blocks in development mode.
- Manual verification via mocked request/response objects (see `13.1`) to isolate controller logic from infrastructure concerns during development.

### 13.6 What Still Needs Manual Testing

Since this environment cannot reach a live MongoDB or Groq's API, the following require verification in a real environment before considering the project fully validated:
- End-to-end HTTP requests against a running MongoDB instance (full register -> login -> asset CRUD -> request -> ticket flow, live in a browser).
- File upload behavior with real files reaching disk.
- An actual successful AI report generation call to Groq.

---

## 14. Running the Project

### Backend
```bash
cd server
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, and optionally GROQ_API_KEY
npm install
npm run dev                # http://localhost:5000
```

### Frontend
```bash
cd client
cp .env.example .env
npm install
npm run dev                # http://localhost:5173
```

Visit `http://localhost:5173`, register an account (defaults to role `employee`). To access the admin views, manually change that user's `role` field to `"admin"` directly in MongoDB (there is no self-service admin signup, by design — in a real deployment, an admin account wouldn't be created through public registration).

---

## License

This project is licensed under the MIT License — see [LICENSE](./LICENSE) for details.
