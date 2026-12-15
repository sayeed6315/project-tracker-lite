export function getProjectStatus(tasks = []) {
<<<<<<< HEAD
  if (!tasks.length) return "To Do";
  if (
    tasks.every((task) => task.status === "Done" || task.status === "Completed")
  )
    return "Completed";
  if (tasks.some((task) => task.status !== "To Do")) return "In Progress";
  return "To Do";
=======
  if (!tasks.length) return 'To Do';
  if (tasks.every((task) => task.status === 'Done' || task.status === 'Completed'))
    return 'Completed';
  if (tasks.some((task) => task.status !== 'To Do')) return 'In Progress';
  return 'To Do';
>>>>>>> 0dca377 (Changes done)
}

export function serializeProject(project) {
  const tasks = project.tasks || [];
  const completedTasks = tasks.filter(
<<<<<<< HEAD
    (task) => task.status === "Done" || task.status === "Completed",
=======
    (task) => task.status === 'Done' || task.status === 'Completed',
>>>>>>> 0dca377 (Changes done)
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
<<<<<<< HEAD
    progress: tasks.length
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0,
=======
    progress: tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0,
>>>>>>> 0dca377 (Changes done)
  };
}
