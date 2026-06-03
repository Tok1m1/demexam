import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    if (!message) return undefined;
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      className={`toast-fixed alert alert-${type} alert-dismissible shadow`}
      role="alert"
    >
      {message}
      <button type="button" className="btn-close" onClick={onClose} aria-label="Закрыть" />
    </div>
  );
}
