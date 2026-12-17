import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useApp } from '../state/AppContext';
import { PracticeVideo } from '../types';

interface Props {
  video: PracticeVideo;
  studentId: string;
  onClose: () => void;
}

export const VideoPlayerDrawer: React.FC<Props> = ({ video, studentId, onClose }) => {
  const { dataSaver, toggleDataSaver, toggleVideoViewed, pushToast } = useApp();
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(14);
  const [speed, setSpeed] = useState<'0.75x' | '1.0x'>('1.0x');

  const isViewed = video.viewedByIds.includes(studentId);

  useEffect(() => {
    if (!playing) return;
    const intervalMs = speed === '0.75x' ? 950 : 650;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, speed]);

  const activeStepIndex = progress < 35 ? 0 : progress < 72 ? 1 : 2;

  return (
    <div
      className="animate-enter"
      role="region"
      aria-label={`Reproductor de ${video.title}`}
      style={{
        background: '#FCFAF8',
        borderRadius: 22,
        padding: 16,
        border: '1px solid rgba(216, 188, 138, 0.45)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Cabecera de regreso claro */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          marginBottom: 12,
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 12px',
            minHeight: 40,
            borderRadius: 999,
            background: '#EEE2D4',
            color: '#5A3D4D',
            fontWeight: 600,
            fontSize: '0.84rem',
          }}
        >
          <ArrowLeft size={16} />
          Volver a videos
        </button>

        <button
          type="button"
          onClick={() => {
            toggleVideoViewed(video.id, studentId);
            pushToast(
              isViewed
                ? 'Video marcado nuevamente como pendiente.'
                : 'Video marcado como visto.',
              'info'
            );
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            padding: '6px 12px',
            minHeight: 36,
            borderRadius: 999,
            fontSize: '0.78rem',
            fontWeight: 700,
            background: isViewed ? '#EEF4EC' : '#F8EFE0',
            color: isViewed ? '#3D6346' : '#7D5B27',
            border: '1px solid rgba(90,61,77,0.1)',
          }}
        >
          <CheckCircle2 size={14} />
          {isViewed ? 'VISTO (tocar para desmarcar)' : 'NUEVO'}
        </button>
      </div>

      {/* Escenario visual de reproducción sin dependencia de audio */}
      <div
        style={{
          position: 'relative',
          borderRadius: 18,
          overflow: 'hidden',
          background: dataSaver
            ? 'linear-gradient(135deg, #3D2B36 0%, #5A3D4D 100%)'
            : 'linear-gradient(145deg, #1E161B 0%, #5A3D4D 58%, #B887A5 100%)',
          color: '#FCFAF8',
          padding: '18px 16px',
          minHeight: 184,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'rgba(15, 15, 16, 0.48)',
              border: '1px solid rgba(216, 188, 138, 0.45)',
              color: '#D8BC8A',
            }}
          >
            {video.group} · {video.duration}
          </span>

          <button
            type="button"
            onClick={toggleDataSaver}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: '0.73rem',
              fontWeight: 600,
              padding: '4px 10px',
              borderRadius: 999,
              background: dataSaver ? '#D8BC8A' : 'rgba(255,255,255,0.14)',
              color: dataSaver ? '#0F0F10' : '#FCFAF8',
            }}
          >
            {dataSaver ? <WifiOff size={13} /> : <Wifi size={13} />}
            {dataSaver
              ? `Ahorro activo (${video.lowDataSizeMb} MB)`
              : `Calidad normal (${video.dataSizeMb} MB)`}
          </button>
        </div>

        {/* Silueta animada visual / indicador silencioso */}
        <div style={{ textAlign: 'center', padding: '14px 6px' }}>
          <div
            style={{
              width: 58,
              height: 58,
              margin: '0 auto 8px',
              borderRadius: '50%',
              background: 'rgba(252, 250, 248, 0.16)',
              border: '1.5px solid rgba(216, 188, 138, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <button
              type="button"
              aria-label={playing ? 'Pausar práctica' : 'Reproducir práctica'}
              onClick={() => setPlaying((p) => !p)}
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FCFAF8',
              }}
            >
              {playing ? <Pause size={24} /> : <Play size={24} style={{ marginLeft: 3 }} />}
            </button>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#EEE2D4', fontWeight: 500 }}>
            {playing
              ? dataSaver
                ? 'Reproduciendo en modo ligero (360p) · Indicador visual activo'
                : `Reproduciendo ensayo a ${speed} · Conteo visual sincronizado`
              : 'Video en pausa · Toca para continuar'}
          </p>
        </div>

        {/* Barra de progreso interactiva */}
        <div>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            aria-label="Progreso del video"
            onChange={(e) => setProgress(Number(e.target.value))}
            style={{
              width: '100%',
              accentColor: '#D8BC8A',
              cursor: 'pointer',
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 6,
            }}
          >
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={() => setSpeed((s) => (s === '1.0x' ? '0.75x' : '1.0x'))}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.16)',
                  color: '#FCFAF8',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                }}
              >
                <Gauge size={13} />
                Velocidad {speed}
              </button>
              <button
                type="button"
                onClick={() => setProgress(0)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.16)',
                  color: '#FCFAF8',
                  fontSize: '0.76rem',
                }}
              >
                <RotateCcw size={13} />
                Inicio
              </button>
            </div>
            <span style={{ fontSize: '0.74rem', color: '#D8BC8A', fontWeight: 600 }}>
              {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* Información y divulgación progresiva de pasos */}
      <div style={{ marginTop: 14 }}>
        <h3 style={{ fontSize: '1.15rem' }}>{video.title}</h3>
        <p style={{ fontSize: '0.84rem', color: '#8A7380', marginTop: 2 }}>
          {video.choreography} · {video.coach}
        </p>
        <p style={{ fontSize: '0.88rem', color: '#5A3D4D', marginTop: 8 }}>{video.description}</p>

        <div style={{ marginTop: 12 }}>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#8A7380',
            }}
          >
            Marcadores de ensayo (toca para saltar)
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
            {video.stepsSummary.map((step, idx) => {
              const active = idx === activeStepIndex;
              const targetPct = idx === 0 ? 5 : idx === 1 ? 42 : 78;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => {
                    setProgress(targetPct);
                    setPlaying(true);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 14,
                    background: active ? '#EEE2D4' : '#F6F1EB',
                    border: active
                      ? '1px solid #D8BC8A'
                      : '1px solid rgba(90, 61, 77, 0.08)',
                    fontSize: '0.84rem',
                    fontWeight: active ? 700 : 500,
                    color: '#5A3D4D',
                  }}
                >
                  {step}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
