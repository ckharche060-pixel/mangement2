import type { Project, Task } from "./types";

const PROJECTS_KEY = "taskforge.projects";
const TASKS_KEY = "taskforge.tasks";

export const COLORS = [
  "#6366f1",
  "#ec4899",
  "#10b981",
  "#f59e0b",
  "#06b6d4",
  "#8b5cf6",
  "#ef4444",
  "#14b8a6",
];

export function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (!raw) return seedProjects();
    return JSON.parse(raw);
  } catch {
    return seedProjects();
  }
}

export function saveProjects(projects: Project[]) {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY);
    if (!raw) return seedTasks();
    return JSON.parse(raw);
  } catch {
    return seedTasks();
  }
}

export function saveTasks(tasks: Task[]) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function seedProjects(): Project[] {
  const projects: Project[] = [
    {
      id: "p1",
      name: "Website Redesign",
      description: "Modernize the marketing site with a new design system.",
      color: "#6366f1",
      createdAt: new Date().toISOString(),
    },
    {
      id: "p2",
      name: "Mobile App Launch",
      description: "Ship the v1 of our iOS and Android application.",
      color: "#ec4899",
      createdAt: new Date().toISOString(),
    },
    {
      id: "p3",
      name: "Q4 Marketing Campaign",
      description: "Coordinate holiday campaign across channels.",
      color: "#10b981",
      createdAt: new Date().toISOString(),
    },
  ];
  saveProjects(projects);
  return projects;
}

function seedTasks(): Task[] {
  const now = new Date();
  const d = (offsetDays: number) => {
    const dt = new Date(now);
    dt.setDate(dt.getDate() + offsetDays);
    return dt.toISOString().slice(0, 10);
  };
  const tasks: Task[] = [
    { id: "t1", projectId: "p1", title: "Design new homepage mockup", description: "High-fidelity Figma mockup for the landing page", status: "done", priority: "high", assignee: "Alex", deadline: d(-2), createdAt: now.toISOString() },
    { id: "t2", projectId: "p1", title: "Build component library", description: "Create reusable React components with Storybook", status: "in-progress", priority: "high", assignee: "Jamie", deadline: d(5), createdAt: now.toISOString() },
    { id: "t3", projectId: "p1", title: "Implement responsive nav", description: "Mobile-first navigation with smooth animations", status: "todo", priority: "medium", assignee: "Sam", deadline: d(8), createdAt: now.toISOString() },
    { id: "t4", projectId: "p1", title: "SEO audit", description: "Run Lighthouse and fix critical issues", status: "todo", priority: "low", assignee: "Taylor", deadline: d(14), createdAt: now.toISOString() },
    { id: "t5", projectId: "p2", title: "Onboarding flow", description: "Design and implement 3-step onboarding", status: "in-progress", priority: "high", assignee: "Jordan", deadline: d(3), createdAt: now.toISOString() },
    { id: "t6", projectId: "p2", title: "Push notification setup", description: "Integrate Firebase Cloud Messaging", status: "todo", priority: "medium", assignee: "Casey", deadline: d(10), createdAt: now.toISOString() },
    { id: "t7", projectId: "p2", title: "App Store assets", description: "Screenshots, icons, and descriptions", status: "done", priority: "medium", assignee: "Alex", deadline: d(-5), createdAt: now.toISOString() },
    { id: "t8", projectId: "p3", title: "Email copywriting", description: "Draft 5-email nurture sequence", status: "in-progress", priority: "high", assignee: "Riley", deadline: d(4), createdAt: now.toISOString() },
    { id: "t9", projectId: "p3", title: "Social media calendar", description: "Schedule 30 days of content", status: "todo", priority: "medium", assignee: "Morgan", deadline: d(7), createdAt: now.toISOString() },
  ];
  saveTasks(tasks);
  return tasks;
}
