import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../state/AppContext';

export const ToastShelf: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 20,
        right: 20,
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        maxWidth: 'min(92vw, 390px)',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'success' ? (
            <CheckCircle2 size={18} color="#3D6346" />
          ) : toast.tone === 'warning' ? (
            <AlertCircle size={18} color="#7D5B27" />
          ) : (
            <Info size={18} color="#5A3D4D" />
          );

        return (
          <div
            key={toast.id}
            className="animate-enter"
            style={{
              pointerEvents: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: '#FCFAF8',
              color: '#5A3D4D',
              padding: '12px 14px',
              borderRadius: 16,
              border: '1px solid rgba(216, 188, 138, 0.55)',
              boxShadow:
                '0 14px 32px -8px rgba(15, 15, 16, 0.22), 0 4px 10px rgba(90, 61, 77, 0.08)',
            }}
          >
            <span style={{ flexShrink: 0, display: 'flex' }}>{icon}</span>
            <span style={{ fontSize: '0.88rem', fontWeight: 500, flex: 1 }}>
              {toast.text}
            </span>
            {toast.undoAction && (
              <button
                type="button"
                onClick={() => {
                  toast.undoAction?.();
                  dismissToast(toast.id);
                }}
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#B887A5',
                  padding: '4px 9px',
                  borderRadius: 999,
                  background: '#EEE2D4',
                  flexShrink: 0,
                }}
              >
                {toast.undoLabel ?? 'Deshacer'}
              </button>
            )}
            <button
              type="button"
              aria-label="Cerrar notificación"
              onClick={() => dismissToast(toast.id)}
              style={{
                padding: 4,
                color: '#8A7380',
                display: 'flex',
                flexShrink: 0,
              }}
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
