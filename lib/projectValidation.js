<<<<<<< HEAD
const priorities = new Set(["Low", "Medium", "High"]);
const taskStatuses = new Set(["To Do", "In Progress", "Done"]);
const allowedProjectFields = new Set([
  "name",
  "description",
  "priority",
  "dueDate",
  "icon",
  "tasks",
]);
const allowedTaskFields = new Set([
  "id",
  "title",
  "status",
  "priority",
  "assignee",
  "dueDate",
]);
const validDate = (value) => {
  if (value === "") return true;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
=======
const priorities = new Set(['Low', 'Medium', 'High']);
const taskStatuses = new Set(['To Do', 'In Progress', 'Done']);
const allowedProjectFields = new Set([
  'name',
  'description',
  'priority',
  'dueDate',
  'icon',
  'tasks',
]);
const allowedTaskFields = new Set(['id', 'title', 'status', 'priority', 'assignee', 'dueDate']);
const validDate = (value) => {
  if (value === '') return true;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
>>>>>>> 0dca377 (Changes done)
  );
};

export function validateProjectInput(data, { partial = false } = {}) {
<<<<<<< HEAD
  if (!data || typeof data !== "object" || Array.isArray(data))
    return "A valid project object is required.";
  if (Object.keys(data).some((key) => !allowedProjectFields.has(key)))
    return "The request contains unsupported project fields.";

  if (!partial || data.name !== undefined) {
    if (typeof data.name !== "string" || !data.name.trim())
      return "Project name is required.";
    if (data.name.trim().length > 120)
      return "Project name must be 120 characters or fewer.";
  }
  if (
    data.description !== undefined &&
    (typeof data.description !== "string" || data.description.length > 5000)
  )
    return "Project description must be text with at most 5,000 characters.";
  if (data.priority !== undefined && !priorities.has(data.priority))
    return "Choose a valid project priority.";
  if (data.dueDate !== undefined && !validDate(data.dueDate))
    return "Enter a valid project due date.";
  if (
    data.icon !== undefined &&
    (typeof data.icon !== "string" || data.icon.length > 40)
  )
    return "Choose a valid project icon.";

  if (data.tasks !== undefined) {
    if (!Array.isArray(data.tasks) || data.tasks.length > 500)
      return "Project tasks must be a list of no more than 500 tasks.";
    const taskIds = new Set();
    for (const task of data.tasks) {
      if (!task || typeof task !== "object" || Array.isArray(task))
        return "Each task must be a valid object.";
      if (Object.keys(task).some((key) => !allowedTaskFields.has(key)))
        return "A task contains unsupported fields.";
      if (
        typeof task.id !== "string" ||
        !task.id.trim() ||
        task.id.length > 100
      )
        return "Each task needs a valid ID.";
      if (taskIds.has(task.id))
        return "Task IDs must be unique within a project.";
      taskIds.add(task.id);
      if (
        typeof task.title !== "string" ||
        !task.title.trim() ||
        task.title.trim().length > 200
      )
        return "Each task needs a title of 1–200 characters.";
      if (task.status !== undefined && !taskStatuses.has(task.status))
        return "Choose a valid task status.";
      if (task.priority !== undefined && !priorities.has(task.priority))
        return "Choose a valid task priority.";
      if (
        task.assignee !== undefined &&
        (typeof task.assignee !== "string" || task.assignee.length > 120)
      )
        return "Task assignee must be text with at most 120 characters.";
      if (task.dueDate !== undefined && !validDate(task.dueDate))
        return "Enter a valid task due date.";
=======
  if (!data || typeof data !== 'object' || Array.isArray(data))
    return 'A valid project object is required.';
  if (Object.keys(data).some((key) => !allowedProjectFields.has(key)))
    return 'The request contains unsupported project fields.';

  if (!partial || data.name !== undefined) {
    if (typeof data.name !== 'string' || !data.name.trim()) return 'Project name is required.';
    if (data.name.trim().length > 120) return 'Project name must be 120 characters or fewer.';
  }
  if (
    data.description !== undefined &&
    (typeof data.description !== 'string' || data.description.length > 5000)
  )
    return 'Project description must be text with at most 5,000 characters.';
  if (data.priority !== undefined && !priorities.has(data.priority))
    return 'Choose a valid project priority.';
  if (data.dueDate !== undefined && !validDate(data.dueDate))
    return 'Enter a valid project due date.';
  if (data.icon !== undefined && (typeof data.icon !== 'string' || data.icon.length > 40))
    return 'Choose a valid project icon.';

  if (data.tasks !== undefined) {
    if (!Array.isArray(data.tasks) || data.tasks.length > 500)
      return 'Project tasks must be a list of no more than 500 tasks.';
    const taskIds = new Set();
    for (const task of data.tasks) {
      if (!task || typeof task !== 'object' || Array.isArray(task))
        return 'Each task must be a valid object.';
      if (Object.keys(task).some((key) => !allowedTaskFields.has(key)))
        return 'A task contains unsupported fields.';
      if (typeof task.id !== 'string' || !task.id.trim() || task.id.length > 100)
        return 'Each task needs a valid ID.';
      if (taskIds.has(task.id)) return 'Task IDs must be unique within a project.';
      taskIds.add(task.id);
      if (typeof task.title !== 'string' || !task.title.trim() || task.title.trim().length > 200)
        return 'Each task needs a title of 1–200 characters.';
      if (task.status !== undefined && !taskStatuses.has(task.status))
        return 'Choose a valid task status.';
      if (task.priority !== undefined && !priorities.has(task.priority))
        return 'Choose a valid task priority.';
      if (
        task.assignee !== undefined &&
        (typeof task.assignee !== 'string' || task.assignee.length > 120)
      )
        return 'Task assignee must be text with at most 120 characters.';
      if (task.dueDate !== undefined && !validDate(task.dueDate))
        return 'Enter a valid task due date.';
>>>>>>> 0dca377 (Changes done)
    }
  }
  return null;
}
