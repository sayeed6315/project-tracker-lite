<<<<<<< HEAD
"use client";
import { useMemo, useState } from "react";
import {
  Plus,
  FolderKanban,
  SlidersHorizontal,
  ArrowUpDown,
  Trash2,
  X,
} from "lucide-react";
import AppShell from "./AppShell";
import { DEFAULT_PROJECT_ICON, getProjectStatus } from "./projectData";
import { useWorkspace } from "@/context/WorkspaceContext";
import { ProjectRow } from "./Dashboard";
import ConfirmDialog from "./ConfirmDialog";
=======
'use client';
import { useMemo, useState } from 'react';
import { Plus, FolderKanban, SlidersHorizontal, ArrowUpDown, Trash2, X } from 'lucide-react';
import AppShell from './AppShell';
import { DEFAULT_PROJECT_ICON, getProjectStatus } from './projectData';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ProjectRow } from './Dashboard';
import ConfirmDialog from './ConfirmDialog';
import StatusBadge from './ui/StatusBadge';
>>>>>>> 0dca377 (Changes done)

export default function ProjectsPage() {
  const { projects, setProjects } = useWorkspace();
  const [showForm, setShowForm] = useState(false);
<<<<<<< HEAD
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [icon, setIcon] = useState(DEFAULT_PROJECT_ICON);
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
=======
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [icon, setIcon] = useState(DEFAULT_PROJECT_ICON);
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
>>>>>>> 0dca377 (Changes done)
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
<<<<<<< HEAD
  const [deleteError, setDeleteError] = useState("");
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const visibleProjects = projects
    .filter((project) => {
      const status = getProjectStatus(project.tasks || []);
      const due = project.dueDate || "";
      switch (filter) {
        case "todo":
          return status === "To Do";
        case "in-progress":
          return status === "In Progress";
        case "completed":
          return status === "Completed";
        case "low":
          return (project.priority || "Medium") === "Low";
        case "medium":
          return (project.priority || "Medium") === "Medium";
        case "high":
          return (project.priority || "Medium") === "High";
        case "overdue":
          return Boolean(due) && due < todayKey && status !== "Completed";
        case "today":
          return due === todayKey && status !== "Completed";
        case "upcoming":
          return Boolean(due) && due > todayKey && status !== "Completed";
=======
  const [deleteError, setDeleteError] = useState('');
  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const visibleProjects = projects
    .filter((project) => project.name.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    .filter((project) => {
      const status = getProjectStatus(project.tasks || []);
      const due = project.dueDate || '';
      switch (filter) {
        case 'todo':
          return status === 'To Do';
        case 'in-progress':
          return status === 'In Progress';
        case 'completed':
          return status === 'Completed';
        case 'low':
          return (project.priority || 'Medium') === 'Low';
        case 'medium':
          return (project.priority || 'Medium') === 'Medium';
        case 'high':
          return (project.priority || 'Medium') === 'High';
        case 'overdue':
          return Boolean(due) && due < todayKey && status !== 'Completed';
        case 'today':
          return due === todayKey && status !== 'Completed';
        case 'upcoming':
          return Boolean(due) && due > todayKey && status !== 'Completed';
>>>>>>> 0dca377 (Changes done)
        default:
          return true;
      }
    })
    .sort((a, b) => {
      const priorityRank = { High: 3, Medium: 2, Low: 1 };
      switch (sort) {
<<<<<<< HEAD
        case "oldest":
          return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
        case "name-asc":
          return a.name.localeCompare(b.name);
        case "name-desc":
          return b.name.localeCompare(a.name);
        case "due-asc":
          return (a.dueDate || "9999-12-31").localeCompare(
            b.dueDate || "9999-12-31",
          );
        case "due-desc":
          return (b.dueDate || "0000-01-01").localeCompare(
            a.dueDate || "0000-01-01",
          );
        case "priority-high":
          return (
            priorityRank[b.priority || "Medium"] -
            priorityRank[a.priority || "Medium"]
          );
        case "priority-low":
          return (
            priorityRank[a.priority || "Medium"] -
            priorityRank[b.priority || "Medium"]
          );
        case "updated":
          return (
            new Date(b.updatedAt || b.createdAt || 0) -
            new Date(a.updatedAt || a.createdAt || 0)
=======
        case 'oldest':
          return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'due-asc':
          return (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31');
        case 'due-desc':
          return (b.dueDate || '0000-01-01').localeCompare(a.dueDate || '0000-01-01');
        case 'priority-high':
          return priorityRank[b.priority || 'Medium'] - priorityRank[a.priority || 'Medium'];
        case 'priority-low':
          return priorityRank[a.priority || 'Medium'] - priorityRank[b.priority || 'Medium'];
        case 'updated':
          return (
            new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0)
>>>>>>> 0dca377 (Changes done)
          );
        default:
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
    });
  async function addProject(event) {
    event.preventDefault();
    if (!title.trim()) return;
    try {
<<<<<<< HEAD
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
=======
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
>>>>>>> 0dca377 (Changes done)
        body: JSON.stringify({
          name: title.trim(),
          description,
          dueDate,
          icon: icon || DEFAULT_PROJECT_ICON,
          priority,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setProjects((current) => [data.project, ...current]);
<<<<<<< HEAD
      setTitle("");
      setDescription("");
      setDueDate("");
      setIcon(DEFAULT_PROJECT_ICON);
      setPriority("Medium");
      setShowForm(false);
    } catch (error) {
      alert(error.message || "Unable to create project.");
=======
      setTitle('');
      setDescription('');
      setDueDate('');
      setIcon(DEFAULT_PROJECT_ICON);
      setPriority('Medium');
      setShowForm(false);
    } catch (error) {
      alert(error.message || 'Unable to create project.');
>>>>>>> 0dca377 (Changes done)
    }
  }
  const visibleIds = visibleProjects.map((project) => project.id);
  const allVisibleSelected =
<<<<<<< HEAD
    projects.length > 0 &&
    projects.every((project) => selectedIds.includes(project.id));
  function toggleSelected(id) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
=======
    projects.length > 0 && projects.every((project) => selectedIds.includes(project.id));
  function toggleSelected(id) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
>>>>>>> 0dca377 (Changes done)
    );
  }
  function toggleSelectAll() {
    const allIds = projects.map((project) => project.id);
    setSelectedIds((current) =>
      allVisibleSelected
        ? current.filter((id) => !allIds.includes(id))
        : [...new Set([...current, ...allIds])],
    );
  }
  async function deleteSelected() {
<<<<<<< HEAD
    const ids = selectedIds.filter((id) =>
      projects.some((project) => project.id === id),
    );
    if (!ids.length) return;
    setBulkBusy(true);
    setDeleteError("");
    try {
      const response = await fetch("/api/projects/bulk", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Unable to delete selected projects.");
      setProjects((current) =>
        current.filter((project) => !ids.includes(project.id)),
      );
=======
    const ids = selectedIds.filter((id) => projects.some((project) => project.id === id));
    if (!ids.length) return;
    setBulkBusy(true);
    setDeleteError('');
    try {
      const response = await fetch('/api/projects/bulk', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to delete selected projects.');
      setProjects((current) => current.filter((project) => !ids.includes(project.id)));
>>>>>>> 0dca377 (Changes done)
      setSelectedIds([]);
      setConfirmDeleteOpen(false);
      setDeleteDialogOpen(false);
    } catch (error) {
<<<<<<< HEAD
      setDeleteError(error.message || "Unable to delete selected projects.");
=======
      setDeleteError(error.message || 'Unable to delete selected projects.');
>>>>>>> 0dca377 (Changes done)
    } finally {
      setBulkBusy(false);
    }
  }
  return (
    <AppShell active="projects">
      <header className="page-header">
        <div>
          <p className="eyebrow accent">WORKSPACE</p>
          <h1>Projects</h1>
          <p className="muted">All your projects in one place.</p>
        </div>
        <div className="workspace-header-actions">
          <button
            className="danger-outline-button button-with-icon"
            type="button"
            onClick={() => {
              setSelectedIds([]);
<<<<<<< HEAD
              setDeleteError("");
=======
              setDeleteError('');
>>>>>>> 0dca377 (Changes done)
              setDeleteDialogOpen(true);
            }}
            disabled={!projects.length}
          >
            <Trash2 size={16} /> Delete
          </button>
          <button
            className="primary-button button-with-icon"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={17} /> New Project
          </button>
        </div>
      </header>
      {showForm && (
        <section className="content-panel form-panel">
          <div className="section-heading">
            <div>
              <h2>Create a project</h2>
              <p className="muted">Add the basic details to get started.</p>
            </div>
          </div>
          <form className="settings-form project-form" onSubmit={addProject}>
            <label>
              Project name
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Website redesign"
                required
              />
            </label>
            <label>
              Description
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
                placeholder="What is this project about?"
              />
            </label>
            <div className="form-two-columns">
              <label>
                Due date
<<<<<<< HEAD
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </label>
              <label>
                Priority
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
=======
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </label>
              <label>
                Priority
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
>>>>>>> 0dca377 (Changes done)
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </label>
            </div>
            <label>
              Project icon
              <select value={icon} onChange={(e) => setIcon(e.target.value)}>
                <option value="briefcase">Briefcase</option>
                <option value="smartphone">Mobile</option>
                <option value="graduation">Education</option>
                <option value="wallet">Finance</option>
                <option value="code">Code</option>
                <option value="rocket">Launch</option>
                <option value="chart">Analytics</option>
                <option value="palette">Design</option>
              </select>
            </label>
            <div className="form-actions">
              <button className="primary-button" type="submit">
                Create project
              </button>
<<<<<<< HEAD
              <button
                className="outline-button"
                type="button"
                onClick={() => setShowForm(false)}
              >
=======
              <button className="outline-button" type="button" onClick={() => setShowForm(false)}>
>>>>>>> 0dca377 (Changes done)
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}
      <section className="content-panel">
        <div className="section-heading">
          <div>
            <h2 className="all-projects-heading">
              <span className="all-projects-title">All Projects</span>
<<<<<<< HEAD
              <span
                className="count-pill"
                aria-label={`${visibleProjects.length} projects`}
              >
=======
              <span className="count-pill" aria-label={`${visibleProjects.length} projects`}>
>>>>>>> 0dca377 (Changes done)
                {visibleProjects.length}
              </span>
            </h2>
            <p className="muted">Select a project to view its details.</p>
          </div>
        </div>
        <div className="project-list-controls">
<<<<<<< HEAD
=======
          <label className="list-control project-search-control">
            <span>Search projects</span>
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by project name"
              aria-label="Search projects"
            />
          </label>
>>>>>>> 0dca377 (Changes done)
          <label className="list-control">
            <span>
              <SlidersHorizontal size={15} /> Filter
            </span>
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              aria-label="Filter projects"
            >
              <option value="all">All Projects</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
              <option value="overdue">Overdue</option>
              <option value="today">Due Today</option>
              <option value="upcoming">Upcoming</option>
            </select>
          </label>
          <label className="list-control">
            <span>
              <ArrowUpDown size={15} /> Sort by
            </span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="Sort projects"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name-asc">Name A–Z</option>
              <option value="name-desc">Name Z–A</option>
              <option value="due-asc">Due Date: Earliest</option>
              <option value="due-desc">Due Date: Latest</option>
              <option value="priority-high">Priority: High to Low</option>
              <option value="priority-low">Priority: Low to High</option>
              <option value="updated">Recently Updated</option>
            </select>
          </label>
        </div>
        {visibleProjects.length ? (
          <div className="project-table-wrap">
            <div className="project-table-heading">
              <span aria-hidden="true"></span>
              <span>Project Name</span>
              <span>Priority</span>
              <span>Status</span>
              <span>Progress</span>
            </div>
            <div className="project-list">
              {visibleProjects.map((project) => (
                <ProjectRow key={project.id} project={project} />
              ))}
            </div>
          </div>
        ) : (
          <div className="empty-state">
            <FolderKanban size={28} />
            <p>
              {projects.length
<<<<<<< HEAD
                ? "No projects match the selected filter."
                : "No projects yet. Create your first project."}
=======
                ? 'No projects match the selected filter.'
                : 'No projects yet. Create your first project.'}
>>>>>>> 0dca377 (Changes done)
            </p>
          </div>
        )}
      </section>
      {deleteDialogOpen && (
        <div
          className="confirm-backdrop project-delete-backdrop"
          role="presentation"
          onMouseDown={(event) => {
<<<<<<< HEAD
            if (event.target === event.currentTarget && !bulkBusy)
              setDeleteDialogOpen(false);
=======
            if (event.target === event.currentTarget && !bulkBusy) setDeleteDialogOpen(false);
>>>>>>> 0dca377 (Changes done)
          }}
        >
          <section
            className="project-selection-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-delete-title"
          >
            <div className="project-selection-header">
              <div>
                <span className="confirm-icon destructive">
                  <Trash2 size={21} />
                </span>
                <h2 id="project-delete-title">Delete Projects</h2>
<<<<<<< HEAD
                <p className="muted">
                  Choose the projects you want to permanently delete.
                </p>
=======
                <p className="muted">Choose the projects you want to permanently delete.</p>
>>>>>>> 0dca377 (Changes done)
              </div>
              <button
                className="confirm-close"
                type="button"
                onClick={() => setDeleteDialogOpen(false)}
                disabled={bulkBusy}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <label className="project-select-all">
<<<<<<< HEAD
              <input
                type="checkbox"
                checked={allVisibleSelected}
                onChange={toggleSelectAll}
              />{" "}
=======
              <input type="checkbox" checked={allVisibleSelected} onChange={toggleSelectAll} />{' '}
>>>>>>> 0dca377 (Changes done)
              <strong>Select All Projects</strong>
              <span>{projects.length} total</span>
            </label>
            <div className="project-selection-list">
              {projects.map((project) => (
                <label className="project-selection-item" key={project.id}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(project.id)}
                    onChange={() => toggleSelected(project.id)}
                  />
                  <span>
                    <strong>{project.name}</strong>
<<<<<<< HEAD
                    <small>
                      {project.priority || "Medium"} priority ·{" "}
                      {getProjectStatus(project.tasks || [])}
                    </small>
=======
                    <small>{project.priority || 'Medium'} priority · </small>
                    <StatusBadge
                      status={getProjectStatus(project.tasks || [])}
                      className="status project-selection-status"
                    />
>>>>>>> 0dca377 (Changes done)
                  </span>
                </label>
              ))}
            </div>
            {deleteError && (
              <p className="form-error" role="alert">
                {deleteError}
              </p>
            )}
            <div className="project-selection-footer">
              <span>{selectedIds.length} selected</span>
              <div>
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setDeleteDialogOpen(false)}
                  disabled={bulkBusy}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="confirm-danger-button"
                  onClick={() => setConfirmDeleteOpen(true)}
                  disabled={!selectedIds.length || bulkBusy}
                >
                  Delete Selected
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
      <ConfirmDialog
        open={confirmDeleteOpen}
<<<<<<< HEAD
        title={`Delete ${selectedIds.length} ${selectedIds.length === 1 ? "project" : "projects"}?`}
=======
        title={`Delete ${selectedIds.length} ${selectedIds.length === 1 ? 'project' : 'projects'}?`}
>>>>>>> 0dca377 (Changes done)
        description="The selected projects and their tasks will be permanently deleted. This action cannot be undone."
        confirmLabel="Delete permanently"
        destructive
        busy={bulkBusy}
        onCancel={() => setConfirmDeleteOpen(false)}
        onConfirm={deleteSelected}
      />
    </AppShell>
  );
}
