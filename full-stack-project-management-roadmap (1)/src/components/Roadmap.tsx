import { useState } from "react";
import { CodeBlock } from "./CodeBlock";

type Tab = "overview" | "frontend" | "backend" | "database" | "deploy" | "gitlab";

export function Roadmap() {
  const [tab, setTab] = useState<Tab>("overview");

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "🗺️" },
    { id: "frontend", label: "Frontend", icon: "⚛️" },
    { id: "backend", label: "Backend", icon: "🟢" },
    { id: "database", label: "Database", icon: "🗄️" },
    { id: "deploy", label: "Deploy", icon: "🚀" },
    { id: "gitlab", label: "GitLab", icon: "🦊" },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">Full-Stack Guide</span>
          <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-300">React + Node.js + MongoDB</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">The Complete Roadmap</h1>
        <p className="mt-2 max-w-2xl text-slate-300">
          A step-by-step guide with all source files to build a production-ready project management tool.
          Deploy the frontend on Netlify, the backend on Render or Heroku, and track everything in GitLab.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <TechBadge name="React 18" /><TechBadge name="Vite" /><TechBadge name="Tailwind" /><TechBadge name="Node.js" />
          <TechBadge name="Express" /><TechBadge name="MongoDB Atlas" /><TechBadge name="JWT Auth" />
          <TechBadge name="Netlify" /><TechBadge name="Render/Heroku" /><TechBadge name="GitLab CI" />
        </div>
      </div>

      <div className="flex flex-wrap gap-1 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition " +
              (tab === t.id ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow" : "text-slate-400 hover:bg-slate-800 hover:text-white")
            }
          >
            <span>{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        {tab === "overview" && <Overview />}
        {tab === "frontend" && <Frontend />}
        {tab === "backend" && <Backend />}
        {tab === "database" && <Database />}
        {tab === "deploy" && <Deploy />}
        {tab === "gitlab" && <GitLab />}
      </div>
    </div>
  );
}

