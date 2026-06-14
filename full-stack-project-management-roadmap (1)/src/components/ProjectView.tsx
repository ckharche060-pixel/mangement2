import { useState } from "react";
import type { Project, Task } from "../types";
import { TaskModal } from "./Modals";

interface Props {
  projects: Project[];
  tasks: Task[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onCreateTask: (t: Task) => void;
  onUpdateTask: (t: Task) => void;
  onDeleteTask: (id: string) => void;
  onEditProject: (p: Project) => void;
  onDeleteProject: (id: string) => void;
}

export function ProjectView({ projects, tasks, selectedId, onSelect, onCreateTask, onUpdateTask, onDeleteTask, onEditProject, onDeleteProject }: Props) {
  const [modal, setModal] = useState<{ open: boolean; task: Task | null }>({ open: false, task: null });
  const selected = projects.find((p) => p.id === selectedId) || projects[0];

  if (!selected) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-12 text-center">
        <div className="text-5xl">📁</div>
        <h2 className="mt-4 text-xl font-semibold text-white">No projects yet</h2>
        <p className="mt-2 text-sm text-slate-400">Create your first project from the Projects tab to start adding tasks.</p>
      </div>
    );
  }

  const projectTasks = tasks.filter((t) => t.projectId === selected.id);
  const done = projectTasks.filter((t) => t.status === "done").length;
  const pct = projectTasks.length ? Math.round((done / projectTasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <button onClick={() => onSelect(null)} className="mb-2 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3.5 w-3.5"><path d="M15 18l-6-6 6-6" /></svg>
            All projects
          </button>
          <div className="flex items-center gap-3">
            <span className="h-4 w-4 rounded-full" style={{ background: selected.color }} />
            <h1 className="text-2xl font-bold tracking-tight text-white">{selected.name}</h1>
          </div>
          <p className="mt-1 text-sm text-slate-400">{selected.description}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => onEditProject(selected)} className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-200 hover:bg-slate-700">Edit</button>
          <button onClick={() => { if (confirm("Delete this project and all its tasks?")) { onDeleteProject(selected.id); onSelect(null); } }} className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400 hover:bg-red-500/20">Delete</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="Total" value={projectTasks.length} />
        <Stat label="To Do" value={projectTasks.filter((t) => t.status === "todo").length} />
        <Stat label="In Progress" value={projectTasks.filter((t) => t.status === "in-progress").length} />
        <Stat label="Done" value={`${done} (${pct}%)`} />
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60">
        <div className="flex items-center justify-between border-b border-slate-800 p-4">
          <h2 className="font-semibold text-white">Tasks</h2>
          <button onClick={() => setModal({ open: true, task: null })} className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-3 py-1.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 hover:opacity-90">+ Add Task</button>
        </div>
        {projectTasks.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">No tasks yet. Add one to get started.</div>
        ) : (
          <div className="divide-y divide-slate-800">
            {projectTasks.map((t) => (
              <TaskRow key={t.id} task={t} onClick={() => setModal({ open: true, task: t })} onStatusChange={(s) => onUpdateTask({ ...t, status: s })} />
            ))}
          </div>
        )}
      </div>

      <TaskModal
        open={modal.open}
        onClose={() => setModal({ open: false, task: null })}
        projectId={selected.id}
        task={modal.task}
        onSave={(t) => (modal.task ? onUpdateTask(t) : onCreateTask(t))}
        onDelete={onDeleteTask}
      />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="text-xs uppercase tracking-wider text-slate-400">{label}</div>
      <div className="mt-1 text-xl font-bold text-white">{value}</div>
    </div>
  );
}

function TaskRow({ task, onClick, onStatusChange }: { task: Task; onClick: () => void; onStatusChange: (s: Task["status"]) => void }) {
  const priorityColor = { high: "text-red-400 bg-red-500/10", medium: "text-amber-400 bg-amber-500/10", low: "text-slate-400 bg-slate-500/10" }[task.priority];
  const statusColor = { todo: "text-slate-400", "in-progress": "text-amber-400", done: "text-emerald-400" }[task.status];
  const overdue = task.status !== "done" && task.deadline && new Date(task.deadline) < new Date(new Date().toDateString());

  return (
    <button onClick={onClick} className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-slate-800/40">
      <input
        type="checkbox"
        checked={task.status === "done"}
        onChange={(e) => { e.stopPropagation(); onStatusChange(e.target.checked ? "done" : "todo"); }}
        onClick={(e) => e.stopPropagation()}
        className="h-4 w-4 cursor-pointer rounded border-slate-600 bg-slate-800 accent-indigo-500"
      />
      <div className="min-w-0 flex-1">
        <div className={"font-medium " + (task.status === "done" ? "text-slate-500 line-through" : "text-white")}>{task.title}</div>
        {task.description && <div className="mt-0.5 truncate text-xs text-slate-500">{task.description}</div>}
      </div>
      <div className="flex items-center gap-2">
        {task.assignee && (
          <div className="hidden items-center gap-1.5 rounded-full bg-slate-800 px-2 py-1 text-[11px] text-slate-300 md:flex">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-[9px] font-bold text-white">{task.assignee[0]?.toUpperCase()}</span>
            {task.assignee}
          </div>
        )}
        <span className={"rounded-md px-2 py-0.5 text-[10px] font-medium uppercase " + priorityColor}>{task.priority}</span>
        <span className={"hidden text-[11px] md:inline " + statusColor}>{task.status === "in-progress" ? "In Progress" : task.status === "done" ? "Done" : "To Do"}</span>
        {task.deadline && (
          <span className={"rounded-md px-2 py-0.5 text-[11px] " + (overdue ? "bg-red-500/10 text-red-400" : "bg-slate-800 text-slate-400")}>
            {new Date(task.deadline).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
          </span>
        )}
      </div>
    </button>
  );
}
