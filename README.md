# 🖥️ AssetIQ — AI-Powered IT Asset & Inventory Management System

**A full-stack MERN application for tracking, assigning, and maintaining an organization's IT assets — with AI-generated system reports.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/frontend-React%20%2B%20Vite-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/backend-Node.js%20%2B%20Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/database-MongoDB-47A248?logo=mongodb&logoColor=white)
![Tailwind](https://img.shields.io/badge/styling-TailwindCSS-06B6D4?logo=tailwindcss&logoColor=white)
![AI](https://img.shields.io/badge/AI-Groq%20LLM-8B5CF6?logo=sparkles&logoColor=white)

---

## 📋 Overview

Most small teams track IT assets — laptops, monitors, peripherals — in spreadsheets. It works until it doesn't: nobody has a single source of truth for who has what, warranty dates go untracked until something breaks, and requests happen over email with no audit trail.

**AssetIQ** replaces that with a proper two-role system:

- **🛠️ Admins** manage the full inventory, approve/reject asset requests, resolve maintenance tickets, and view a live analytics dashboard — including an **AI-generated written report** summarizing system health.
- **👤 Employees** see only what's assigned to them, request new equipment, and raise maintenance tickets — all self-service, no email chains.

---

## ✨ Features

- 🔐 **JWT Authentication** with role-based access control (Admin / Employee)
- 📦 **Full Asset Management** — CRUD, image/invoice uploads, search, filtering, pagination
- 👥 **Employee Directory** with per-employee asset visibility
- 📝 **Asset Request Workflow** — request → approve/reject → automatic allocation
- 🔧 **Maintenance Ticketing** — statuses sync automatically with asset availability
- 📊 **Analytics Dashboard** — live charts (category breakdown, department allocation), warranty risk alerts
- 🤖 **AI System Reports** — one click turns live dashboard data into a written report (via Groq's free LLM API)
- 📱 **Fully Responsive** — dark sidebar navigation with a proper mobile drawer, icon-led UI throughout

---

## 🎯 Skills & Concepts Demonstrated

This project was built to showcase practical, interview-ready full-stack engineering:

- **REST API design** with consistent resource-based routing and response shapes
- **JWT authentication & bcrypt password hashing**, with stateless, verifiable sessions
- **Role-based access control (RBAC)** enforced at *two* independent layers — frontend route guards for UX, backend middleware + data-scoped queries for actual security
- **MVC architecture** — clean separation of routes, controllers, and Mongoose models
- **MongoDB aggregation pipelines** (`$group`, `$lookup`) powering the live analytics dashboard
- **Cross-document business logic** — approving a request or resolving a ticket updates two related documents consistently in one controller call
- **File uploads** with Multer (type/size validation, disk storage)
- **Third-party AI API integration** (Groq) with graceful degradation when unconfigured
- **Component-based React architecture** — reusable, prop-driven UI components, one global auth context, no unnecessary state management overhead
- **Clean code practices** — every controller is a self-contained `try/catch`, no hidden global error handling, so any file can be read top-to-bottom
- **Environment-based configuration** — secrets never hardcoded or committed
- **Git hygiene** — proper `.gitignore`, clean commit history

---

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Tailwind CSS, Axios, Recharts, Lucide Icons |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Auth | JWT, bcrypt |
| File Uploads | Multer |
| AI | Groq API (`llama-3.3-70b-versatile`) |
| Security | Helmet, CORS |

---

## 🏗️ Architecture

```
React (client)  ──REST/JSON, JWT──►  Express API (server)  ──Mongoose──►  MongoDB
                                              │
                                              └──optional──► Groq LLM API (AI reports)
```

The backend follows a clean **MVC** pattern (`routes → middleware → controllers → models`), with every controller handling its own errors directly — no hidden global error handler, so any single file tells the whole story of what it does.

---

## 📁 Project Structure

```
assetiq/
├── server/               # Express API
│   ├── config/            # DB connection
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth + file upload
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API endpoints
│   ├── utils/              # JWT helper
│   ├── app.js               # Express app + routes
│   └── server.js             # Entry point
│
└── client/               # React (Vite) frontend
    └── src/
        ├── components/     # Reusable UI pieces (incl. Sidebar navigation)
        ├── pages/          # Full pages
        ├── layouts/        # Admin/Employee shells
        ├── context/        # Auth state
        ├── services/       # API calls
        └── App.jsx          # All routes defined here
```

> 📖 A full technical deep-dive — complete API docs, database schema, phase-by-phase development notes, and security details — is available in [`docs/TECHNICAL_DOCUMENTATION.md`](./docs/TECHNICAL_DOCUMENTATION.md).

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- A MongoDB connection string ([MongoDB Atlas](https://mongodb.com/cloud/atlas) free tier works great)
- (Optional) A free [Groq API key](https://console.groq.com) to enable AI reports

> ⚠️ **Folder path tip:** clone/extract this project into a simple path with no spaces or special characters (e.g. `C:\projects\assetiq`), not one containing `&` or other shell-special characters — some tools (like `nodemon` on Windows) can fail to resolve otherwise.

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

### 2. Backend setup
```bash
cd server
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, and optionally GROQ_API_KEY
npm install
npm run dev                 # runs on http://localhost:5000
```
Wait for `MongoDB Connected...` and `Server running...` before continuing.

### 3. Frontend setup
```bash
cd client
cp .env.example .env
npm install
npm run dev                 # runs on http://localhost:5173
```

### 4. Register your first account

Visit `http://localhost:5173` → **Register**. Every new account defaults to the `employee` role — there's no public admin signup by design (in a real deployment, admin accounts wouldn't be self-service).

### 5. Give yourself admin access

Since there's no signup flow for it, promote your account manually in MongoDB. Pick whichever tool you're using:

**MongoDB Atlas (web UI):**
1. cloud.mongodb.com → your cluster → **Browse Collections**
2. Open the `it_asset_management` database → **`users`** collection
3. Find your account, click the edit (pencil) icon
4. Change `role` from `"employee"` to `"admin"` → **Update**

**MongoDB Compass (desktop GUI):**
Same idea — connect, navigate to `users`, edit the document inline, save.

**`mongosh` (command line):**
```js
use it_asset_management
db.users.updateOne(
  { email: "your-registered-email@example.com" },
  { $set: { role: "admin" } }
)
```

### 6. Get a fresh session

**Log out and log back in.** This step matters — your current login token has the *old* role baked into it from when you first signed in. Editing the database doesn't retroactively update a token that's already been issued; only a new login does. Once you log back in, you'll land on `/admin` with the full sidebar (Dashboard, Assets, Employees, Requests, Tickets).

---

## 🔑 Environment Variables

**server/.env**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
JWT_EXPIRE=1h
CLIENT_URL=http://localhost:5173
GROQ_API_KEY=            # optional - enables the AI report feature
GROQ_MODEL=llama-3.3-70b-versatile
```

**client/.env**
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📡 API Overview

| Resource | Base Route | Access |
|---|---|---|
| Auth | `/api/auth` | Public (register/login) + Private |
| Users | `/api/users` | Admin only |
| Assets | `/api/assets` | Role-scoped (Admin: all, Employee: own only) |
| Requests | `/api/requests` | Employee (create) / Admin (approve/reject) |
| Tickets | `/api/tickets` | Employee (create) / Admin (resolve) |
| Analytics | `/api/analytics` | Admin only |
| AI Report | `/api/ai` | Admin only |

Full endpoint-by-endpoint documentation — request/response shapes, status codes, everything — is in the [technical docs](./docs/TECHNICAL_DOCUMENTATION.md#11-api-documentation).

---

## 🧪 Testing

Backend business logic was verified with a mocked-model test suite (12/12 passing) covering authentication, password hashing, the asset request approval workflow, ticket creation/resolution ownership checks, and auth middleware — plus a full production build and lint pass on the frontend (0 errors). Full methodology and results are documented in [`docs/TECHNICAL_DOCUMENTATION.md`](./docs/TECHNICAL_DOCUMENTATION.md#13-testing-and-debugging).

---

## 🗺️ Roadmap

- [x] Authentication & role-based access
- [x] Asset management (CRUD, search, filters, uploads)
- [x] Employee management & allocation workflow
- [x] Maintenance ticket system
- [x] Analytics dashboard + AI report generation
- [x] UI polish, icons, and sidebar navigation
- [x] Logic-level testing
- [ ] Deployment (Render + Vercel + MongoDB Atlas)

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](./LICENSE) for details.

---

## 🙋 Author

Built by **Rushikesh Pawar** as a full-stack portfolio project.
Feel free to reach out or open an issue if you have questions or suggestions.
