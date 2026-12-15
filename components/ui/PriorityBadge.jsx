function PriorityBadge({ priority = 'Medium' }) {
  const normalizedPriority = priority.trim().toLowerCase();

  return <span className={`priority-badge priority-${normalizedPriority}`}>{priority}</span>;
}

export default PriorityBadge;
