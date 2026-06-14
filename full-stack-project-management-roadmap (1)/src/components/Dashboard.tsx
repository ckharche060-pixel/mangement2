import type { Project, Task } from "../types";

export function Dashboard({ projects, tasks, onSelectProject }: { projects: Project[]; tasks: Task[]; onSelectProject: (id: string) => void }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === "done").length;
  const inProgress = tasks.filter((t) => t.status === "in-progress").length;
  const overdue = tasks.filter((t) => t.status !== "done" && t.deadline && new Date(t.deadline) < new Date(new Date().toDateString())).length;
  const completion = total ? Math.round((done / total) * 100) : 0;

  const stats = [
    { label: "Total Tasks", value: total, color: "from-indigo-500 to-purple-600", icon: "📋" },
    { label: "In Progress", value: inProgress, color: "from-amber-500 to-orange-600", icon: "⚡" },
    { label: "Completed", value: done, color: "from-emerald-500 to-teal-600", icon: "✅" },
    { label: "Overdue", value: overdue, color: "from-rose-500 to-pink-600", icon: "⏰" },
  ];

  const upcoming = tasks
    .filter((t) => t.status !== "done" && t.deadline)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">Overview of your projects and team progress.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60 p-5">
            <div className={"absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br " + s.color + " opacity-20 blur-2xl"} />
            <div className="relative">
              <div className="text-2xl">{s.icon}</div>
              <div className="mt-3 text-3xl font-bold text-white">{s.value}</div>
              <div className="text-xs uppercase tracking-wider text-slate-400">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-white">Projects</h2>
            <span className="text-xs text-slate-500">{projects.length} total</span>
          </div>
          <div className="space-y-3">
            {projects.map((p) => {
              const pt = tasks.filter((t) => t.projectId === p.id);
              const pd = pt.filter((t) => t.status === "done").length;
              const pct = pt.length ? Math.round((pd / pt.length) * 100) : 0;
              return (
                <button key={p.id} onClick={() => onSelectProject(p.id)} className="group block w-full rounded-lg border border-slate-800 bg-slate-900 p-4 text-left transition hover:border-slate-700 hover:bg-slate-800/60">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.color }} />
                        <div className="truncate font-medium text-white">{p.name}</div>
                      </div>
                      <div className="mt-1 truncate text-xs text-slate-400">{p.description}</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-sm font-semibold text-white">{pct}%</div>
                      <div className="text-[10px] text-slate-500">{pd}/{pt.length} tasks</div>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div className="h-full rounded-full transition-all" style={{ width: pct + "%", background: `linear-gradient(90deg, ${p.color}, ${p.color}dd)` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="mb-4 font-semibold text-white">Overall Progress</h2>
          <div className="flex flex-col items-center justify-center py-4">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="10" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="url(#grad)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(completion / 100) * 264} 264`}
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute text-center">
                <div className="text-3xl font-bold text-white">{completion}%</div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Done</div>
              </div>
            </div>
          </div>
          <div className="mt-2 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">Total tasks</span><span className="text-white">{total}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Completed</span><span className="text-emerald-400">{done}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Remaining</span><span className="text-amber-400">{total - done}</span></div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="mb-4 font-semibold text-white">Upcoming Deadlines</h2>
        {upcoming.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">No upcoming deadlines. 🎉</p>
        ) : (
          <div className="divide-y divide-slate-800">
            {upcoming.map((t) => {
              const proj = projects.find((p) => p.id === t.projectId);
              const daysLeft = Math.ceil((new Date(t.deadline).getTime() - new Date(new Date().toDateString()).getTime()) / 86400000);
              const overdue = daysLeft < 0;
              return (
                <div key={t.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full" style={{ background: proj?.color }} />
                    <div>
                      <div className="font-medium text-white">{t.title}</div>
                      <div className="text-xs text-slate-500">{proj?.name} · {t.assignee || "Unassigned"}</div>
                    </div>
                  </div>
                  <div className={"rounded-md px-2.5 py-1 text-xs font-medium " + (overdue ? "bg-red-500/10 text-red-400" : daysLeft <= 2 ? "bg-amber-500/10 text-amber-400" : "bg-slate-800 text-slate-300")}>
                    {overdue ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? "Today" : `${daysLeft}d left`}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
