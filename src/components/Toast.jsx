import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/Store.js';

const VISIBLE_MS = 8000;

export default function Toast() {
  const { toast, dismissToast } = useStore();

  // Hide the message after a few seconds; the cleanup cancels the timer if a new toast appears.
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(dismissToast, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast, dismissToast]);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.id}>
          <p>{toast.message}</p>
          {toast.action && (
            <Link to={toast.action.to} onClick={dismissToast}>
              {toast.action.label}
            </Link>
          )}
          <button type="button" aria-label="Dismiss notification" onClick={dismissToast}>
            ×
          </button>
        </div>
      )}
    </div>
  );
}
