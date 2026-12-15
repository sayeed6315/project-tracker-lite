function StatusBadge({ status = 'To Do', className = 'status' }) {
  const normalized =
    String(status).toLowerCase() === 'completed'
      ? 'completed'
      : String(status).toLowerCase().replaceAll(' ', '-');
  const tone = normalized === 'completed' || normalized === 'done' ? 'done' : normalized;
  return <span className={`${className} status-${tone}`}>{status}</span>;
}

export default StatusBadge;
