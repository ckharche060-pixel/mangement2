import type { View } from "../types";

interface SidebarProps {
  view: View;
  setView: (v: View) => void;
  projectName?: string;
}

export function Sidebar({ view, setView }: SidebarProps) {
  const items: { id: View; label: string; icon: React.ReactNode }[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <rect x="3" y="3" width="7" height="9" /><rect x="14" y="3" width="7" height="5" /><rect x="14" y="12" width="7" height="9" /><rect x="3" y="16" width="7" height="5" />
        </svg>
      ),
    },
    {
      id: "projects",
      label: "Projects",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      id: "kanban",
      label: "Board",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <rect x="3" y="3" width="5" height="18" rx="1" /><rect x="10" y="3" width="5" height="12" rx="1" /><rect x="17" y="3" width="4" height="8" rx="1" />
        </svg>
      ),
    },
    {
      id: "roadmap",
      label: "Roadmap",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-slate-800 bg-slate-950/60 p-4">
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <div>
          <div className="text-sm font-bold tracking-tight text-white">TaskForge</div>
          <div className="text-[10px] uppercase tracking-widest text-slate-500">Project Suite</div>
        </div>
      </div>
      <nav className="flex flex-col gap-1">
        {items.map((it) => {
          const active = view === it.id;
          return (
            <button
              key={it.id}
              onClick={() => setView(it.id)}
              className={
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition " +
                (active
                  ? "bg-gradient-to-r from-indigo-500/20 to-purple-500/10 text-white shadow-inner"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200")
              }
            >
              <span className={active ? "text-indigo-400" : ""}>{it.icon}</span>
              {it.label}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-xl border border-slate-800 bg-gradient-to-br from-indigo-500/10 to-purple-600/5 p-4">
        <div className="text-xs font-semibold text-white">Full-Stack Guide</div>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
          Click <span className="text-indigo-300">Roadmap</span> to see the complete Node.js + MongoDB backend setup, deployment, and GitLab workflow.
        </p>
      </div>
    </aside>
  );
}
