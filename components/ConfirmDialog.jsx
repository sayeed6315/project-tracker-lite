"use client";
import { LogOut, Trash2, X } from "lucide-react";
export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  destructive = false,
  busy = false,
  onCancel,
  onConfirm,
}) {
  if (!open) return null;
  const Icon = destructive ? Trash2 : LogOut;
  return (
    <div
      className="confirm-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !busy) onCancel();
      }}
    >
      <section
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
      >
        <button
          type="button"
          className="confirm-close"
          onClick={onCancel}
          disabled={busy}
          aria-label="Close"
        >
          <X size={18} />
        </button>
        <span
          className={`confirm-icon ${destructive ? "destructive" : "neutral"}`}
        >
          <Icon size={22} />
        </span>
        <h2 id="confirm-title">{title}</h2>
        <p id="confirm-description">{description}</p>
        <div className="confirm-actions">
          <button
            type="button"
            className="outline-button"
            onClick={onCancel}
            disabled={busy}
          >
            Cancel
          </button>
          <button
            type="button"
            className={
              destructive ? "confirm-danger-button" : "confirm-primary-button"
            }
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? "Please wait…" : confirmLabel}
          </button>
        </div>
      </section>
    </div>
  );
}
