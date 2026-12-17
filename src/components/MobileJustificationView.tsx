import React from 'react';
import {
  ArrowLeft,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  HeartPulse,
  HelpCircle,
  Home,
  Paperclip,
  Send,
  Trash2,
} from 'lucide-react';
import { useApp } from '../state/AppContext';
import { JustificationReason, StudentRecord } from '../types';

interface Props {
  student: StudentRecord;
  submittedBy: string;
  onClose: () => void;
}

const REASONS: {
  id: JustificationReason;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'Enfermedad', label: 'Enfermedad', icon: <HeartPulse size={20} /> },
  { id: 'Calamidad', label: 'Calamidad', icon: <Home size={20} /> },
  { id: 'Otro', label: 'Otro', icon: <HelpCircle size={20} /> },
];

const QUICK_DATES = [
  { value: '2026-12-09', label: 'Mié 9 dic' },
  { value: '2026-12-10', label: 'Jue 10 dic' },
  { value: '2026-12-11', label: 'Vie 11 dic' },
  { value: '2026-12-12', label: 'Sáb 12 dic' },
];

export const MobileJustificationView: React.FC<Props> = ({
  student,
  submittedBy,
  onClose,
}) => {
  const {
    drafts,
    updateDraft,
    resetDraft,
    submitJustification,
    justifications,
    pushToast,
  } = useApp();

  const draft = drafts.justification;
  const studentHistory = justifications.filter((j) => j.studentId === student.id);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateDraft('justification', { attachmentName: file.name });
      pushToast(`Foto "${file.name}" adjuntada al borrador.`, 'info');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.date) {
      pushToast('Elige la fecha de la inasistencia antes de enviar.', 'warning');
      return;
    }
    submitJustification({
      studentId: student.id,
      studentName: student.name,
      group: student.group,
      submittedBy,
      date: draft.date,
      reason: draft.reason,
      detail: draft.detail,
      attachmentName: draft.attachmentName,
    });
  };

  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          type="button"
          onClick={onClose}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 12px',
            minHeight: 42,
            borderRadius: 999,
            background: '#EEE2D4',
            color: '#5A3D4D',
            fontWeight: 600,
            fontSize: '0.86rem',
          }}
        >
          <ArrowLeft size={16} />
          Volver
        </button>

        <span
          style={{
            fontSize: '0.74rem',
            color: '#8A7380',
            background: '#FCFAF8',
            padding: '4px 10px',
            borderRadius: 999,
            border: '1px solid rgba(90,61,77,0.1)',
          }}
        >
          Borrador guardado automáticamente
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          background: '#FCFAF8',
          borderRadius: 22,
          padding: 18,
          border: '1px solid rgba(90,61,77,0.1)',
          boxShadow: 'var(--shadow-card)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.35rem' }}>Justificar inasistencia</h2>
          <p style={{ fontSize: '0.84rem', color: '#8A7380', marginTop: 3 }}>
            Para: <strong>{student.name}</strong> · Grupo {student.group}
          </p>
        </div>

        {/* Selector de fecha por reconocimiento + fecha libre */}
        <div>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.84rem',
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            <Calendar size={15} color="#B887A5" />
            ¿Qué día no podrá asistir?
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
            {QUICK_DATES.map((d) => {
              const active = draft.date === d.value;
              return (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => updateDraft('justification', { date: d.value })}
                  style={{
                    minHeight: 42,
                    borderRadius: 14,
                    padding: '8px 10px',
                    fontSize: '0.84rem',
                    fontWeight: active ? 700 : 500,
                    background: active ? '#C99AA9' : '#F6F1EB',
                    color: active ? '#FCFAF8' : '#5A3D4D',
                    border: active ? '1px solid #B887A5' : '1px solid rgba(90,61,77,0.1)',
                  }}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
          <input
            type="date"
            aria-label="Otra fecha de inasistencia"
            value={draft.date}
            onChange={(e) => updateDraft('justification', { date: e.target.value })}
            style={{
              width: '100%',
              minHeight: 44,
              borderRadius: 14,
              border: '1px solid rgba(90,61,77,0.16)',
              padding: '8px 12px',
              background: '#FCFAF8',
              color: '#5A3D4D',
            }}
          />
        </div>

        {/* Motivo en botones grandes táctiles */}
        <div>
          <span style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: 8 }}>
            Motivo principal
          </span>
          <div
            role="radiogroup"
            aria-label="Motivo de inasistencia"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}
          >
            {REASONS.map((r) => {
              const selected = draft.reason === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateDraft('justification', { reason: r.id })}
                  style={{
                    minHeight: 74,
                    borderRadius: 18,
                    padding: '10px 6px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    background: selected
                      ? 'linear-gradient(135deg, #C99AA9 0%, #B887A5 100%)'
                      : '#EEE2D4',
                    color: selected ? '#FCFAF8' : '#5A3D4D',
                    fontWeight: selected ? 700 : 600,
                    fontSize: '0.83rem',
                    boxShadow: selected ? 'var(--shadow-button)' : 'none',
                  }}
                >
                  {r.icon}
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detalle con auto-borrador */}
        <div>
          <label
            htmlFor="just-detail"
            style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}
          >
            Detalle para la maestra Mercedes
          </label>
          <textarea
            id="just-detail"
            rows={3}
            value={draft.detail}
            onChange={(e) => updateDraft('justification', { detail: e.target.value })}
            placeholder="Ej. Tiene reposo médico hoy, pero practicará los pasos suaves desde casa..."
            style={{
              width: '100%',
              borderRadius: 16,
              border: '1px solid rgba(90,61,77,0.16)',
              padding: '11px 13px',
              background: '#F6F1EB',
              color: '#5A3D4D',
              resize: 'vertical',
            }}
          />
        </div>

        {/* Adjuntar foto / constancia */}
        <div>
          <span style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, marginBottom: 8 }}>
            Adjuntar foto o respaldo (opcional)
          </span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <label
              style={{
                flex: 1,
                minWidth: 160,
                minHeight: 44,
                borderRadius: 14,
                background: '#EEE2D4',
                color: '#5A3D4D',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 7,
                padding: '8px 12px',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Camera size={17} />
              <span>Elegir foto</span>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
            </label>

            <button
              type="button"
              onClick={() => {
                updateDraft('justification', { attachmentName: 'constancia_medica.jpg' });
                pushToast('Imagen de ejemplo adjuntada.', 'info');
              }}
              style={{
                minHeight: 44,
                borderRadius: 14,
                padding: '8px 12px',
                background: '#F6F1EB',
                border: '1px dashed rgba(90,61,77,0.28)',
                color: '#5A3D4D',
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              + Foto ejemplo
            </button>
          </div>

          {draft.attachmentName && (
            <div
              style={{
                marginTop: 8,
                padding: '8px 12px',
                borderRadius: 12,
                background: '#EEF4EC',
                color: '#3D6346',
                fontSize: '0.82rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Paperclip size={14} />
                {draft.attachmentName}
              </span>
              <button
                type="button"
                aria-label="Quitar archivo adjunto"
                onClick={() => updateDraft('justification', { attachmentName: '' })}
                style={{ color: '#8C3F52', padding: 4 }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Botones de acción */}
        <div style={{ display: 'flex', gap: 8 }}>
          {(draft.detail || draft.attachmentName) && (
            <button
              type="button"
              onClick={() => {
                resetDraft('justification');
                pushToast('Borrador limpiado.', 'info');
              }}
              style={{
                minHeight: 48,
                padding: '0 14px',
                borderRadius: 999,
                background: '#EEE2D4',
                color: '#5A3D4D',
                fontWeight: 600,
                fontSize: '0.86rem',
              }}
            >
              Limpiar
            </button>
          )}
          <button
            type="submit"
            style={{
              flex: 1,
              minHeight: 48,
              borderRadius: 999,
              background: 'linear-gradient(90deg, #C99AA9 0%, #B887A5 100%)',
              color: '#FCFAF8',
              fontWeight: 700,
              fontSize: '0.96rem',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxShadow: 'var(--shadow-button)',
            }}
          >
            <Send size={17} />
            Enviar justificativo
          </button>
        </div>
      </form>

      {/* Historial en vivo (para confirmar cuando Mercedes aprueba o rechaza) */}
      <section aria-label="Tus justificativos recientes">
        <h3 style={{ fontSize: '1rem', marginBottom: 8 }}>Estado de tus solicitudes</h3>
        {studentHistory.length === 0 ? (
          <div
            style={{
              background: '#FCFAF8',
              borderRadius: 18,
              padding: 16,
              color: '#8A7380',
              fontSize: '0.86rem',
            }}
          >
            Aún no has enviado justificativos.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {studentHistory.map((item) => {
              const badge =
                item.status === 'Aprobado'
                  ? { bg: '#EEF4EC', fg: '#3D6346', icon: <CheckCircle2 size={14} /> }
                  : item.status === 'Rechazado'
                    ? { bg: '#F8E9EC', fg: '#8C3F52', icon: <Clock size={14} /> }
                    : { bg: '#F8EFE0', fg: '#7D5B27', icon: <Clock size={14} /> };

              return (
                <article
                  key={item.id}
                  style={{
                    background: '#FCFAF8',
                    borderRadius: 18,
                    padding: '12px 14px',
                    border: '1px solid rgba(90,61,77,0.09)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <strong style={{ fontSize: '0.9rem' }}>
                      {item.date} · {item.reason}
                    </strong>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: badge.bg,
                        color: badge.fg,
                      }}
                    >
                      {badge.icon}
                      {item.status}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#8A7380', marginTop: 4 }}>
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
