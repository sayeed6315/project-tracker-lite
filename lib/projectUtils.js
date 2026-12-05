export function getProjectStatus(tasks = []) {
  if (!tasks.length) return "To Do";
  if (
    tasks.every((task) => task.status === "Done" || task.status === "Completed")
  )
    return "Completed";
  if (tasks.some((task) => task.status !== "To Do")) return "In Progress";
  return "To Do";
}

export function serializeProject(project) {
  const tasks = project.tasks || [];
  const completedTasks = tasks.filter(
    (task) => task.status === "Done" || task.status === "Completed",
  ).length;

  return {
    id: project._id.toString(),
    name: project.name,
    description: project.description,
    priority: project.priority,
    dueDate: project.dueDate,
    icon: project.icon,
    createdAt: project.createdAt.toISOString().slice(0, 10),
    updatedAt: project.updatedAt.toISOString().slice(0, 10),
    tasks,
    status: getProjectStatus(tasks),
    progress: tasks.length
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0,
  };
}
