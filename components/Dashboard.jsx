"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  FolderKanban,
  BriefcaseBusiness,
  Smartphone,
  GraduationCap,
  Wallet,
  ArrowUpRight,
  Plus,
  CirclePlay,
  CircleCheck,
  ListTodo,
  Code2,
  Rocket,
  ChartLine,
  Palette,
} from "lucide-react";
import AppShell from "./AppShell";
import {
  DEFAULT_PROJECT_ICON,
  getProjectStatus,
  getProjectProgress,
} from "./projectData";
import { useWorkspace } from "@/context/WorkspaceContext";

const iconMap = {
  briefcase: BriefcaseBusiness,
  smartphone: Smartphone,
  graduation: GraduationCap,
  wallet: Wallet,
  code: Code2,
  rocket: Rocket,
  chart: ChartLine,
  palette: Palette,
};
function ProjectIcon({ type }) {
  const Icon = iconMap[type] || FolderKanban;
  return (
    <span className="project-icon">
      <Icon size={21} />
    </span>
  );
}

export default function Dashboard() {
  const { projects, setProjects, user } = useWorkspace();
  const name = (user?.name || "").split(" ")[0];
  const [newTitle, setNewTitle] = useState("");
  const [message, setMessage] = useState("");

  const stats = useMemo(
    () => ({
      total: projects.length,
      progress: projects.filter(
        (p) => getProjectStatus(p.tasks) === "In Progress",
      ).length,
      completed: projects.filter(
        (p) => getProjectStatus(p.tasks) === "Completed",
      ).length,
      todo: projects.filter((p) => getProjectStatus(p.tasks) === "To Do")
        .length,
    }),
    [projects],
  );
  async function addProject(event) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: title, icon: DEFAULT_PROJECT_ICON }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setProjects((current) => [data.project, ...current]);
      setNewTitle("");
      setMessage("Project created successfully.");
    } catch (error) {
      setMessage(error.message || "Unable to create project.");
    }
  }
  return (
    <AppShell active="dashboard">
      <header className="page-header dashboard-header">
        <div>
          <p className="eyebrow accent">YOUR WORKSPACE</p>
          <h1>Hello, {name}</h1>
          <p className="muted">
            Here is a quick snapshot of your project activity and priorities.
          </p>
        </div>
      </header>
      <section className="stats-grid">
        <Stat
          icon={<FolderKanban size={20} />}
          label="Total Projects"
          value={stats.total}
        />
        <Stat
          icon={<CirclePlay size={20} />}
          label="In Progress"
          value={stats.progress}
        />
        <Stat
          icon={<CircleCheck size={20} />}
          label="Completed"
          value={stats.completed}
        />
        <Stat icon={<ListTodo size={20} />} label="To Do" value={stats.todo} />
      </section>
      <section className="content-panel quick-action-panel">
        <div className="quick-action-copy">
          <p className="eyebrow accent">QUICK ACTION</p>
          <h2>Add a new project</h2>
          <p className="muted">
            Start a new project by entering a title below.
          </p>
        </div>
        <form className="quick-action-form" onSubmit={addProject}>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Project title"
            aria-label="Project title"
            required
          />
          <button className="primary-button button-with-icon">
            <Plus size={17} /> Add Project
          </button>
        </form>
        {message && (
          <p className="success-message" role="status">
            {message}
          </p>
        )}
      </section>
      <section className="content-panel recent-panel">
        <div className="section-heading">
          <div>
            <h2>Recent Projects</h2>
            <p className="muted">Pick up where you left off.</p>
          </div>
          <Link href="/projects" className="view-all-button">
            View All <ArrowUpRight size={16} />
          </Link>
        </div>
        {projects.slice(0, 3).length ? (
          <>
            <div className="dashboard-project-table-heading">
              <span></span>
              <span>Project Name</span>
              <span>Priority</span>
              <span>Status</span>
              <span>Progress</span>
            </div>
            <div className="project-list dashboard-project-list">
              {projects.slice(0, 3).map((project) => (
                <ProjectRow key={project.id} project={project} />
              ))}
            </div>
          </>
        ) : (
          <p className="empty-state">
            No projects yet. Add your first project above.
          </p>
        )}
      </section>
      <p className="footer-note">
        Project Tracker Lite · Keep your next step clear.
      </p>
    </AppShell>
  );
}
function Stat({ icon, label, value }) {
  return (
    <article className="stat-card stat-card-centered">
      <div className="stat-heading">
        <span className="stat-icon stat-icon-large">{icon}</span>
        <span className="stat-label">{label}</span>
      </div>
      <strong>{value}</strong>
    </article>
  );
}
export function ProjectRow({ project }) {
  const progress = getProjectProgress(project.tasks || []);
  const status = getProjectStatus(project.tasks || []);
  return (
    <Link
      className="project-row project-row-link"
      href={`/projects/${project.id}`}
    >
      <ProjectIcon type={project.icon} />
      <div className="project-info">
        <strong>{project.name}</strong>
        <small>
          Due{" "}
          {project.dueDate
            ? new Date(project.dueDate + "T00:00:00").toLocaleDateString(
                "en-IN",
                { day: "numeric", month: "short", year: "numeric" },
              )
            : "Not set"}
        </small>
      </div>
      <span
        className={`priority-badge priority-${(project.priority || "Medium").toLowerCase()}`}
      >
        {project.priority || "Medium"}
      </span>
      <span
        className={`status project-row-status status-${status.toLowerCase().replaceAll(" ", "-")}`}
      >
        {status}
      </span>
      <div className="progress-area">
        <div className="progress-track">
          <span style={{ width: `${progress}%` }} />
        </div>
        <small>{progress}%</small>
      </div>
    </Link>
  );
}
