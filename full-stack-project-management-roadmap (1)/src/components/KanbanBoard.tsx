import type { Project, Task, TaskStatus } from "../types";

interface Props {
  projects: Project[];
  tasks: Task[];
  onUpdate: (t: Task) => void;
  onEdit: (t: Task) => void;
}

const COLUMNS: { id: TaskStatus; label: string; accent: string }[] = [
  { id: "todo", label: "To Do", accent: "bg-slate-500" },
  { id: "in-progress", label: "In Progress", accent: "bg-amber-500" },
  { id: "done", label: "Done", accent: "bg-emerald-500" },
];

export function KanbanBoard({ projects, tasks, onUpdate, onEdit }: Props) {
  const onDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData("text/plain", taskId);
  };
  const onDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const t = tasks.find((x) => x.id === id);
    if (t && t.status !== status) onUpdate({ ...t, status });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Board</h1>
        <p className="mt-1 text-sm text-slate-400">Drag tasks between columns to update their status.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {COLUMNS.map((col) => {
          const items = tasks.filter((t) => t.status === col.id);
          return (
            <div
              key={col.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => onDrop(e, col.id)}
              className="flex min-h-[400px] flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-3"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className={"h-2 w-2 rounded-full " + col.accent} />
                  <span className="text-sm font-semibold text-white">{col.label}</span>
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-400">{items.length}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {items.map((t) => {
                  const proj = projects.find((p) => p.id === t.projectId);
                  const overdue = t.status !== "done" && t.deadline && new Date(t.deadline) < new Date(new Date().toDateString());
                  return (
                    <div
                      key={t.id}
                      draggable
                      onDragStart={(e) => onDragStart(e, t.id)}
                      onClick={() => onEdit(t)}
                      className="cursor-grab rounded-lg border border-slate-800 bg-slate-900 p-3 shadow-sm transition hover:border-slate-700 hover:shadow-md active:cursor-grabbing"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1 text-sm font-medium text-white">{t.title}</div>
                        <span className={"rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase " + ({ high: "bg-red-500/20 text-red-400", medium: "bg-amber-500/20 text-amber-400", low: "bg-slate-700 text-slate-400" }[t.priority])}>{t.priority}</span>
                      </div>
                      {t.description && <div className="mt-1 line-clamp-2 text-xs text-slate-500">{t.description}</div>}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {proj && <span className="h-2 w-2 rounded-full" style={{ background: proj.color }} />}
                          <span className="truncate text-[11px] text-slate-500">{proj?.name}</span>
                        </div>
                        {t.deadline && (
                          <span className={"rounded px-1.5 py-0.5 text-[10px] " + (overdue ? "bg-red-500/10 text-red-400" : "bg-slate-800 text-slate-400")}>
                            {new Date(t.deadline).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                          </span>
                        )}
                      </div>
                      {t.assignee && (
                        <div className="mt-2 flex items-center gap-1.5 border-t border-slate-800 pt-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-[10px] font-bold text-white">{t.assignee[0]?.toUpperCase()}</span>
                          <span className="text-[11px] text-slate-400">{t.assignee}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
                {items.length === 0 && (
                  <div className="rounded-lg border-2 border-dashed border-slate-800 p-8 text-center text-xs text-slate-600">Drop tasks here</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
