import { useEffect, useState } from "react";
import type { Project, Task, View } from "./types";
import { loadProjects, loadTasks, saveProjects, saveTasks } from "./storage";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { ProjectList } from "./components/ProjectList";
import { ProjectView } from "./components/ProjectView";
import { KanbanBoard } from "./components/KanbanBoard";
import { Roadmap } from "./components/Roadmap";
import { ProjectModal, TaskModal } from "./components/Modals";

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [projectModal, setProjectModal] = useState<{ open: boolean; project: Project | null }>({ open: false, project: null });
  const [taskModal, setTaskModal] = useState<{ open: boolean; task: Task | null }>({ open: false, task: null });

  useEffect(() => {
    setProjects(loadProjects());
    setTasks(loadTasks());
  }, []);

  useEffect(() => { saveProjects(projects); }, [projects]);
  useEffect(() => { saveTasks(tasks); }, [tasks]);

  const saveProject = (p: Project) => {
    setProjects((prev) => {
      const i = prev.findIndex((x) => x.id === p.id);
      if (i === -1) return [p, ...prev];
      const next = [...prev]; next[i] = p; return next;
    });
  };
  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setTasks((prev) => prev.filter((t) => t.projectId !== id));
  };

  const saveTask = (t: Task) => {
    setTasks((prev) => {
      const i = prev.findIndex((x) => x.id === t.id);
      if (i === -1) return [t, ...prev];
      const next = [...prev]; next[i] = t; return next;
    });
  };
  const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const openProject = (id: string) => {
    setSelectedProjectId(id);
    setView("projects");
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-200">
      <Sidebar view={view} setView={(v) => { setView(v); if (v !== "projects") setSelectedProjectId(null); }} />

      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-7xl p-6 lg:p-10">
          {view === "dashboard" && (
            <Dashboard projects={projects} tasks={tasks} onSelectProject={openProject} />
          )}

          {view === "projects" && !selectedProjectId && (
            <ProjectList
              projects={projects}
              tasks={tasks}
              onSelect={openProject}
              onNew={() => setProjectModal({ open: true, project: null })}
              onEdit={(p) => setProjectModal({ open: true, project: p })}
              onDelete={deleteProject}
            />
          )}

          {view === "projects" && selectedProjectId && (
            <ProjectView
              projects={projects}
              tasks={tasks}
              selectedId={selectedProjectId}
              onSelect={setSelectedProjectId}
              onCreateTask={saveTask}
              onUpdateTask={saveTask}
              onDeleteTask={deleteTask}
              onEditProject={(p) => setProjectModal({ open: true, project: p })}
              onDeleteProject={deleteProject}
            />
          )}

          {view === "kanban" && (
            <KanbanBoard
              projects={projects}
              tasks={tasks}
              onUpdate={saveTask}
              onEdit={(t) => setTaskModal({ open: true, task: t })}
            />
          )}

          {view === "roadmap" && <Roadmap />}
        </div>
      </main>

      <ProjectModal
        open={projectModal.open}
        onClose={() => setProjectModal({ open: false, project: null })}
        onSave={saveProject}
        project={projectModal.project}
      />
      <TaskModal
        open={taskModal.open}
        onClose={() => setTaskModal({ open: false, task: null })}
        projectId={taskModal.task?.projectId || selectedProjectId || projects[0]?.id || ""}
        task={taskModal.task}
        onSave={saveTask}
        onDelete={deleteTask}
      />
    </div>
  );
}
