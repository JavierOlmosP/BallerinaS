import React, { useMemo, useState } from 'react';
import {
  Bell,
  Calendar as CalendarIcon,
  CheckCheck,
  ChevronRight,
  Clock,
  FileCheck2,
  Home,
  LogOut,
  MapPin,
  Play,
  PlayCircle,
  Search,
  Shield,
  Sparkles,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { useApp } from '../state/AppContext';
import { MobileTab, PracticeVideo } from '../types';
import { BallerinaSLogo, SatinRibbonAccent, VideoArtwork } from './BalletDecor';
import { MobileJustificationView } from './MobileJustificationView';
import { VideoPlayerDrawer } from './VideoPlayerDrawer';

const CALENDAR_DAYS = [
  { date: '2026-12-08', dayShort: 'Mar', num: '8' },
  { date: '2026-12-09', dayShort: 'Mié', num: '9' },
  { date: '2026-12-10', dayShort: 'Jue', num: '10' },
  { date: '2026-12-11', dayShort: 'Vie', num: '11' },
  { date: '2026-12-12', dayShort: 'Sáb', num: '12' },
  { date: '2026-12-13', dayShort: 'Dom', num: '13' },
];

function formatShortDate(dateStr: string): string {
  const map: Record<string, string> = {
    '2026-12-08': 'Martes 8 dic',
    '2026-12-09': 'Miércoles 9 dic',
    '2026-12-10': 'Jueves 10 dic',
    '2026-12-11': 'Viernes 11 dic',
    '2026-12-12': 'Sábado 12 dic',
    '2026-12-13': 'Domingo 13 dic',
  };
  return map[dateStr] ?? dateStr;
}

export const MobileViews: React.FC = () => {
  const {
    activePersona,
    setActivePersona,
    mobileTab,
    setMobileTab,
    selectedCalendarDay,
    setSelectedCalendarDay,
    dataSaver,
    toggleDataSaver,
    highContrast,
    toggleHighContrast,
    resetDemoData,
    activities,
    videos,
    notices,
    currentMobileStudent,
    guardianName,
    markVideoViewed,
    markNoticeRead,
    toggleNoticeRead,
    markAllNoticesRead,
    isNoticeVisibleForGroup,
    logoutSecure,
    setActiveStudentId,
    students,
  } = useApp();

  const isGuardian = activePersona === 'guardian';
  const student = currentMobileStudent;
  const firstName = student.name.split(' ')[0];

  const [showJustification, setShowJustification] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [videoFilter, setVideoFilter] = useState<'all' | 'new' | 'viewed'>('all');
  const [videoSearch, setVideoSearch] = useState('');
  const [calendarScope, setCalendarScope] = useState<'mine' | 'all'>('mine');
  const [expandedNoticeId, setExpandedNoticeId] = useState<string | null>(null);
  const [showSessionMenu, setShowSessionMenu] = useState(false);
  const [clearSharedDevice, setClearSharedDevice] = useState(true);

  const visibleNotices = useMemo(
    () => notices.filter((n) => isNoticeVisibleForGroup(n, student.group)),
    [notices, student.group, isNoticeVisibleForGroup]
  );

  const unreadNoticesCount = useMemo(
    () => visibleNotices.filter((n) => !n.readByIds.includes(student.id)).length,
    [visibleNotices, student.id]
  );

  const visibleVideos = useMemo(() => {
    return videos.filter((v) => v.group === student.group || v.group === 'Gala General');
  }, [videos, student.group]);

  const newVideosCount = useMemo(
    () => visibleVideos.filter((v) => !v.viewedByIds.includes(student.id)).length,
    [visibleVideos, student.id]
  );

  const nextActivity = useMemo(() => {
    const mine = activities
      .filter((a) => a.groups.includes(student.group))
      .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
    return mine[0] ?? activities[0];
  }, [activities, student.group]);

  const upcomingPreview = useMemo(() => {
    return activities
      .filter((a) => a.groups.includes(student.group))
      .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))
      .slice(1, 3);
  }, [activities, student.group]);

  const dayActivities = useMemo(() => {
    return activities
      .filter((a) => a.date === selectedCalendarDay)
      .filter((a) => (calendarScope === 'mine' ? a.groups.includes(student.group) : true))
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [activities, selectedCalendarDay, calendarScope, student.group]);

  const filteredVideos = useMemo(() => {
    return visibleVideos.filter((v) => {
      const viewed = v.viewedByIds.includes(student.id);
      if (videoFilter === 'new' && viewed) return false;
      if (videoFilter === 'viewed' && !viewed) return false;
      if (videoSearch.trim()) {
        const q = videoSearch.toLowerCase();
        return (
          v.title.toLowerCase().includes(q) ||
          v.choreography.toLowerCase().includes(q) ||
          v.group.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [visibleVideos, videoFilter, videoSearch, student.id]);

  const activeVideo: PracticeVideo | undefined = videos.find((v) => v.id === activeVideoId);

  const openVideo = (video: PracticeVideo) => {
    markVideoViewed(video.id, student.id);
    setActiveVideoId(video.id);
    setShowJustification(false);
    setMobileTab('videos');
  };

  const handleTabChange = (tab: MobileTab) => {
    setShowJustification(false);
    setActiveVideoId(null);
    setShowSessionMenu(false);
    setMobileTab(tab);
  };

  return (
    <div className="mobile-stage">
      {/* Marco móvil editorial responsivo */}
      <div className="mobile-device-frame">
        {/* Decoración sutil superior con cinta satinada */}
        <SatinRibbonAccent
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: 68,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Header móvil */}
        <header
          style={{
            padding: '12px 18px 8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            position: 'relative',
            zIndex: 5,
          }}
        >
          <BallerinaSLogo variant="light" height={34} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              onClick={toggleDataSaver}
              aria-pressed={dataSaver}
              title="Ahorro de datos móviles"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '6px 10px',
                minHeight: 36,
                borderRadius: 999,
                fontSize: '0.73rem',
                fontWeight: 700,
                background: dataSaver ? '#5A3D4D' : '#EEE2D4',
                color: dataSaver ? '#FCFAF8' : '#5A3D4D',
                border: dataSaver
                  ? '1px solid #5A3D4D'
                  : '1px solid rgba(90,61,77,0.12)',
              }}
            >
              {dataSaver ? <WifiOff size={13} /> : <Wifi size={13} />}
              <span>{dataSaver ? 'Ahorro ON' : 'Datos'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSessionMenu((s) => !s)}
              aria-expanded={showSessionMenu}
              aria-label="Privacidad y cierre de sesión"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: '#FCFAF8',
                border: '1px solid rgba(90,61,77,0.16)',
                color: '#5A3D4D',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Shield size={16} />
            </button>
          </div>
        </header>

        {/* Menú desplegable de seguridad / dispositivo compartido */}
        {showSessionMenu && (
          <div
            className="animate-enter"
            style={{
              margin: '4px 16px 8px',
              padding: 14,
              borderRadius: 18,
              background: '#FCFAF8',
              border: '1px solid rgba(216, 188, 138, 0.5)',
              boxShadow: 'var(--shadow-soft)',
              zIndex: 10,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '0.88rem' }}>Sesión y privacidad</strong>
              <span style={{ fontSize: '0.74rem', color: '#8A7380' }}>
                {isGuardian ? `Rep. ${guardianName}` : student.accountType}
              </span>
            </div>
            <p style={{ fontSize: '0.79rem', color: '#8A7380', marginTop: 4 }}>
              Si consultas desde el celular de otra persona en sala, limpia tus borradores al salir.
            </p>
            {!isGuardian && (
              <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.74rem', color: '#8A7380', width: '100%' }}>
                  Cambiar bailarina de prueba:
                </span>
                {students
                  .filter((s) => s.accountType === 'Cuenta propia')
                  .slice(0, 3)
                  .map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveStudentId(s.id)}
                      style={{
                        fontSize: '0.74rem',
                        padding: '4px 10px',
                        borderRadius: 999,
                        background: s.id === student.id ? '#C99AA9' : '#EEE2D4',
                        color: s.id === student.id ? '#FCFAF8' : '#5A3D4D',
                        fontWeight: 600,
                      }}
                    >
                      {s.name.split(' ')[0]} ({s.group})
                    </button>
                  ))}
              </div>
            )}
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.8rem',
                marginTop: 8,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={clearSharedDevice}
                onChange={(e) => setClearSharedDevice(e.target.checked)}
                style={{ accentColor: '#C99AA9', width: 16, height: 16 }}
              />
              Limpiar borradores locales al cerrar sesión
            </label>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button
                type="button"
                onClick={() => setShowSessionMenu(false)}
                style={{
                  flex: 1,
                  minHeight: 38,
                  borderRadius: 999,
                  background: '#EEE2D4',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                Seguir aquí
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSessionMenu(false);
                  logoutSecure(clearSharedDevice);
                }}
                style={{
                  flex: 1,
                  minHeight: 38,
                  borderRadius: 999,
                  background: '#5A3D4D',
                  color: '#FCFAF8',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 5,
                }}
              >
                <LogOut size={14} />
                Cerrar sesión
              </button>
            </div>

            <div
              style={{
                marginTop: 12,
                paddingTop: 10,
                borderTop: '1px solid rgba(90,61,77,0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <span style={{ fontSize: '0.73rem', fontWeight: 700, color: '#8A7380' }}>
                Cambiar vista de prueba
              </span>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {(
                  [
                    { id: 'student', label: 'Estudiante' },
                    { id: 'guardian', label: 'Representante' },
                    { id: 'login', label: 'Portada' },
                  ] as const
                ).map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setShowSessionMenu(false);
                      setActivePersona(role.id);
                    }}
                    style={{
                      fontSize: '0.74rem',
                      padding: '5px 10px',
                      borderRadius: 999,
                      background: activePersona === role.id ? '#C99AA9' : '#F6F1EB',
                      color: activePersona === role.id ? '#FCFAF8' : '#5A3D4D',
                      fontWeight: 600,
                    }}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 2 }}>
                <button
                  type="button"
                  onClick={toggleHighContrast}
                  style={{ fontSize: '0.74rem', color: '#8A7380', textDecoration: 'underline' }}
                >
                  {highContrast ? 'Luz alta: ON' : 'Activar luz alta'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSessionMenu(false);
                    resetDemoData();
                  }}
                  style={{ fontSize: '0.74rem', color: '#8A7380', textDecoration: 'underline' }}
                >
                  Reiniciar datos
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contenido desplazable */}
        <main
          style={{
            flex: 1,
            padding: '6px 16px 24px',
            overflowY: 'auto',
          }}
        >
          {showJustification ? (
            <MobileJustificationView
              student={student}
              submittedBy={
                isGuardian ? `${guardianName} (Rep. de ${firstName})` : student.name
              }
              onClose={() => setShowJustification(false)}
            />
          ) : mobileTab === 'home' ? (
            <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Saludo / Encabezado personalizado por rol */}
              {isGuardian ? (
                <section
                  style={{
                    background: 'linear-gradient(135deg, #EEE2D4 0%, #FCFAF8 100%)',
                    borderRadius: 22,
                    padding: '14px 16px',
                    border: '1px solid rgba(216, 188, 138, 0.45)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <div>
                      <span
                        style={{
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.07em',
                          color: '#B887A5',
                        }}
                      >
                        Portal Representante · {guardianName}
                      </span>
                      <h1 style={{ fontSize: '1.38rem', marginTop: 2 }}>
                        Mi hija: {firstName} · Grupo {student.group}
                      </h1>
                    </div>
                    <div
                      aria-hidden="true"
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #C99AA9, #D8BC8A)',
                        color: '#FCFAF8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '1.05rem',
                        flexShrink: 0,
                      }}
                    >
                      {firstName.slice(0, 1)}
                    </div>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#8A7380', marginTop: 6 }}>
                    Horarios, comunicados, videos de práctica y justificativos en un solo lugar.
                  </p>
                </section>
              ) : (
                <section style={{ paddingTop: 2 }}>
                  <h1 style={{ fontSize: '1.78rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>Hola, {firstName}</span>
                    <Sparkles size={20} color="#D8BC8A" />
                  </h1>
                  <p style={{ fontSize: '0.86rem', color: '#8A7380', marginTop: 2 }}>
                    Grupo {student.group} · Academia Glisangeli
                  </p>
                </section>
              )}

              {/* Tarjeta destacada: Próximo ensayo / Próxima clase */}
              {nextActivity && (
                <section
                  aria-label={isGuardian ? 'Próxima clase' : 'Próximo ensayo'}
                  style={{
                    position: 'relative',
                    background: '#FCFAF8',
                    borderRadius: 24,
                    padding: '18px 18px 16px',
                    border: '1px solid rgba(216, 188, 138, 0.5)',
                    boxShadow: 'var(--shadow-card)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: -12,
                      right: -12,
                      width: 90,
                      height: 90,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(216,188,138,0.28), transparent 70%)',
                    }}
                  />
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.73rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: '#8A7380',
                    }}
                  >
                    {isGuardian ? 'PRÓXIMA CLASE DE ' + firstName.toUpperCase() : 'PRÓXIMO ENSAYO'}
                  </span>
                  <h2 style={{ fontSize: '1.38rem', marginTop: 4 }}>
                    {formatShortDate(nextActivity.date)} · {nextActivity.time}
                  </h2>
                  <p style={{ fontSize: '0.94rem', fontWeight: 600, color: '#5A3D4D', marginTop: 3 }}>
                    {nextActivity.title}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      marginTop: 8,
                      fontSize: '0.83rem',
                      color: '#8A7380',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <MapPin size={14} color="#B887A5" />
                      {nextActivity.room}
                    </span>
                    <span>· Grupo {student.group}</span>
                  </div>
                  {nextActivity.notes && (
                    <p
                      style={{
                        marginTop: 10,
                        padding: '8px 11px',
                        borderRadius: 12,
                        background: '#F6F1EB',
                        fontSize: '0.8rem',
                        color: '#5A3D4D',
                      }}
                    >
                      {nextActivity.notes}
                    </p>
                  )}
                </section>
              )}

              {/* Accesos rápidos para Representante (o acciones ergonómicas) */}
              {isGuardian && (
                <section aria-label="Accesos rápidos de representante">
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <button
                      type="button"
                      onClick={() => handleTabChange('calendar')}
                      style={{
                        minHeight: 62,
                        borderRadius: 18,
                        background: '#FCFAF8',
                        border: '1px solid rgba(90,61,77,0.1)',
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        textAlign: 'left',
                        boxShadow: 'var(--shadow-soft)',
                      }}
                    >
                      <span
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 12,
                          background: '#EEE2D4',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <CalendarIcon size={18} color="#5A3D4D" />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.88rem' }}>Calendario</strong>
                        <span style={{ fontSize: '0.73rem', color: '#8A7380' }}>Días y salas</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTabChange('notices')}
                      style={{
                        minHeight: 62,
                        borderRadius: 18,
                        background: '#FCFAF8',
                        border: '1px solid rgba(90,61,77,0.1)',
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        textAlign: 'left',
                        boxShadow: 'var(--shadow-soft)',
                      }}
                    >
                      <span
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 12,
                          background: '#EEE2D4',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Bell size={18} color="#5A3D4D" />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.88rem' }}>Comunicados</strong>
                        <span style={{ fontSize: '0.73rem', color: '#8A7380' }}>
                          {unreadNoticesCount} sin leer
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTabChange('videos')}
                      style={{
                        minHeight: 62,
                        borderRadius: 18,
                        background: '#FCFAF8',
                        border: '1px solid rgba(90,61,77,0.1)',
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        textAlign: 'left',
                        boxShadow: 'var(--shadow-soft)',
                      }}
                    >
                      <span
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 12,
                          background: '#EEE2D4',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <PlayCircle size={18} color="#5A3D4D" />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.88rem' }}>Videos</strong>
                        <span style={{ fontSize: '0.73rem', color: '#8A7380' }}>
                          {newVideosCount} nuevos
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowJustification(true)}
                      style={{
                        minHeight: 62,
                        borderRadius: 18,
                        background: 'linear-gradient(135deg, #C99AA9 0%, #B887A5 100%)',
                        color: '#FCFAF8',
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        textAlign: 'left',
                        boxShadow: 'var(--shadow-button)',
                      }}
                    >
                      <span
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 12,
                          background: 'rgba(255,255,255,0.2)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <FileCheck2 size={18} color="#FCFAF8" />
                      </span>
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.86rem' }}>
                          Justificar
                        </strong>
                        <span style={{ fontSize: '0.72rem', opacity: 0.92 }}>Inasistencia</span>
                      </div>
                    </button>
                  </div>
                </section>
              )}

              {/* Próximas Actividades (compacto) */}
              {!isGuardian && upcomingPreview.length > 0 && (
                <section aria-label="Próximas actividades">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}
                  >
                    <h3 style={{ fontSize: '1.05rem' }}>Próximas Actividades</h3>
                    <button
                      type="button"
                      onClick={() => handleTabChange('calendar')}
                      style={{ fontSize: '0.8rem', color: '#B887A5', fontWeight: 700 }}
                    >
                      Ver calendario
                    </button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    {upcomingPreview.map((act) => {
                      const dayNum = act.date.split('-')[2];
                      return (
                        <button
                          key={act.id}
                          type="button"
                          onClick={() => {
                            setSelectedCalendarDay(act.date);
                            handleTabChange('calendar');
                          }}
                          style={{
                            textAlign: 'left',
                            background: '#FCFAF8',
                            borderRadius: 18,
                            padding: '12px',
                            border: '1px solid rgba(90,61,77,0.09)',
                            boxShadow: 'var(--shadow-soft)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                          }}
                        >
                          <div
                            style={{
                              minWidth: 38,
                              padding: '5px 4px',
                              borderRadius: 12,
                              background: '#EEE2D4',
                              textAlign: 'center',
                            }}
                          >
                            <strong style={{ display: 'block', fontSize: '1rem', lineHeight: 1 }}>
                              {dayNum}
                            </strong>
                            <span style={{ fontSize: '0.68rem', color: '#8A7380' }}>Dic</span>
                          </div>
                          <div style={{ minWidth: 0 }}>
                            <strong
                              style={{
                                display: 'block',
                                fontSize: '0.84rem',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {act.title}
                            </strong>
                            <span style={{ fontSize: '0.73rem', color: '#8A7380' }}>
                              {act.time} · {act.room}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Videos Nuevos (1 toque para reproducir) */}
              <section aria-label="Videos nuevos de práctica">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <h3 style={{ fontSize: '1.05rem' }}>
                    Videos {newVideosCount > 0 ? `(${newVideosCount} nuevos)` : 'de práctica'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleTabChange('videos')}
                    style={{ fontSize: '0.8rem', color: '#B887A5', fontWeight: 700 }}
                  >
                    Ver todos
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {visibleVideos.slice(0, 2).map((video) => {
                    const viewed = video.viewedByIds.includes(student.id);
                    return (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => openVideo(video)}
                        style={{
                          textAlign: 'left',
                          background: '#FCFAF8',
                          borderRadius: 18,
                          padding: 8,
                          border: '1px solid rgba(90,61,77,0.09)',
                          boxShadow: 'var(--shadow-soft)',
                        }}
                      >
                        <div style={{ position: 'relative' }}>
                          <VideoArtwork
                            variant={video.thumbnailVariant}
                            compact
                            dataSaver={dataSaver}
                          />
                          <span
                            style={{
                              position: 'absolute',
                              top: 6,
                              right: 6,
                              fontSize: '0.64rem',
                              fontWeight: 700,
                              padding: '2px 7px',
                              borderRadius: 999,
                              background: viewed ? '#EEE2D4' : '#C99AA9',
                              color: viewed ? '#5A3D4D' : '#FCFAF8',
                            }}
                          >
                            {viewed ? 'VISTO' : 'NUEVO'}
                          </span>
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <span
                              style={{
                                width: 32,
                                height: 32,
                                borderRadius: '50%',
                                background: 'rgba(252,250,248,0.88)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Play size={14} color="#5A3D4D" style={{ marginLeft: 2 }} />
                            </span>
                          </span>
                        </div>
                        <strong
                          style={{
                            display: 'block',
                            fontSize: '0.82rem',
                            marginTop: 7,
                            lineHeight: 1.25,
                          }}
                        >
                          {video.title}
                        </strong>
                        <span style={{ fontSize: '0.73rem', color: '#8A7380' }}>
                          {video.duration} · {video.group}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Contador de Avisos sin leer + último aviso */}
              <section aria-label="Avisos importantes">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <h3 style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: 7 }}>
                    Avisos sin leer
                    <span
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 999,
                        background: unreadNoticesCount > 0 ? '#C99AA9' : '#EEF4EC',
                        color: unreadNoticesCount > 0 ? '#FCFAF8' : '#3D6346',
                      }}
                    >
                      {unreadNoticesCount}
                    </span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleTabChange('notices')}
                    style={{ fontSize: '0.8rem', color: '#B887A5', fontWeight: 700 }}
                  >
                    Abrir avisos
                  </button>
                </div>

                {visibleNotices[0] && (
                  <button
                    type="button"
                    onClick={() => {
                      markNoticeRead(visibleNotices[0].id, student.id);
                      setExpandedNoticeId(visibleNotices[0].id);
                      handleTabChange('notices');
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      background: '#FCFAF8',
                      borderRadius: 18,
                      padding: '13px 14px',
                      border: visibleNotices[0].readByIds.includes(student.id)
                        ? '1px solid rgba(90,61,77,0.09)'
                        : '1.5px solid #C99AA9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ display: 'block', fontSize: '0.9rem' }}>
                        {visibleNotices[0].title}
                      </strong>
                      <p
                        style={{
                          fontSize: '0.8rem',
                          color: '#8A7380',
                          marginTop: 2,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {visibleNotices[0].message}
                      </p>
                    </div>
                    <ChevronRight size={18} color="#B887A5" style={{ flexShrink: 0 }} />
                  </button>
                )}
              </section>

              {/* Botón rápido de Justificar inasistencia (para uso con una mano) */}
              {!isGuardian && (
                <button
                  type="button"
                  onClick={() => setShowJustification(true)}
                  style={{
                    width: '100%',
                    minHeight: 50,
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #C99AA9 0%, #B887A5 100%)',
                    color: '#FCFAF8',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    boxShadow: 'var(--shadow-button)',
                  }}
                >
                  <FileCheck2 size={18} />
                  Justificar inasistencia
                </button>
              )}
            </div>
          ) : mobileTab === 'calendar' ? (
            <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h2 style={{ fontSize: '1.42rem' }}>Diciembre 2026</h2>
                  <p style={{ fontSize: '0.82rem', color: '#8A7380' }}>
                    Horarios de clases, ensayos y reuniones
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowJustification(true)}
                  style={{
                    padding: '8px 12px',
                    minHeight: 38,
                    borderRadius: 999,
                    background: '#EEE2D4',
                    color: '#5A3D4D',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  + Justificar
                </button>
              </div>

              {/* Selector semanal táctil */}
              <div
                role="tablist"
                aria-label="Días de la semana"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(6, 1fr)',
                  gap: 6,
                }}
              >
                {CALENDAR_DAYS.map((d) => {
                  const selected = selectedCalendarDay === d.date;
                  const count = activities.filter((a) =>
                    a.date === d.date &&
                    (calendarScope === 'mine' ? a.groups.includes(student.group) : true)
                  ).length;

                  return (
                    <button
                      key={d.date}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedCalendarDay(d.date)}
                      style={{
                        padding: '9px 4px',
                        minHeight: 62,
                        borderRadius: 16,
                        background: selected ? '#5A3D4D' : '#FCFAF8',
                        color: selected ? '#FCFAF8' : '#5A3D4D',
                        border: selected
                          ? '1px solid #5A3D4D'
                          : '1px solid rgba(90,61,77,0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 2,
                      }}
                    >
                      <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>{d.dayShort}</span>
                      <strong style={{ fontSize: '1rem' }}>{d.num}</strong>
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background:
                            count > 0 ? (selected ? '#D8BC8A' : '#C99AA9') : 'transparent',
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Filtro Mi grupo vs Toda la academia */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setCalendarScope('mine')}
                  style={{
                    flex: 1,
                    minHeight: 38,
                    borderRadius: 999,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    background: calendarScope === 'mine' ? '#C99AA9' : '#EEE2D4',
                    color: calendarScope === 'mine' ? '#FCFAF8' : '#5A3D4D',
                  }}
                >
                  Grupo {student.group}
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarScope('all')}
                  style={{
                    flex: 1,
                    minHeight: 38,
                    borderRadius: 999,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    background: calendarScope === 'all' ? '#C99AA9' : '#EEE2D4',
                    color: calendarScope === 'all' ? '#FCFAF8' : '#5A3D4D',
                  }}
                >
                  Toda la academia
                </button>
              </div>

              {/* Lista de actividades */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {dayActivities.length === 0 ? (
                  <div
                    style={{
                      background: '#FCFAF8',
                      borderRadius: 20,
                      padding: 20,
                      textAlign: 'center',
                      color: '#8A7380',
                    }}
                  >
                    <p style={{ fontWeight: 600, color: '#5A3D4D' }}>
                      Sin actividades registradas este día
                    </p>
                    <p style={{ fontSize: '0.82rem', marginTop: 4 }}>
                      Prueba cambiar al filtro “Toda la academia” o revisa el miércoles 9 y jueves
                      10.
                    </p>
                  </div>
                ) : (
                  dayActivities.map((act) => (
                    <article
                      key={act.id}
                      style={{
                        background: '#FCFAF8',
                        borderRadius: 20,
                        padding: '14px 16px',
                        border: '1px solid rgba(90,61,77,0.1)',
                        boxShadow: 'var(--shadow-soft)',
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
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            color: '#B887A5',
                          }}
                        >
                          <Clock size={14} />
                          {act.time}
                        </span>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '3px 9px',
                            borderRadius: 999,
                            background: act.type === 'Ensayo' ? '#F8EFE0' : '#EEE2D4',
                            color: '#5A3D4D',
                          }}
                        >
                          {act.type}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.05rem', marginTop: 6 }}>{act.title}</h3>
                      <p style={{ fontSize: '0.83rem', color: '#8A7380', marginTop: 3 }}>
                        {act.room} · {act.groups.join(', ')}
                      </p>
                      {act.notes && (
                        <p
                          style={{
                            marginTop: 8,
                            padding: '8px 10px',
                            borderRadius: 12,
                            background: '#F6F1EB',
                            fontSize: '0.8rem',
                          }}
                        >
                          {act.notes}
                        </p>
                      )}
                    </article>
                  ))
                )}
              </div>
            </div>
          ) : mobileTab === 'videos' ? (
            activeVideo ? (
              <VideoPlayerDrawer
                video={activeVideo}
                studentId={student.id}
                onClose={() => setActiveVideoId(null)}
              />
            ) : (
              <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <div>
                  <h2 style={{ fontSize: '1.42rem' }}>Videos de Práctica</h2>
                  <p style={{ fontSize: '0.82rem', color: '#8A7380' }}>
                    Toca cualquier coreografía para ensayar al instante
                  </p>
                </div>

                {/* Toggle visible de Ahorro de datos */}
                <div
                  style={{
                    background: dataSaver ? '#5A3D4D' : '#EEE2D4',
                    color: dataSaver ? '#FCFAF8' : '#5A3D4D',
                    borderRadius: 18,
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {dataSaver ? <WifiOff size={18} color="#D8BC8A" /> : <Wifi size={18} />}
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.86rem' }}>
                        Ahorro de datos móviles
                      </strong>
                      <span style={{ fontSize: '0.74rem', opacity: 0.85 }}>
                        {dataSaver
                          ? 'Activo · Miniaturas ligeras y reproducción 360p'
                          : 'Desactivado · Toca para cuidar tus datos sin WiFi'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={dataSaver}
                    onClick={toggleDataSaver}
                    style={{
                      minWidth: 54,
                      minHeight: 32,
                      borderRadius: 999,
                      padding: '3px 10px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      background: dataSaver ? '#D8BC8A' : '#FCFAF8',
                      color: '#5A3D4D',
                    }}
                  >
                    {dataSaver ? 'ON' : 'OFF'}
                  </button>
                </div>

                {/* Buscador y filtros */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    background: '#FCFAF8',
                    borderRadius: 999,
                    padding: '4px 14px',
                    minHeight: 44,
                    border: '1px solid rgba(90,61,77,0.12)',
                  }}
                >
                  <Search size={16} color="#8A7380" />
                  <input
                    type="search"
                    value={videoSearch}
                    onChange={(e) => setVideoSearch(e.target.value)}
                    placeholder="Buscar variación, vals o gala..."
                    style={{
                      flex: 1,
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      color: '#5A3D4D',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: 6 }}>
                  {(
                    [
                      { id: 'all', label: 'Todos' },
                      { id: 'new', label: `Nuevos (${newVideosCount})` },
                      { id: 'viewed', label: 'Vistos' },
                    ] as const
                  ).map((f) => {
                    const active = videoFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setVideoFilter(f.id)}
                        style={{
                          padding: '6px 12px',
                          minHeight: 36,
                          borderRadius: 999,
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          background: active ? '#C99AA9' : '#EEE2D4',
                          color: active ? '#FCFAF8' : '#5A3D4D',
                        }}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tarjetas de videos */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {filteredVideos.map((video) => {
                    const viewed = video.viewedByIds.includes(student.id);
                    return (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => openVideo(video)}
                        style={{
                          textAlign: 'left',
                          background: '#FCFAF8',
                          borderRadius: 22,
                          padding: 12,
                          border: viewed
                            ? '1px solid rgba(90,61,77,0.1)'
                            : '1.5px solid #C99AA9',
                          boxShadow: 'var(--shadow-card)',
                          display: 'grid',
                          gridTemplateColumns: '116px 1fr',
                          gap: 12,
                          alignItems: 'center',
                        }}
                      >
                        <div style={{ position: 'relative' }}>
                          <VideoArtwork
                            variant={video.thumbnailVariant}
                            compact
                            dataSaver={dataSaver}
                          />
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              inset: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <span
                              style={{
                                width: 34,
                                height: 34,
                                borderRadius: '50%',
                                background: 'rgba(252,250,248,0.9)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Play size={15} color="#5A3D4D" style={{ marginLeft: 2 }} />
                            </span>
                          </span>
                        </div>

                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 6,
                              marginBottom: 4,
                            }}
                          >
                            <span style={{ fontSize: '0.73rem', color: '#8A7380' }}>
                              {video.duration} · {dataSaver ? `${video.lowDataSizeMb} MB` : `${video.dataSizeMb} MB`}
                            </span>
                            <span
                              style={{
                                fontSize: '0.68rem',
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: 999,
                                background: viewed ? '#EEE2D4' : '#C99AA9',
                                color: viewed ? '#5A3D4D' : '#FCFAF8',
                              }}
                            >
                              {viewed ? 'VISTO' : 'NUEVO'}
                            </span>
                          </div>
                          <h3 style={{ fontSize: '1rem', lineHeight: 1.25 }}>{video.title}</h3>
                          <p style={{ fontSize: '0.78rem', color: '#8A7380', marginTop: 3 }}>
                            {video.group} · {video.coach}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )
          ) : (
            /* Tab Avisos */
            <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <div>
                  <h2 style={{ fontSize: '1.42rem' }}>Avisos</h2>
                  <p style={{ fontSize: '0.82rem', color: '#8A7380' }}>
                    {unreadNoticesCount > 0
                      ? `${unreadNoticesCount} comunicados pendientes de lectura`
                      : 'Estás al día con todos los comunicados'}
                  </p>
                </div>
                {unreadNoticesCount > 0 && (
                  <button
                    type="button"
                    onClick={() => markAllNoticesRead(student.id, student.group)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '7px 11px',
                      minHeight: 36,
                      borderRadius: 999,
                      background: '#EEE2D4',
                      color: '#5A3D4D',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                    }}
                  >
                    <CheckCheck size={14} />
                    Todo leído
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {visibleNotices.map((notice) => {
                  const isRead = notice.readByIds.includes(student.id);
                  const expanded = expandedNoticeId === notice.id;

                  return (
                    <article
                      key={notice.id}
                      style={{
                        background: '#FCFAF8',
                        borderRadius: 20,
                        padding: '14px 15px',
                        border: isRead
                          ? '1px solid rgba(90,61,77,0.1)'
                          : '1.5px solid #C99AA9',
                        boxShadow: 'var(--shadow-soft)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          markNoticeRead(notice.id, student.id);
                          setExpandedNoticeId(expanded ? null : notice.id);
                        }}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            width: '100%',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '0.71rem',
                              fontWeight: 700,
                              padding: '2px 8px',
                              borderRadius: 999,
                              background: '#EEE2D4',
                              color: '#5A3D4D',
                            }}
                          >
                            {notice.category}
                          </span>
                          <span
                            style={{
                              fontSize: '0.71rem',
                              fontWeight: 700,
                              padding: '2px 8px',
                              borderRadius: 999,
                              background: isRead ? '#EEF4EC' : '#F8E9EC',
                              color: isRead ? '#3D6346' : '#8C3F52',
                            }}
                          >
                            {isRead ? 'Leído' : 'Nuevo'}
                          </span>
                        </div>

                        <h3 style={{ fontSize: '1rem' }}>{notice.title}</h3>
                        <p
                          style={{
                            fontSize: '0.85rem',
                            color: '#5A3D4D',
                            lineHeight: 1.45,
                            display: expanded ? 'block' : '-webkit-box',
                            WebkitLineClamp: expanded ? undefined : 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {notice.message}
                        </p>
                      </button>

                      {expanded && (
                        <div
                          style={{
                            marginTop: 10,
                            paddingTop: 10,
                            borderTop: '1px solid rgba(90,61,77,0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 8,
                            flexWrap: 'wrap',
                          }}
                        >
                          <span style={{ fontSize: '0.75rem', color: '#8A7380' }}>
                            {notice.author}
                          </span>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button
                              type="button"
                              onClick={() => toggleNoticeRead(notice.id, student.id)}
                              style={{
                                padding: '6px 10px',
                                borderRadius: 999,
                                background: '#EEE2D4',
                                color: '#5A3D4D',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                              }}
                            >
                              {isRead ? 'Marcar sin leer' : 'Marcar leído'}
                            </button>
                            {notice.linkedTab && (
                              <button
                                type="button"
                                onClick={() => handleTabChange(notice.linkedTab!)}
                                style={{
                                  padding: '6px 12px',
                                  borderRadius: 999,
                                  background: '#C99AA9',
                                  color: '#FCFAF8',
                                  fontSize: '0.77rem',
                                  fontWeight: 700,
                                }}
                              >
                                {notice.linkedTab === 'videos' ? 'Ir al video' : 'Ver en calendario'}
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </main>

        {/* Barra inferior fija de 4 secciones (ergonomía pulgar) */}
        <nav
          aria-label="Navegación principal móvil"
          style={{
            background: '#FCFAF8',
            borderTop: '1px solid rgba(90, 61, 77, 0.1)',
            padding: '8px 10px 10px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 4,
          }}
        >
          {(
            [
              { id: 'home', label: 'Inicio', icon: <Home size={20} />, badge: 0 },
              { id: 'calendar', label: 'Calendario', icon: <CalendarIcon size={20} />, badge: 0 },
              {
                id: 'videos',
                label: 'Videos',
                icon: <PlayCircle size={20} />,
                badge: newVideosCount,
              },
              {
                id: 'notices',
                label: 'Avisos',
                icon: <Bell size={20} />,
                badge: unreadNoticesCount,
              },
            ] as const
          ).map((item) => {
            const active = !showJustification && mobileTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                aria-current={active ? 'page' : undefined}
                style={{
                  position: 'relative',
                  minHeight: 50,
                  borderRadius: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                  background: active ? '#EEE2D4' : 'transparent',
                  color: active ? '#5A3D4D' : '#8A7380',
                  fontWeight: active ? 700 : 500,
                  fontSize: '0.75rem',
                }}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 5,
                      right: '22%',
                      minWidth: 17,
                      height: 17,
                      padding: '0 4px',
                      borderRadius: 999,
                      background: '#C99AA9',
                      color: '#FCFAF8',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
