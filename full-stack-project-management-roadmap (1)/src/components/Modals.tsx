import { useState, useEffect } from "react";
import type { Project, Task, TaskPriority, TaskStatus } from "../types";
import { COLORS, uid } from "../storage";

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (p: Project) => void;
  project?: Project | null;
}

export function ProjectModal({ open, onClose, onSave, project }: ProjectModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(COLORS[0]);

  useEffect(() => {
    if (project) {
      setName(project.name);
      setDescription(project.description);
      setColor(project.color);
    } else {
      setName("");
      setDescription("");
      setColor(COLORS[0]);
    }
  }, [project, open]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      id: project?.id || uid(),
      name: name.trim(),
      description: description.trim(),
      color,
      createdAt: project?.createdAt || new Date().toISOString(),
    });
    onClose();
  };

  return (
    <Overlay onClose={onClose}>
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <h2 className="text-lg font-semibold text-white">{project ? "Edit Project" : "New Project"}</h2>
        <p className="mt-1 text-sm text-slate-400">Organize tasks under a single project umbrella.</p>
        <div className="mt-5 space-y-4">
          <Field label="Project name">
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Website Redesign" className="input" required />
          </Field>
          <Field label="Description">
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="What is this project about?" className="input resize-none" />
          </Field>
          <Field label="Color">
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button type="button" key={c} onClick={() => setColor(c)} className={"h-8 w-8 rounded-full border-2 transition " + (color === c ? "border-white scale-110" : "border-transparent")} style={{ background: c }} />
              ))}
            </div>
          </Field>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">Cancel</button>
          <button type="submit" className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 hover:opacity-90">{project ? "Save" : "Create"}</button>
        </div>
      </form>
    </Overlay>
  );
}

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (t: Task) => void;
  onDelete?: (id: string) => void;
  projectId: string;
  task?: Task | null;
}

export function TaskModal({ open, onClose, onSave, onDelete, projectId, task }: TaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [assignee, setAssignee] = useState("");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
      setPriority(task.priority);
      setAssignee(task.assignee);
      setDeadline(task.deadline);
    } else {
      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("medium");
      setAssignee("");
      setDeadline("");
    }
  }, [task, open]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: task?.id || uid(),
      projectId,
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      assignee: assignee.trim(),
      deadline,
      createdAt: task?.createdAt || new Date().toISOString(),
    });
    onClose();
  };

  return (
    <Overlay onClose={onClose}>
      <form onSubmit={submit} className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <h2 className="text-lg font-semibold text-white">{task ? "Edit Task" : "New Task"}</h2>
        <div className="mt-5 space-y-4">
          <Field label="Title">
            <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Design homepage mockup" className="input" required />
          </Field>
          <Field label="Description">
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Task details, acceptance criteria..." className="input resize-none" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Status">
              <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)} className="input">
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </Field>
            <Field label="Priority">
              <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)} className="input">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </Field>
            <Field label="Assignee">
              <input value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="Name" className="input" />
            </Field>
            <Field label="Deadline">
              <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="input" />
            </Field>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between">
          {task && onDelete ? (
            <button type="button" onClick={() => { onDelete(task.id); onClose(); }} className="rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10">Delete</button>
          ) : <span />}
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm text-slate-300 hover:bg-slate-800">Cancel</button>
            <button type="submit" className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 hover:opacity-90">{task ? "Save" : "Create"}</button>
          </div>
        </div>
      </form>
    </Overlay>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">{label}</span>
      {children}
    </label>
  );
}

function Overlay({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </div>
  );
}
