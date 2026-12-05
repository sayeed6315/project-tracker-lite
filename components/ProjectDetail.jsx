"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Circle,
  Plus,
  Sparkles,
  Trash2,
  Pencil,
  Save,
  MoreVertical,
  CheckCircle2,
  Bot,
  Send,
  Clock3,
  Flag,
  Briefcase,
  Smartphone,
  GraduationCap,
  Wallet,
  Code2,
  Rocket,
  BarChart3,
  Palette,
} from "lucide-react";
import AppShell from "./AppShell";
import {
  getProjectStatus,
  getProjectProgress,
  DEFAULT_PROJECT_ICON,
} from "./projectData";
import { useWorkspace } from "@/context/WorkspaceContext";
import ConfirmDialog from "./ConfirmDialog";

const projectIconOptions = [
  ["briefcase", Briefcase, "Business"],
  ["smartphone", Smartphone, "Mobile"],
  ["graduation", GraduationCap, "Education"],
  ["wallet", Wallet, "Finance"],
  ["code", Code2, "Code"],
  ["rocket", Rocket, "Launch"],
  ["chart", BarChart3, "Analytics"],
  ["palette", Palette, "Design"],
];

const prettyDate = (value) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Not set";

export default function ProjectDetail({ projectId }) {
  const { projects, setProjects, loading } = useWorkspace();
  const [tab, setTab] = useState("Overview");
  const [showAddTask, setShowAddTask] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDue, setTaskDue] = useState("");
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  const [editIcon, setEditIcon] = useState(DEFAULT_PROJECT_ICON);
  const [editPriority, setEditPriority] = useState("Medium");
  const [assistantMessage, setAssistantMessage] = useState("");
  const [assistantNotice, setAssistantNotice] = useState("");
  const [assistantMessages, setAssistantMessages] = useState([]);
  const [assistantBusy, setAssistantBusy] = useState(false);
  const [assistantConnection, setAssistantConnection] = useState({
    status: "checking",
    message: "Checking AI connection...",
  });
  const [taskSaving, setTaskSaving] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [taskDeleteBusy, setTaskDeleteBusy] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [menuTask, setMenuTask] = useState(null);

  // Check the OpenAI connection.
  const checkAssistantConnection = useCallback(async () => {
    setAssistantConnection({
      status: "checking",
      message: "Checking AI connection...",
    });

    try {
      const response = await fetch("/api/ai/project-assistant");
      const data = await response.json();

      if (!response.ok || !data.connected) {
        setAssistantConnection({
          status: "disconnected",
          message: data.message || "OpenAI API is not connected.",
        });
        return;
      }

      setAssistantConnection({
        status: "connected",
        message: `Connected to ${data.model}`,
      });
    } catch {
      setAssistantConnection({
        status: "disconnected",
        message: "Unable to connect. Check your internet connection.",
      });
    }
  }, []);

  // Run the connection check when the AI Assistant tab opens.
  useEffect(() => {
    if (tab === "AI Assistant") {
      checkAssistantConnection();
    }
  }, [tab, checkAssistantConnection]);

  const project = projects.find((item) => item.id === projectId);
  const tasks = project?.tasks || [];
  const completed = tasks.filter(
    (task) => task.status === "Done" || task.status === "Completed",
  ).length;
  const progress = getProjectProgress(tasks);
  const projectStatus = getProjectStatus(tasks);

  async function updateProject(changes) {
    const previous = projects.find((item) => item.id === projectId);
    if (!previous) return;

    const optimistic = {
      ...previous,
      ...changes,
      updatedAt: new Date().toISOString(),
    };

    setProjects((current) =>
      current.map((item) => (item.id === projectId ? optimistic : item)),
    );

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(changes),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save project.");
      }

      setProjects((current) =>
        current.map((item) => (item.id === projectId ? data.project : item)),
      );

      return true;
    } catch (error) {
      setProjects((current) =>
        current.map((item) => (item.id === projectId ? previous : item)),
      );

      window.alert(error.message || "Unable to save project.");
      return false;
    }
  }

  function addTask(event) {
    event.preventDefault();

    if (!taskTitle.trim()) return;

    const newTask = {
      id: `task-${Date.now()}`,
      title: taskTitle.trim(),
      status: "To Do",
      priority: "Medium",
      assignee: "Sayeed Ahmed",
      dueDate: taskDue,
    };

    setTaskSaving(true);

    setProjects((current) =>
      current.map((item) =>
        item.id === projectId
          ? { ...item, tasks: [...(item.tasks || []), newTask] }
          : item,
      ),
    );

    setTaskTitle("");
    setTaskDue("");
    setShowAddTask(false);

    updateProject({ tasks: [...tasks, newTask] }).finally(() =>
      setTaskSaving(false),
    );
  }

  function updateTask(taskId, changes) {
    updateProject({
      tasks: tasks.map((task) =>
        task.id === taskId ? { ...task, ...changes } : task,
      ),
    });

    setEditingTask(null);
    setMenuTask(null);
  }

  function toggleTask(taskId) {
    const task = tasks.find((item) => item.id === taskId);

    updateTask(taskId, {
      status:
        task.status === "Done" || task.status === "Completed"
          ? "To Do"
          : "Done",
    });
  }

  async function deleteTask() {
    if (!taskToDelete) return;

    setTaskDeleteBusy(true);

    const ok = await updateProject({
      tasks: tasks.filter((taskItem) => taskItem.id !== taskToDelete.id),
    });

    setTaskDeleteBusy(false);

    if (ok) setTaskToDelete(null);

    setMenuTask(null);
  }

  function saveProjectEdit(event) {
    event.preventDefault();

    updateProject({
      name: editName.trim(),
      description: editDescription,
      dueDate: editDueDate,
      icon: editIcon || DEFAULT_PROJECT_ICON,
      priority: editPriority,
    });

    setEditing(false);
  }

  function beginEditProject() {
    setEditName(project.name);
    setEditDescription(project.description || "");
    setEditDueDate(project.dueDate || "");
    setEditIcon(project.icon || DEFAULT_PROJECT_ICON);
    setEditPriority(project.priority || "Medium");
    setEditing(true);
    setTab("Overview");
  }

  async function deleteProject() {
    setDeleteBusy(true);

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete project.");
      }

      window.location.href = "/projects";
    } catch (error) {
      window.alert(error.message || "Unable to delete project.");
      setDeleteBusy(false);
      setDeleteOpen(false);
    }
  }

  async function sendAssistantMessage(event) {
    event.preventDefault();

    const prompt = assistantMessage.trim();

    if (
      !prompt ||
      assistantBusy ||
      assistantConnection.status !== "connected"
    ) {
      return;
    }

    setAssistantMessage("");
    setAssistantNotice("");

    setAssistantMessages((current) => [
      ...current,
      { role: "user", content: prompt },
    ]);

    setAssistantBusy(true);

    try {
      const response = await fetch("/api/ai/project-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          project: {
            name: project.name,
            description: project.description,
            priority: project.priority,
            dueDate: project.dueDate,
            tasks,
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "The assistant could not respond.");
      }

      setAssistantMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      setAssistantNotice(
        error.message || "Unable to contact the AI assistant.",
      );
    } finally {
      setAssistantBusy(false);
    }
  }

  if (loading) {
    return (
      <AppShell active="projects">
        <div className="not-found">
          <p className="muted">Loading project…</p>
        </div>
      </AppShell>
    );
  }

  if (!project) {
    return (
      <AppShell active="projects">
        <div className="not-found">
          <h1>Project not found</h1>
          <p className="muted">This project may have been removed.</p>
          <Link href="/projects" className="outline-button">
            Back to Projects
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell active="projects">
      <Link href="/projects" className="back-link">
        <ArrowLeft size={17} /> Back to Projects
      </Link>

      <header className="detail-header">
        <div className="detail-title-group">
          <p className="eyebrow accent">PROJECT DETAILS</p>

          <div className="detail-title-line">
            <h1>{project.name}</h1>

            <span
              className={`status project-status-large status-${projectStatus.toLowerCase().replaceAll(" ", "-")}`}
            >
              {projectStatus}
            </span>
          </div>
        </div>

        <div className="detail-header-actions">
          <button
            className="outline-button button-with-icon"
            onClick={beginEditProject}
          >
            <Pencil size={15} /> Edit Project
          </button>

          <button
            className="outline-button button-with-icon delete-project-button"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </header>

      <div className="detail-tabs" role="tablist" aria-label="Project sections">
        {["Overview", "Tasks", "AI Assistant"].map((item) => (
          <button
            key={item}
            role="tab"
            aria-selected={tab === item}
            className={tab === item ? "detail-tab active" : "detail-tab"}
            onClick={() => setTab(item)}
          >
            {item === "AI Assistant" && <Sparkles size={16} />} {item}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="detail-grid">
          <section className="content-panel detail-main">
            <div className="section-heading">
              <div>
                <h2>Project Information</h2>
                <p className="muted">Project details and timeline.</p>
              </div>
            </div>

            {editing ? (
              <form className="settings-form" onSubmit={saveProjectEdit}>
                <label>
                  Project name
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                  />
                </label>

                <label>
                  Due date
                  <input
                    type="date"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                  />
                </label>

                <fieldset className="priority-picker-field">
                  <legend>Priority</legend>

                  <div
                    className="priority-picker"
                    role="group"
                    aria-label="Choose project priority"
                  >
                    {["Low", "Medium", "High"].map((level) => (
                      <button
                        key={level}
                        type="button"
                        className={`priority-choice priority-${level.toLowerCase()} ${editPriority === level ? "selected" : ""}`}
                        onClick={() => setEditPriority(level)}
                        aria-pressed={editPriority === level}
                      >
                        <span className="priority-choice-dot" />
                        <strong>{level}</strong>
                        <small>
                          {level === "Low"
                            ? "Can wait"
                            : level === "Medium"
                              ? "Normal attention"
                              : "Needs attention"}
                        </small>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="project-icon-field">
                  <legend>Project icon</legend>

                  <div className="project-icon-picker">
                    {projectIconOptions.map(([value, Icon, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={`project-icon-option ${editIcon === value ? "selected" : ""}`}
                        onClick={() => setEditIcon(value)}
                        aria-label={label}
                        title={label}
                      >
                        <Icon size={21} />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label>
                  Description
                  <textarea
                    rows="4"
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                </label>

                <div className="form-actions">
                  <button className="primary-button button-with-icon">
                    <Save size={15} /> Save changes
                  </button>

                  <button
                    className="outline-button"
                    type="button"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="project-information-grid">
                  <div className="date-item created-date">
                    <small>
                      <CalendarDays size={14} /> Created Date
                    </small>
                    <strong>{prettyDate(project.createdAt)}</strong>
                  </div>

                  <div className="date-item due-date">
                    <small>
                      <CalendarDays size={14} /> Due Date
                    </small>
                    <strong>{prettyDate(project.dueDate)}</strong>
                  </div>

                  <div className="date-item updated-date">
                    <small>
                      <Clock3 size={14} /> Last Updated
                    </small>
                    <strong>
                      {prettyDate(project.updatedAt || project.createdAt)}
                    </strong>
                  </div>

                  <div
                    className={`date-item priority-item priority-${(project.priority || "Medium").toLowerCase()}`}
                  >
                    <small>
                      <Flag size={14} /> Priority
                    </small>
                    <strong>{project.priority || "Medium"}</strong>
                  </div>
                </div>

                <div className="project-description-block">
                  <h3>Description</h3>
                  <p className="detail-description">
                    {project.description || "No description added yet."}
                  </p>
                </div>
              </>
            )}
          </section>

          <section className="content-panel progress-panel">
            <h2>Project progress</h2>

            <div className="progress-number">
              {progress}
              <small>%</small>
            </div>

            <div className="progress-track large">
              <span style={{ width: `${progress}%` }} />
            </div>

            <p className="muted progress-count">
              {completed} of {tasks.length} tasks completed
            </p>
          </section>
        </div>
      )}

      {tab === "Tasks" && (
        <section className="content-panel tasks-reference-panel">
          <div className="tasks-title-row">
            <div>
              <h2>Tasks</h2>

              <div className="tasks-progress-line">
                <div className="progress-track large">
                  <span style={{ width: `${progress}%` }} />
                </div>

                <span>
                  {completed} / {tasks.length} completed
                </span>
              </div>
            </div>

            <button
              className="primary-button button-with-icon"
              onClick={() => {
                setShowAddTask(true);
                setEditingTask(null);
              }}
            >
              <Plus size={16} /> Add Task
            </button>
          </div>

          {showAddTask && (
            <form
              className="task-add-form task-add-reference task-add-panel"
              onSubmit={addTask}
            >
              <label>
                Task name
                <input
                  id="new-task-title"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Enter task name"
                  required
                  autoFocus
                />
              </label>

              <label>
                Due date
                <input
                  aria-label="Task due date"
                  type="date"
                  value={taskDue}
                  onChange={(e) => setTaskDue(e.target.value)}
                />
              </label>

              <div className="form-actions">
                <button
                  className="primary-button button-with-icon"
                  type="submit"
                >
                  <Plus size={16} /> Add Task
                </button>

                <button
                  className="outline-button"
                  type="button"
                  onClick={() => {
                    setShowAddTask(false);
                    setTaskTitle("");
                    setTaskDue("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {taskSaving && (
            <p className="muted save-status" role="status">
              Saving task…
            </p>
          )}

          <div className="task-list task-reference-list">
            {tasks.map((task) => (
              <div className="task-row task-reference-row" key={task.id}>
                <button
                  className="task-check"
                  aria-label={
                    task.status === "Done"
                      ? "Mark task to do"
                      : "Mark task done"
                  }
                  onClick={() => toggleTask(task.id)}
                >
                  {task.status === "Done" || task.status === "Completed" ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </button>

                {editingTask?.id === task.id ? (
                  <form
                    className="task-edit-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      updateTask(task.id, {
                        title: editingTask.title.trim(),
                        dueDate: editingTask.dueDate,
                      });
                    }}
                  >
                    <label>
                      Task name
                      <input
                        value={editingTask.title}
                        onChange={(e) =>
                          setEditingTask({
                            ...editingTask,
                            title: e.target.value,
                          })
                        }
                        required
                      />
                    </label>

                    <label>
                      Due date
                      <input
                        type="date"
                        value={editingTask.dueDate || ""}
                        onChange={(e) =>
                          setEditingTask({
                            ...editingTask,
                            dueDate: e.target.value,
                          })
                        }
                      />
                    </label>

                    <div className="form-actions">
                      <button className="primary-button" type="submit">
                        Save Changes
                      </button>

                      <button
                        className="outline-button"
                        type="button"
                        onClick={() => setEditingTask(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="task-copy">
                      <strong
                        className={
                          task.status === "Done" || task.status === "Completed"
                            ? "task-done"
                            : ""
                        }
                      >
                        {task.title}
                      </strong>
                    </div>

                    <select
                      aria-label={`Status for ${task.title}`}
                      className={`task-status-select task-status-${(task.status || "To Do").toLowerCase().replaceAll(" ", "-")}`}
                      value={task.status === "Completed" ? "Done" : task.status}
                      onChange={(e) =>
                        updateTask(task.id, { status: e.target.value })
                      }
                    >
                      <option>To Do</option>
                      <option>In Progress</option>
                      <option>Done</option>
                    </select>

                    <time className="task-due-date">
                      {prettyDate(task.dueDate)}
                    </time>
                  </>
                )}

                <div className="task-menu-wrap">
                  <button
                    className="icon-button task-menu-button"
                    aria-label="Task options"
                    onClick={() =>
                      setMenuTask(menuTask === task.id ? null : task.id)
                    }
                  >
                    <MoreVertical size={19} />
                  </button>

                  {menuTask === task.id && (
                    <div className="task-menu">
                      <button
                        onClick={() => {
                          setEditingTask({
                            id: task.id,
                            title: task.title,
                            dueDate: task.dueDate || "",
                          });
                          setMenuTask(null);
                        }}
                      >
                        <Pencil size={14} /> Edit Task
                      </button>

                      <button
                        className="danger"
                        onClick={() => {
                          setTaskToDelete(task);
                          setMenuTask(null);
                        }}
                      >
                        <Trash2 size={14} /> Delete Task
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {!tasks.length && (
            <p className="empty-state">
              No tasks yet. Click Add Task to create your first task.
            </p>
          )}
        </section>
      )}

      <ConfirmDialog
        open={Boolean(taskToDelete)}
        title="Delete this task?"
        description={
          taskToDelete
            ? `“${taskToDelete.title}” will be permanently deleted. This action cannot be undone.`
            : "This task will be permanently deleted."
        }
        confirmLabel="Delete task"
        destructive
        busy={taskDeleteBusy}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={deleteTask}
      />

      <ConfirmDialog
        open={deleteOpen}
        title="Delete this project?"
        description={`“${project.name}” and its tasks will be permanently deleted. This action cannot be undone.`}
        confirmLabel="Delete project"
        destructive
        busy={deleteBusy}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={deleteProject}
      />

      {tab === "AI Assistant" && (
        <section className="content-panel assistant-reference-panel assistant-simple">
          <div className="assistant-welcome">
            <span className="assistant-avatar">
              <Bot size={24} />
            </span>

            <div>
              <h2>Project AI Assistant</h2>
              <p className="muted">
                Ask questions about this project's tasks, progress and next
                steps.
              </p>
            </div>
          </div>

          <div className="assistant-connection-status">
            <span>
              {assistantConnection.status === "checking"
                ? "Checking connection..."
                : assistantConnection.status === "connected"
                  ? assistantConnection.message
                  : "OpenAI API disconnected"}
            </span>

            {assistantConnection.status === "disconnected" && (
              <button
                type="button"
                className="outline-button"
                onClick={checkAssistantConnection}
              >
                Retry
              </button>
            )}
          </div>

          {assistantConnection.status === "disconnected" && (
            <p className="assistant-future-note" role="status">
              {assistantConnection.message}
            </p>
          )}

          {!assistantMessages.length && (
            <div className="assistant-suggestions">
              {[
                "Summarize this project",
                "Analyze project progress",
                "Suggest my next tasks",
                "Identify possible delays",
              ].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={assistantConnection.status !== "connected"}
                  onClick={() => setAssistantMessage(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <div className="assistant-conversation" aria-live="polite">
            {assistantMessages.map((message, index) => (
              <div className={`assistant-message ${message.role}`} key={index}>
                <strong>{message.role === "user" ? "You" : "Assistant"}</strong>
                <p>{message.content}</p>
              </div>
            ))}

            {assistantBusy && <p className="muted">Thinking...</p>}
          </div>

          <form
            className="assistant-input-placeholder"
            onSubmit={sendAssistantMessage}
          >
            <input
              value={assistantMessage}
              onChange={(e) => {
                setAssistantMessage(e.target.value);
                setAssistantNotice("");
              }}
              placeholder={
                assistantConnection.status === "connected"
                  ? "Ask about this project..."
                  : "Connect OpenAI API to start chatting"
              }
              aria-label="Message to project assistant"
              disabled={
                assistantConnection.status !== "connected" || assistantBusy
              }
            />

            <button
              type="submit"
              aria-label="Send message"
              disabled={
                assistantConnection.status !== "connected" ||
                assistantBusy ||
                !assistantMessage.trim()
              }
            >
              <Send size={17} />
            </button>
          </form>

          {assistantNotice && (
            <p className="assistant-future-note" role="status">
              {assistantNotice}
            </p>
          )}
        </section>
      )}
    </AppShell>
  );
}