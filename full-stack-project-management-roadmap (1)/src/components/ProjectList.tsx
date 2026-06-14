import type { Project, Task } from "../types";

interface Props {
  projects: Project[];
  tasks: Task[];
  onSelect: (id: string) => void;
  onNew: () => void;
  onEdit: (p: Project) => void;
  onDelete: (id: string) => void;
}

export function ProjectList({ projects, tasks, onSelect, onNew, onEdit, onDelete }: Props) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Projects</h1>
          <p className="mt-1 text-sm text-slate-400">All your projects in one place.</p>
        </div>
        <button onClick={onNew} className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 hover:opacity-90">+ New Project</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => {
          const pt = tasks.filter((t) => t.projectId === p.id);
          const done = pt.filter((t) => t.status === "done").length;
          const pct = pt.length ? Math.round((done / pt.length) * 100) : 0;
          const overdue = pt.filter((t) => t.status !== "done" && t.deadline && new Date(t.deadline) < new Date(new Date().toDateString())).length;
          return (
            <div key={p.id} className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-slate-700">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-3xl transition group-hover:opacity-30" style={{ background: p.color }} />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <button onClick={() => onSelect(p.id)} className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                      <h3 className="text-base font-semibold text-white">{p.name}</h3>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">{p.description || "No description"}</p>
                  </button>
                  <div className="flex gap-1 opacity-0 transition group-hover:opacity-100">
                    <button onClick={() => onEdit(p)} className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white" title="Edit">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                    </button>
                    <button onClick={() => { if (confirm("Delete this project?")) onDelete(p.id); }} className="rounded p-1 text-slate-400 hover:bg-red-500/10 hover:text-red-400" title="Delete">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4"><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">{done} of {pt.length} tasks</span>
                    <span className="font-semibold text-white">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full transition-all" style={{ width: pct + "%", background: `linear-gradient(90deg, ${p.color}, ${p.color}cc)` }} />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3">
                  <div className="flex gap-3 text-[11px]">
                    <span className="text-amber-400">{pt.filter((t) => t.status === "in-progress").length} active</span>
                    {overdue > 0 && <span className="text-red-400">{overdue} overdue</span>}
                  </div>
                  <button onClick={() => onSelect(p.id)} className="text-[11px] font-medium text-indigo-400 hover:text-indigo-300">Open →</button>
                </div>
              </div>
            </div>
          );
        })}

        <button onClick={onNew} className="flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-800 text-slate-500 transition hover:border-indigo-500/50 hover:bg-indigo-500/5 hover:text-indigo-400">
          <div className="text-3xl">+</div>
          <div className="text-sm font-medium">Create New Project</div>
        </button>
      </div>
    </div>
  );
}
