export const DEFAULT_PROJECT_ICON = "briefcase";

export function getProjectStatus(tasks = []) {
  if (!tasks.length) return "To Do";
  if (
    tasks.every((task) => task.status === "Done" || task.status === "Completed")
  )
    return "Completed";
  if (
    tasks.some(
      (task) =>
        task.status === "In Progress" ||
        task.status === "Done" ||
        task.status === "Completed",
    )
  )
    return "In Progress";
  return "To Do";
}

export function getProjectProgress(tasks = []) {
  return tasks.length
    ? Math.round(
        (tasks.filter(
          (task) => task.status === "Done" || task.status === "Completed",
        ).length /
          tasks.length) *
          100,
      )
    : 0;
}
