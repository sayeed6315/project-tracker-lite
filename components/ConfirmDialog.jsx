<<<<<<< HEAD
"use client";
import { LogOut, Trash2, X } from "lucide-react";
=======
'use client';
import { LogOut, Trash2, X } from 'lucide-react';
>>>>>>> 0dca377 (Changes done)
export default function ConfirmDialog({
  open,
  title,
  description,
<<<<<<< HEAD
  confirmLabel = "Confirm",
=======
  confirmLabel = 'Confirm',
>>>>>>> 0dca377 (Changes done)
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
<<<<<<< HEAD
        <span
          className={`confirm-icon ${destructive ? "destructive" : "neutral"}`}
        >
=======
        <span className={`confirm-icon ${destructive ? 'destructive' : 'neutral'}`}>
>>>>>>> 0dca377 (Changes done)
          <Icon size={22} />
        </span>
        <h2 id="confirm-title">{title}</h2>
        <p id="confirm-description">{description}</p>
        <div className="confirm-actions">
<<<<<<< HEAD
          <button
            type="button"
            className="outline-button"
            onClick={onCancel}
            disabled={busy}
          >
=======
          <button type="button" className="outline-button" onClick={onCancel} disabled={busy}>
>>>>>>> 0dca377 (Changes done)
            Cancel
          </button>
          <button
            type="button"
<<<<<<< HEAD
            className={
              destructive ? "confirm-danger-button" : "confirm-primary-button"
            }
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? "Please wait…" : confirmLabel}
=======
            className={destructive ? 'confirm-danger-button' : 'confirm-primary-button'}
            onClick={onConfirm}
            disabled={busy}
          >
            {busy ? 'Please wait…' : confirmLabel}
>>>>>>> 0dca377 (Changes done)
          </button>
        </div>
      </section>
    </div>
  );
}
