'use client';

import { useState } from 'react';
import Link from 'next/link';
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
} from 'lucide-react';
import AppShell from './AppShell';
import { getProjectStatus, getProjectProgress, DEFAULT_PROJECT_ICON } from './projectData';
import { useWorkspace } from '@/context/WorkspaceContext';
import ConfirmDialog from './ConfirmDialog';
import PriorityBadge from './ui/PriorityBadge';
import StatusBadge from './ui/StatusBadge';

const projectIconOptions = [
  ['briefcase', Briefcase, 'Business'],
  ['smartphone', Smartphone, 'Mobile'],
  ['graduation', GraduationCap, 'Education'],
  ['wallet', Wallet, 'Finance'],
  ['code', Code2, 'Code'],
  ['rocket', Rocket, 'Launch'],
  ['chart', BarChart3, 'Analytics'],
  ['palette', Palette, 'Design'],
];

const prettyDate = (value) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Not set';

export default function ProjectDetail({ projectId }) {
  const { projects, setProjects, loading } = useWorkspace();
  const [tab, setTab] = useState('Overview');
  const [showAddTask, setShowAddTask] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDue, setTaskDue] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [taskAssignee, setTaskAssignee] = useState('');
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editDueDate, setEditDueDate] = useState('');
  const [editIcon, setEditIcon] = useState(DEFAULT_PROJECT_ICON);
  const [editPriority, setEditPriority] = useState('Medium');
  const [generatorDescription, setGeneratorDescription] = useState('');
  const [generatedTasks, setGeneratedTasks] = useState([]);
  const [generatorBusy, setGeneratorBusy] = useState(false);
  const [generatorSaving, setGeneratorSaving] = useState(false);
  const [generatorNotice, setGeneratorNotice] = useState('');
  const [generatorSource, setGeneratorSource] = useState('');
  const [taskSaving, setTaskSaving] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [taskDeleteBusy, setTaskDeleteBusy] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [menuTask, setMenuTask] = useState(null);
  const project = projects.find((item) => item.id === projectId);
  const tasks = project?.tasks || [];
  const completed = tasks.filter(
    (task) => task.status === 'Done' || task.status === 'Completed',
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

    setProjects((current) => current.map((item) => (item.id === projectId ? optimistic : item)));

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save project.');
      }

      setProjects((current) =>
        current.map((item) => (item.id === projectId ? data.project : item)),
      );

      return true;
    } catch (error) {
      setProjects((current) => current.map((item) => (item.id === projectId ? previous : item)));

      window.alert(error.message || 'Unable to save project.');
      return false;
    }
  }

  function addTask(event) {
    event.preventDefault();

    if (!taskTitle.trim()) return;

    const newTask = {
      id: `task-${Date.now()}`,
      title: taskTitle.trim(),
      status: 'To Do',
      priority: taskPriority,
      assignee: taskAssignee.trim(),
      dueDate: taskDue,
    };

    setTaskSaving(true);

    setProjects((current) =>
      current.map((item) =>
        item.id === projectId ? { ...item, tasks: [...(item.tasks || []), newTask] } : item,
      ),
    );

    setTaskTitle('');
    setTaskDue('');
    setTaskPriority('Medium');
    setTaskAssignee('');
    setShowAddTask(false);

    updateProject({ tasks: [...tasks, newTask] }).finally(() => setTaskSaving(false));
  }

  async function updateTask(taskId, changes) {
    const currentProject = projects.find((item) => item.id === projectId);
    if (!currentProject) return;

    const previousTasks = currentProject.tasks || [];
    const nextTasks = previousTasks.map((task) =>
      task.id === taskId ? { ...task, ...changes } : task,
    );
    const optimisticProject = { ...currentProject, tasks: nextTasks };

    setProjects((current) =>
      current.map((item) => (item.id === projectId ? optimisticProject : item)),
    );

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ tasks: nextTasks }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Unable to save task.');
      setProjects((current) =>
        current.map((item) => (item.id === projectId ? data.project : item)),
      );
      setEditingTask(null);
      setMenuTask(null);
    } catch (error) {
      setProjects((current) =>
        current.map((item) => (item.id === projectId ? currentProject : item)),
      );
      
      console.error('Failed to update task:', error);
      window.alert(error.message || 'Unable to save task. Please try again.');
    }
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
    setEditDescription(project.description || '');
    setEditDueDate(project.dueDate || '');
    setEditIcon(project.icon || DEFAULT_PROJECT_ICON);
    setEditPriority(project.priority || 'Medium');
    setEditing(true);
    setTab('Overview');
  }

  async function deleteProject() {
    setDeleteBusy(true);

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete project.');
      }

      window.location.href = '/projects';
    } catch (error) {
      window.alert(error.message || 'Unable to delete project.');
      setDeleteBusy(false);
      setDeleteOpen(false);
    }
  }

  async function generateProjectTasks(event) {
    event.preventDefault();
    if (generatorBusy) return;

    setGeneratorBusy(true);
    setGeneratorNotice('');
    setGeneratedTasks([]);

    try {
      const response = await fetch('/api/ai/generate-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: generatorDescription.trim() || project.description || project.name,
          project: {
            name: project.name,
            description: project.description,
            priority: project.priority,
            dueDate: project.dueDate,
            tasks: tasks.map((task) => ({
              title: task.title,
              status: task.status,
            })),
          },
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(data.message || 'Unable to generate tasks. Please try again.');
      setGeneratedTasks(Array.isArray(data.tasks) ? data.tasks : []);
      setGeneratorSource(data.source || 'ai');
      if (!data.tasks?.length)
        setGeneratorNotice('No tasks were suggested. Try adding more project details.');
    } catch (error) {
      setGeneratorNotice(error.message || 'Unable to generate tasks. Please try again.');
    } finally {
      setGeneratorBusy(false);
    }
  }

  async function addGeneratedTasks() {
    if (!generatedTasks.length || generatorSaving) return;
    setGeneratorSaving(true);
    setGeneratorNotice('');

    const existingTasks = project.tasks || [];
    const newTasks = generatedTasks.map((task, index) => ({
      id: `task-${Date.now()}-${index}`,
      title: task.title,
      status: 'To Do',
      priority: ['Low', 'Medium', 'High'].includes(task.priority) ? task.priority : 'Medium',
      assignee: '',
      dueDate: '',
    }));
    const nextTasks = [...existingTasks, ...newTasks];

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ tasks: nextTasks }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || 'Unable to add generated tasks.');
      setProjects((current) =>
        current.map((item) => (item.id === projectId ? data.project : item)),
      );
      setGeneratedTasks([]);
      setGeneratorNotice(
        `${newTasks.length} ${newTasks.length === 1 ? 'task' : 'tasks'} added to this project.`,
      );
    } catch (error) {
      setGeneratorNotice(error.message || 'Unable to add generated tasks. Please try again.');
    } finally {
      setGeneratorSaving(false);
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

            <StatusBadge status={projectStatus} className="status project-status-large" />
          </div>
        </div>

        <div className="detail-header-actions">
          <button className="outline-button button-with-icon" onClick={beginEditProject}>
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
        {['Overview', 'Tasks', 'AI Assistant'].map((item) => (
          <button
            key={item}
            role="tab"
            aria-selected={tab === item}
            className={tab === item ? 'detail-tab active' : 'detail-tab'}
            onClick={() => setTab(item)}
          >
            {item === 'AI Assistant' && <Sparkles size={16} />} {item}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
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
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} required />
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
                    {['Low', 'Medium', 'High'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        className={`priority-choice priority-${level.toLowerCase()} ${editPriority === level ? 'selected' : ''}`}
                        onClick={() => setEditPriority(level)}
                        aria-pressed={editPriority === level}
                      >
                        <span className="priority-choice-dot" />
                        <strong>{level}</strong>
                        <small>
                          {level === 'Low'
                            ? 'Can wait'
                            : level === 'Medium'
                              ? 'Normal attention'
                              : 'Needs attention'}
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
                        className={`project-icon-option ${editIcon === value ? 'selected' : ''}`}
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
                    <strong>{prettyDate(project.updatedAt || project.createdAt)}</strong>
                  </div>

                  <div
                    className={`date-item priority-item priority-${(project.priority || 'Medium').toLowerCase()}`}
                  >
                    <small>
                      <Flag size={14} /> Priority
                    </small>
                    <strong>{project.priority || 'Medium'}</strong>
                  </div>
                </div>

                <div className="project-description-block">
                  <h3>Description</h3>
                  <p className="detail-description">
                    {project.description || 'No description added yet.'}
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

      {tab === 'Tasks' && (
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

          {tasks.length > 0 && !showAddTask && (
            <div className="task-table-head" aria-hidden="true">
              <span />
              <span>Task name</span>
              <span>Priority</span>
              <span>Status</span>
              <span>Assignee</span>
              <span>Due date</span>
              <span>Actions</span>
            </div>
          )}

          {showAddTask && (
            <form className="task-add-form task-add-reference task-add-panel" onSubmit={addTask}>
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

              <label>
                Priority
                <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </label>

              <label>
                Assignee
                <input
                  type="text"
                  value={taskAssignee}
                  onChange={(e) => setTaskAssignee(e.target.value)}
                  placeholder="Enter assignee name"
                />
              </label>

              <div className="form-actions">
                <button className="primary-button button-with-icon" type="submit">
                  <Plus size={16} /> Add Task
                </button>

                <button
                  className="outline-button"
                  type="button"
                  onClick={() => {
                    setShowAddTask(false);
                    setTaskTitle('');
                    setTaskDue('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <div className="task-list task-reference-list">
            {tasks.map((task) => (
              <div className="task-row task-reference-row" key={task.id}>
                <button
                  type="button"
                  className={`task-check ${task.status === 'Done' || task.status === 'Completed' ? 'is-complete' : ''}`}
                  aria-pressed={task.status === 'Done' || task.status === 'Completed'}
                  aria-label={
                    task.status === 'Done' || task.status === 'Completed'
                      ? `Mark ${task.title} as To Do`
                      : `Mark ${task.title} as Done`
                  }
                  onClick={() =>
                    updateTask(task.id, {
                      status:
                        task.status === 'Done' || task.status === 'Completed' ? 'To Do' : 'Done',
                    })
                  }
                >
                  {task.status === 'Done' || task.status === 'Completed' ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </button>

                {editingTask?.id === task.id ? (
                  <form
                    className="task-edit-form task-edit-compact"
                    onSubmit={(event) => {
                      event.preventDefault();
                      updateTask(task.id, {
                        title: editingTask.title.trim(),
                        dueDate: editingTask.dueDate,
                        priority: editingTask.priority,
                        assignee: editingTask.assignee,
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
                        value={editingTask.dueDate || ''}
                        onChange={(e) =>
                          setEditingTask({
                            ...editingTask,
                            dueDate: e.target.value,
                          })
                        }
                      />
                    </label>

                    <label>
                      Priority
                      <select
                        value={editingTask.priority}
                        onChange={(e) =>
                          setEditingTask({
                            ...editingTask,
                            priority: e.target.value,
                          })
                        }
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                      </select>
                    </label>

                    <label>
                      Assignee
                      <input
                        type="text"
                        value={editingTask.assignee}
                        onChange={(e) =>
                          setEditingTask({
                            ...editingTask,
                            assignee: e.target.value,
                          })
                        }
                        placeholder="Enter assignee name"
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
                          task.status === 'Done' || task.status === 'Completed' ? 'task-done' : ''
                        }
                      >
                        {task.title}
                      </strong>
                    </div>

                    <PriorityBadge priority={task.priority || 'Medium'} />

                    <select
                      className={`task-status-control task-status-${(task.status === 'Completed' ? 'Done' : task.status || 'To Do').toLowerCase().replaceAll(' ', '-')}`}
                      aria-label={`Change status for ${task.title}`}
                      value={task.status === 'Completed' ? 'Done' : task.status || 'To Do'}
                      onChange={(event) => updateTask(task.id, { status: event.target.value })}
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Done">Done</option>
                    </select>
                    <span
                      className={`task-assignee ${task.assignee?.trim() ? 'assigned' : 'unassigned'}`}
                    >
                      {task.assignee?.trim() || 'Unassigned'}
                    </span>
                    <time className="task-due-date">{prettyDate(task.dueDate)}</time>
                  </>
                )}

                {editingTask?.id !== task.id && (
                  <div className="task-menu-wrap">
                    <button
                      className="icon-button task-menu-button"
                      aria-label="Task options"
                      onClick={() => setMenuTask(menuTask === task.id ? null : task.id)}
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
                              dueDate: task.dueDate || '',
                              priority: task.priority || 'Medium',
                              status: task.status === 'Completed' ? 'Done' : task.status || 'To Do',
                              assignee: task.assignee || '',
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
                )}
              </div>
            ))}
          </div>

          {!tasks.length && (
            <p className="empty-state">No tasks yet. Click Add Task to create your first task.</p>
          )}
        </section>
      )}

      <ConfirmDialog
        open={Boolean(taskToDelete)}
        title="Delete this task?"
        description={
          taskToDelete
            ? `“${taskToDelete.title}” will be permanently deleted. This action cannot be undone.`
            : 'This task will be permanently deleted.'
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

      {tab === 'AI Assistant' && (
        <section className="content-panel task-generator">
          <div className="task-generator-heading">
            <div>
              <p className="eyebrow accent">PROJECT WORKSPACE</p>
              <h2>AI Task Generator</h2>
              <p className="muted">Create a practical task list from your project details.</p>
            </div>
            <span className="task-generator-icon">
              <Sparkles size={21} />
            </span>
          </div>

          <form className="task-generator-form" onSubmit={generateProjectTasks}>
            <label htmlFor="task-generator-description">What should this project include?</label>
            <textarea
              id="task-generator-description"
              value={generatorDescription}
              onChange={(event) => setGeneratorDescription(event.target.value)}
              placeholder={project.description || `Describe the work needed for ${project.name}…`}
              rows={3}
              maxLength={3000}
            />
            <div className="task-generator-form-footer">
              <small>Project: {project.name}</small>
              <button
                className="primary-button button-with-icon"
                type="submit"
                disabled={generatorBusy}
              >
                <Sparkles size={16} /> {generatorBusy ? 'Generating…' : 'Generate Tasks'}
              </button>
            </div>
          </form>

          {generatorBusy && (
            <div className="task-generator-loading" role="status">
              <span className="task-generator-spinner" /> Creating task suggestions…
            </div>
          )}

          {generatorNotice && (
            <p className="task-generator-notice" role="status">
              {generatorNotice}
            </p>
          )}

          {!!generatedTasks.length && (
            <div className="generated-task-results">
              <div className="generated-task-heading">
                <div>
                  <h3>Suggested tasks</h3>
                  <p className="muted">Review the list before adding it to your project.</p>
                </div>
                <span className="generated-task-count">{generatedTasks.length}</span>
              </div>
              {generatorSource === 'sample' && (
                <p className="generated-task-source">
                  Sample suggestions — connect an AI provider on the server for AI-generated
                  results.
                </p>
              )}
              <ul className="generated-task-list">
                {generatedTasks.map((task, index) => (
                  <li key={`${index}-${task.title}`}>
                    <span className="generated-task-number">{index + 1}</span>
                    <span className="generated-task-title">{task.title}</span>
                    <span
                      className={`generated-task-priority ${String(task.priority || 'Medium').toLowerCase()}`}
                    >
                      {task.priority || 'Medium'}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="generated-task-actions">
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setGeneratedTasks([])}
                  disabled={generatorSaving}
                >
                  Discard
                </button>
                <button
                  type="button"
                  className="primary-button"
                  onClick={addGeneratedTasks}
                  disabled={generatorSaving}
                >
                  {generatorSaving ? 'Adding…' : 'Add tasks to project'}
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </AppShell>
  );
}