function TechBadge({ name }: { name: string }) {
  return <span className="rounded-md border border-slate-700 bg-slate-900/60 px-2.5 py-1 font-mono text-[11px] text-slate-300">{name}</span>;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
        <span className="h-5 w-1 rounded-full bg-gradient-to-b from-indigo-400 to-purple-500" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Overview() {
  return (
    <div className="space-y-8">
      <Section title="1. Architecture at a glance">
        <p className="text-slate-300">Monorepo with two deployable units:</p>
        <CodeBlock language="text" filename="project-root" code={`taskforge/
├── client/              # React + Vite (deploys to Netlify)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── api/         # Axios client
│   │   ├── pages/       # Dashboard, Projects, Board
│   │   ├── components/  # Shared UI
│   │   └── main.tsx
│   ├── index.html
│   └── package.json
├── server/              # Node.js + Express (deploys to Render/Heroku)
│   ├── src/
│   │   ├── models/      # Mongoose schemas
│   │   ├── routes/      # REST routes
│   │   ├── middleware/  # Auth, error handler
│   │   ├── controllers/ # Business logic
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
└── README.md`} />
      </Section>

      <Section title="2. Tech stack & responsibilities">
        <div className="grid gap-3 md:grid-cols-2">
          {[
            { name: "React 18 + Vite", desc: "Fast SPA with hot reload." },
            { name: "Tailwind CSS", desc: "Utility-first styling." },
            { name: "Axios", desc: "HTTP calls to the API." },
            { name: "React Router", desc: "Client-side routing." },
            { name: "Node.js + Express", desc: "RESTful API server." },
            { name: "MongoDB + Mongoose", desc: "Document database + ORM." },
            { name: "JWT + bcrypt", desc: "Stateless auth & hashing." },
            { name: "Zod / Joi", desc: "Input validation." },
          ].map((i) => (
            <div key={i.name} className="rounded-lg border border-slate-800 bg-slate-900 p-3">
              <div className="text-sm font-semibold text-white">{i.name}</div>
              <div className="text-xs text-slate-400">{i.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="3. Development milestones">
        <ol className="space-y-3">
          {[
            "Scaffold monorepo: `npm create vite@latest client -- --template react-ts` and `mkdir server && cd server && npm init -y`.",
            "Design MongoDB schemas (User, Project, Task) with relationships via ObjectId.",
            "Implement auth endpoints: register, login, me — with JWT + bcrypt.",
            "Implement CRUD for Projects and Tasks, scoped to the authenticated user.",
            "Build the React UI (Dashboard, Projects, Kanban) with Axios + React Query.",
            "Add input validation (Zod) and global error handling middleware.",
            "Write unit tests with Vitest (client) and Jest/Supertest (server).",
            "Deploy MongoDB Atlas (free tier), backend to Render, frontend to Netlify.",
            "Add GitLab CI: lint → test → build → deploy.",
          ].map((step, i) => (
            <li key={i} className="flex gap-3 rounded-lg border border-slate-800 bg-slate-900 p-3 text-sm text-slate-300">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-[11px] font-bold text-white">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}

function Frontend() {
  return (
    <div className="space-y-8">
      <Section title="client/package.json">
        <CodeBlock language="json" filename="client/package.json" code={`{
  "name": "taskforge-client",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint ."
  },
  "dependencies": {
    "@tanstack/react-query": "^5.51.0",
    "axios": "^1.7.2",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.25.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.6",
    "typescript": "^5.5.3",
    "vite": "^5.3.4"
  }
}`} />
      </Section>

      <Section title="client/src/api/client.ts">
        <CodeBlock language="ts" filename="client/src/api/client.ts" code={`import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);`} />
      </Section>

      <Section title="client/src/api/projects.ts">
        <CodeBlock language="ts" filename="client/src/api/projects.ts" code={`import { api } from "./client";

export interface Project {
  _id: string; name: string; description: string; color: string;
  createdAt: string;
}
export interface Task {
  _id: string; projectId: string; title: string; description: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  assignee: string; deadline: string;
}

export const projectsApi = {
  list:   () => api.get<Project[]>("/projects").then(r => r.data),
  get:    (id: string) => api.get<Project>(\`/projects/\${id}\`).then(r => r.data),
  create: (p: Partial<Project>) => api.post<Project>("/projects", p).then(r => r.data),
  update: (id: string, p: Partial<Project>) => api.patch<Project>(\`/projects/\${id}\`, p).then(r => r.data),
  remove: (id: string) => api.delete(\`/projects/\${id}\`),
};

export const tasksApi = {
  list:   (projectId: string) => api.get<Task[]>(\`/projects/\${projectId}/tasks\`).then(r => r.data),
  create: (projectId: string, t: Partial<Task>) => api.post<Task>(\`/projects/\${projectId}/tasks\`, t).then(r => r.data),
  update: (projectId: string, id: string, t: Partial<Task>) => api.patch<Task>(\`/projects/\${projectId}/tasks/\${id}\`, t).then(r => r.data),
  remove: (projectId: string, id: string) => api.delete(\`/projects/\${projectId}/tasks/\${id}\`),
};`} />
      </Section>

      <Section title="client/src/App.tsx">
        <CodeBlock language="tsx" filename="client/src/App.tsx" code={`import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Dashboard } from "./pages/Dashboard";
import { Projects } from "./pages/Projects";
import { Board } from "./pages/Board";
import { Login } from "./pages/Login";
import { Layout } from "./components/Layout";

const qc = new QueryClient();

function Private({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem("token");
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Private><Layout /></Private>}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<Projects />} />
            <Route path="board" element={<Board />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}`} />
      </Section>

      <Section title="client/.env">
        <CodeBlock language="bash" filename="client/.env" code={`VITE_API_URL=http://localhost:4000/api`} />
        <p className="mt-3 text-xs text-slate-400">For production on Netlify, set <code className="text-indigo-300">VITE_API_URL</code> in the Netlify dashboard to your deployed backend URL.</p>
      </Section>
    </div>
  );
}

function Backend() {
  return (
    <div className="space-y-8">
      <Section title="server/package.json">
        <CodeBlock language="json" filename="server/package.json" code={`{
  "name": "taskforge-server",
  "version": "1.0.0",
  "main": "dist/server.js",
  "scripts": {
    "dev": "ts-node-dev --respawn src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "jest"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.5.1",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/cors": "^2.8.17",
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.6",
    "@types/node": "^20.14.10",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.5.3"
  }
}`} />
      </Section>

      <Section title="server/src/server.ts">
        <CodeBlock language="ts" filename="server/src/server.ts" code={`import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { errorHandler } from "./middleware/error";
import authRoutes from "./routes/auth";
import projectRoutes from "./routes/projects";
import taskRoutes from "./routes/tasks";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/projects/:projectId/tasks", taskRoutes);
app.use(errorHandler);

const PORT = Number(process.env.PORT || 4000);
mongoose
  .connect(process.env.MONGODB_URI!)
  .then(() => {
    console.log("✓ MongoDB connected");
    app.listen(PORT, () => console.log(\`✓ Server on http://localhost:\${PORT}\`));
  })
  .catch((e) => { console.error("DB error:", e); process.exit(1); });

export default app;`} />
      </Section>

      <Section title="server/src/models/Project.ts">
        <CodeBlock language="ts" filename="server/src/models/Project.ts" code={`import { Schema, model, Types } from "mongoose";

const ProjectSchema = new Schema(
  {
    owner: { type: Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: "" },
    color: { type: String, default: "#6366f1" },
  },
  { timestamps: true }
);

export default model("Project", ProjectSchema);`} />
      </Section>

      <Section title="server/src/models/Task.ts">
        <CodeBlock language="ts" filename="server/src/models/Task.ts" code={`import { Schema, model, Types } from "mongoose";

const TaskSchema = new Schema(
  {
    project:    { type: Types.ObjectId, ref: "Project", required: true, index: true },
    owner:      { type: Types.ObjectId, ref: "User", required: true, index: true },
    title:      { type: String, required: true, trim: true, maxlength: 200 },
    description:{ type: String, default: "" },
    status:     { type: String, enum: ["todo","in-progress","done"], default: "todo" },
    priority:   { type: String, enum: ["low","medium","high"], default: "medium" },
    assignee:   { type: String, default: "" },
    deadline:   { type: Date },
  },
  { timestamps: true }
);

export default model("Task", TaskSchema);`} />
      </Section>

      <Section title="server/src/middleware/auth.ts">
        <CodeBlock language="ts" filename="server/src/middleware/auth.ts" code={`import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  userId?: string;
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  try {
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET!) as { sub: string };
    req.userId = payload.sub;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}`} />
      </Section>

      <Section title="server/src/routes/auth.ts">
        <CodeBlock language="ts" filename="server/src/routes/auth.ts" code={`import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import User from "../models/User";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();
const credSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function sign(userId: string) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET!, { expiresIn: "7d" });
}

router.post("/register", async (req, res, next) => {
  try {
    const { email, password } = credSchema.parse(req.body);
    if (await User.findOne({ email })) return res.status(409).json({ error: "Email already in use" });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash });
    res.json({ token: sign(user.id) });
  } catch (e) { next(e); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = credSchema.parse(req.body);
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ error: "Invalid credentials" });
    res.json({ token: sign(user.id) });
  } catch (e) { next(e); }
});

router.get("/me", requireAuth, async (req: AuthRequest, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
});

export default router;`} />
      </Section>

      <Section title="server/src/routes/projects.ts">
        <CodeBlock language="ts" filename="server/src/routes/projects.ts" code={`import { Router } from "express";
import { z } from "zod";
import Project from "../models/Project";
import Task from "../models/Task";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();
router.use(requireAuth);

const schema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(1000).optional(),
  color: z.string().regex(/^#[0-9a-f]{6}$/i).optional(),
});

router.get("/", async (req: AuthRequest, res) => {
  const projects = await Project.find({ owner: req.userId }).sort({ createdAt: -1 });
  res.json(projects);
});

router.post("/", async (req: AuthRequest, res, next) => {
  try {
    const data = schema.parse(req.body);
    const project = await Project.create({ ...data, owner: req.userId });
    res.status(201).json(project);
  } catch (e) { next(e); }
});

router.patch("/:id", async (req: AuthRequest, res, next) => {
  try {
    const data = schema.partial().parse(req.body);
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.userId },
      data, { new: true }
    );
    if (!project) return res.status(404).json({ error: "Not found" });
    res.json(project);
  } catch (e) { next(e); }
});

router.delete("/:id", async (req: AuthRequest, res) => {
  const r = await Project.deleteOne({ _id: req.params.id, owner: req.userId });
  if (r.deletedCount === 0) return res.status(404).json({ error: "Not found" });
  await Task.deleteMany({ project: req.params.id });
  res.status(204).end();
});

export default router;`} />
      </Section>

      <Section title="server/src/routes/tasks.ts">
        <CodeBlock language="ts" filename="server/src/routes/tasks.ts" code={`import { Router } from "express";
import { z } from "zod";
import Task from "../models/Task";
import Project from "../models/Project";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router({ mergeParams: true });
router.use(requireAuth);

const schema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  status: z.enum(["todo","in-progress","done"]).optional(),
  priority: z.enum(["low","medium","high"]).optional(),
  assignee: z.string().max(120).optional(),
  deadline: z.string().datetime().optional().nullable(),
});

async function ownsProject(userId: string, projectId: string) {
  return !!(await Project.findOne({ _id: projectId, owner: userId }));
}

router.get("/", async (req: AuthRequest, res) => {
  if (!(await ownsProject(req.userId!, req.params.projectId))) return res.status(404).end();
  const tasks = await Task.find({ project: req.params.projectId }).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", async (req: AuthRequest, res, next) => {
  try {
    if (!(await ownsProject(req.userId!, req.params.projectId))) return res.status(404).end();
    const data = schema.parse(req.body);
    const task = await Task.create({ ...data, project: req.params.projectId, owner: req.userId, deadline: data.deadline || null });
    res.status(201).json(task);
  } catch (e) { next(e); }
});

router.patch("/:id", async (req: AuthRequest, res, next) => {
  try {
    if (!(await ownsProject(req.userId!, req.params.projectId))) return res.status(404).end();
    const data = schema.partial().parse(req.body);
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, project: req.params.projectId, owner: req.userId },
      data, { new: true }
    );
    if (!task) return res.status(404).json({ error: "Not found" });
    res.json(task);
  } catch (e) { next(e); }
});

router.delete("/:id", async (req: AuthRequest, res) => {
  if (!(await ownsProject(req.userId!, req.params.projectId))) return res.status(404).end();
  const r = await Task.deleteOne({ _id: req.params.id, project: req.params.projectId, owner: req.userId });
  if (r.deletedCount === 0) return res.status(404).json({ error: "Not found" });
  res.status(204).end();
});

export default router;`} />
      </Section>

      <Section title="server/.env.example">
        <CodeBlock language="bash" filename="server/.env.example" code={`PORT=4000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/taskforge?retryWrites=true&w=majority
JWT_SECRET=change-me-to-a-long-random-string
CLIENT_URL=http://localhost:5173`} />
      </Section>
    </div>
  );
}

function Database() {
  return (
    <div className="space-y-8">
      <Section title="MongoDB Atlas setup (free tier)">
        <ol className="space-y-2 text-sm text-slate-300">
          <li>1. Go to <a href="https://www.mongodb.com/cloud/atlas/register" className="text-indigo-400 hover:underline">mongodb.com/cloud/atlas</a> and create a free M0 cluster.</li>
          <li>2. In <b>Database Access</b>, create a user with password authentication.</li>
          <li>3. In <b>Network Access</b>, add your IP (or <code>0.0.0.0/0</code> for dev).</li>
          <li>4. In <b>Connect → Drivers → Node.js</b>, copy the connection string.</li>
          <li>5. Replace <code>&lt;password&gt;</code> and paste into your backend <code>.env</code>.</li>
        </ol>
      </Section>

      <Section title="Schema relationships">
        <CodeBlock language="text" filename="ER diagram" code={`┌──────────┐       1:N       ┌──────────┐       1:N       ┌──────────┐
│   User   │ ──────────────> │ Project  │ ──────────────> │   Task   │
└──────────┘                 └──────────┘                 └──────────┘
  _id                         _id                           _id
  email                       owner -> User._id             project -> Project._id
  password (bcrypt)           name                          owner -> User._id
  createdAt                   description                   title
  updatedAt                   color                         description
                              timestamps                    status (todo | in-progress | done)
                                                            priority (low | medium | high)
                                                            assignee
                                                            deadline
                                                            timestamps`} />
      </Section>

      <Section title="Seed script (optional)">
        <CodeBlock language="ts" filename="server/scripts/seed.ts" code={`import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/User";
import Project from "../src/models/Project";
import Task from "../src/models/Task";

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI!);
  await Promise.all([User.deleteMany({}), Project.deleteMany({}), Task.deleteMany({})]);

  const hash = await bcrypt.hash("password123", 10);
  const user = await User.create({ email: "demo@taskforge.dev", password: hash });

  const project = await Project.create({ owner: user._id, name: "Website Redesign", description: "Kickoff", color: "#6366f1" });

  await Task.insertMany([
    { project: project._id, owner: user._id, title: "Design homepage", status: "in-progress", priority: "high", assignee: "Alex" },
    { project: project._id, owner: user._id, title: "Write copy", status: "todo", priority: "medium", assignee: "Jamie" },
    { project: project._id, owner: user._id, title: "Ship v1", status: "todo", priority: "high", assignee: "Sam" },
  ]);

  console.log("✓ Seeded");
  process.exit(0);
}
seed();`} />
      </Section>
    </div>
  );
}

function Deploy() {
  return (
    <div className="space-y-8">
      <Section title="🚀 Option A — Netlify (frontend) + Render (backend)">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <h3 className="mb-2 font-semibold text-white">Frontend on Netlify</h3>
            <ol className="space-y-1 text-sm text-slate-300">
              <li>1. Push repo to GitLab.</li>
              <li>2. Create account at <a className="text-indigo-400 hover:underline" href="https://app.netlify.com">app.netlify.com</a>.</li>
              <li>3. <b>New site from Git → GitLab</b>, pick repo, root = <code>client</code>.</li>
              <li>4. Build command: <code>npm run build</code>, publish dir: <code>dist</code>.</li>
              <li>5. Env vars: <code>VITE_API_URL=https://taskforge.onrender.com/api</code>.</li>
              <li>6. Deploy — you get <code>https://your-site.netlify.app</code>.</li>
            </ol>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <h3 className="mb-2 font-semibold text-white">Backend on Render</h3>
            <ol className="space-y-1 text-sm text-slate-300">
              <li>1. Go to <a className="text-indigo-400 hover:underline" href="https://render.com">render.com</a>, <b>New Web Service</b>.</li>
              <li>2. Connect GitLab repo, root = <code>server</code>.</li>
              <li>3. Build: <code>npm install && npm run build</code>, Start: <code>npm start</code>.</li>
              <li>4. Env vars: <code>MONGODB_URI</code>, <code>JWT_SECRET</code>, <code>CLIENT_URL</code>.</li>
              <li>5. Deploy — you get <code>https://taskforge.onrender.com</code>.</li>
            </ol>
          </div>
        </div>
      </Section>

      <Section title="🚀 Option B — GitHub Pages (frontend) + Heroku (backend)">
        <CodeBlock language="bash" filename="Deploy frontend to GitHub Pages" code={`# In client/vite.config.ts set: base: '/taskforge/'
npm run build
npx gh-pages -d dist
# Site available at https://<user>.github.io/taskforge/`} />
        <CodeBlock language="bash" filename="Deploy backend to Heroku" code={`# Install Heroku CLI, then:
heroku login
heroku create taskforge-api
heroku config:set MONGODB_URI="..." JWT_SECRET="..." CLIENT_URL="https://<user>.github.io"
git subtree push --prefix server heroku main
# API available at https://taskforge-api.herokuapp.com`} />
      </Section>

      <Section title="🚀 Option C — 000webhost (static frontend only)">
        <ol className="space-y-2 text-sm text-slate-300">
          <li>1. Sign up at <a className="text-indigo-400 hover:underline" href="https://www.000webhost.com">000webhost.com</a> (free hosting).</li>
          <li>2. Run <code>npm run build</code> in the client folder.</li>
          <li>3. In the 000webhost control panel → <b>File Manager</b> → open <code>public_html</code>.</li>
          <li>4. Upload the contents of <code>client/dist</code>.</li>
          <li>5. Your site is live at <code>https://yoursite.000webhostapp.com</code>.</li>
          <li className="text-amber-400">⚠ 000webhost only serves static files — host the backend separately on Render/Heroku.</li>
        </ol>
      </Section>

      <Section title="Shareable links example">
        <div className="space-y-2 rounded-lg border border-slate-800 bg-slate-900 p-4 font-mono text-sm">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Frontend:</span>
            <a className="text-indigo-400 hover:underline" href="#">https://taskforge.netlify.app</a>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">API:</span>
            <a className="text-indigo-400 hover:underline" href="#">https://taskforge-api.onrender.com</a>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Repo:</span>
            <a className="text-indigo-400 hover:underline" href="#">https://gitlab.com/yourname/taskforge</a>
          </div>
        </div>
      </Section>
    </div>
  );
}

function GitLab() {
  return (
    <div className="space-y-8">
      <Section title="Create .gitignore first">
        <CodeBlock language="bash" filename=".gitignore" code={`node_modules/
dist/
.env
.env.local
*.log
.DS_Store
coverage/`} />
      </Section>

      <Section title="Push to GitLab (step-by-step)">
        <CodeBlock language="bash" filename="terminal" code={`# 1. Create a new empty project on https://gitlab.com/projects/new
#    (e.g. https://gitlab.com/yourname/taskforge)

# 2. From your local project root:
git init
git checkout -b main
git add .
git commit -m "feat: initial TaskForge monorepo"

# 3. Connect to GitLab:
git remote add origin git@gitlab.com:yourname/taskforge.git

# 4. Push:
git push -u origin main`} />
      </Section>

      <Section title="GitLab CI/CD (.gitlab-ci.yml)">
        <CodeBlock language="yaml" filename=".gitlab-ci.yml" code={`image: node:20

stages:
  - lint
  - test
  - build
  - deploy

variables:
  CI: "true"

# ---------- CLIENT ----------
client:lint:
  stage: lint
  script:
    - cd client
    - npm ci
    - npm run lint

client:test:
  stage: test
  script:
    - cd client
    - npm ci
    - npm run test -- --run

client:build:
  stage: build
  script:
    - cd client
    - npm ci
    - npm run build
  artifacts:
    paths: [client/dist]

# ---------- SERVER ----------
server:lint:
  stage: lint
  script:
    - cd server
    - npm ci
    - npm run lint

server:test:
  stage: test
  services:
    - mongo:6
  variables:
    MONGODB_URI: mongodb://mongo:27017/taskforge_test
    JWT_SECRET: test-secret
  script:
    - cd server
    - npm ci
    - npm test

# ---------- DEPLOY ----------
deploy:frontend:
  stage: deploy
  only: [main]
  script:
    - cd client
    - npm ci
    - npm run build
    - npm install -g netlify-cli
    - netlify deploy --dir=dist --prod --site=$NETLIFY_SITE_ID --auth=$NETLIFY_AUTH_TOKEN

deploy:backend:
  stage: deploy
  only: [main]
  script:
    - curl -X POST $RENDER_DEPLOY_HOOK
  # Render redeploys automatically on git push; the hook just forces it.`} />
      </Section>

      <Section title="Secret variables (GitLab → CI/CD → Variables)">
        <div className="space-y-1 font-mono text-xs text-slate-300">
          <div><span className="text-slate-500">NETLIFY_SITE_ID</span> = from Netlify site settings</div>
          <div><span className="text-slate-500">NETLIFY_AUTH_TOKEN</span> = <code>netlify auth:token</code></div>
          <div><span className="text-slate-500">RENDER_DEPLOY_HOOK</span> = from Render → Deploy Hook</div>
        </div>
      </Section>

      <Section title="Branching strategy">
        <CodeBlock language="text" code={`main         ← auto-deploy on merge
└── develop  ← integration branch
    ├── feat/kanban-drag
    ├── feat/user-profile
    └── fix/login-redirect

# Open Merge Requests into develop → CI runs → reviewer approves → merge
# Release: open MR develop → main → deploy triggered`} />
      </Section>

      <Section title="Final checklist ✅">
        <ul className="space-y-2 text-sm text-slate-300">
          {[
            "MongoDB Atlas cluster running with connection string in backend env.",
            "Backend deployed, /health returns {status:'ok'}.",
            "Frontend VITE_API_URL points to deployed backend.",
            "CORS on backend allows the frontend origin.",
            "GitLab CI green on main branch.",
            "README.md has setup, run, and deploy instructions.",
            "Share the frontend URL with your team!",
          ].map((s) => (
            <li key={s} className="flex gap-2">
              <span className="text-emerald-400">✓</span>
              {s}
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
