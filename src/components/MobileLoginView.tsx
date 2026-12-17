import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  MailCheck,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-react';
import { ALL_GROUPS } from '../data/mockData';
import { useApp } from '../state/AppContext';
import { GroupName } from '../types';
import { BallerinaSLogo, PointeShoesIcon } from './BalletDecor';

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/login/',
    label: 'f',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/accounts/login/',
    label: '◎',
  },
  {
    name: 'Google',
    href: 'https://accounts.google.com/signin',
    label: 'G',
  },
];

export const MobileLoginView: React.FC = () => {
  const {
    setActivePersona,
    registerAccount,
    drafts,
    updateDraft,
    pushToast,
    highContrast,
    toggleHighContrast,
    resetDemoData,
  } = useApp();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [username, setUsername] = useState('valeria.giselle');
  const [password, setPassword] = useState('glisangeli2026');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [formError, setFormError] = useState('');

  const reg = drafts.register;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const normalized = username.trim().toLowerCase();
    if (!normalized || !password.trim()) {
      setFormError('Por favor escribe tu usuario o correo y tu contraseña para ingresar.');
      return;
    }

    if (
      normalized.includes('maria') ||
      normalized.includes('maría') ||
      normalized.includes('rep')
    ) {
      setActivePersona('guardian');
      pushToast('Bienvenida, María. Perfil de Isabella (Grupo Copelia) activo.', 'success');
    } else {
      setActivePersona('student');
      pushToast('¡Hola, Valeria! Qué alegría verte lista para ensayar.', 'success');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!reg.fullName.trim()) {
      setFormError('Cuéntanos tu nombre completo para preparar tu espacio.');
      return;
    }
    if (reg.role === 'Representante' && !reg.studentName.trim()) {
      setFormError('Indica el nombre de la estudiante representada.');
      return;
    }
    if (!reg.email.trim() || !reg.email.includes('@')) {
      setFormError('Ingresa un correo electrónico válido.');
      return;
    }
    if (regPassword.trim().length < 6) {
      setFormError('Tu contraseña debe tener al menos 6 caracteres.');
      return;
    }

    registerAccount({
      role: reg.role,
      fullName: reg.fullName,
      studentName: reg.studentName,
      isMinor: reg.isMinor,
      guardianEmail: reg.guardianEmail,
      group: reg.group,
    });
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setFormError('Escribe el correo con el que te registraste en Glisangeli.');
      return;
    }
    setFormError('');
    setForgotSent(true);
    pushToast('Instrucciones enviadas con cariño a tu correo.', 'info');
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#0F0F10',
        color: '#FCFAF8',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '28px 16px 40px',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `
            radial-gradient(ellipse 46% 38% at 15% 0%, rgba(255, 245, 232, 0.24) 0%, transparent 72%),
            radial-gradient(ellipse 46% 38% at 85% 0%, rgba(255, 245, 232, 0.24) 0%, transparent 72%),
            radial-gradient(circle at 50% 18%, rgba(216, 188, 138, 0.14) 0%, transparent 55%)
          `,
        }}
      />

      <div
        className="animate-enter"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: 420,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ marginBottom: 14, textAlign: 'center' }}>
          <BallerinaSLogo variant="dark-stage" height={88} />
          <p
            style={{
              marginTop: 6,
              fontSize: '0.8rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#D8BC8A',
            }}
          >
            Academia de Danza “Glisangeli”
          </p>
        </div>

        <section
          aria-label={
            mode === 'login'
              ? 'Inicio de sesión'
              : mode === 'register'
                ? 'Crear cuenta'
                : 'Recuperar acceso'
          }
          style={{
            width: '100%',
            background: 'rgba(42, 34, 36, 0.82)',
            backdropFilter: 'blur(14px)',
            borderRadius: 28,
            border: '1px solid rgba(216, 188, 138, 0.28)',
            boxShadow: '0 24px 54px rgba(0, 0, 0, 0.55)',
            padding: '28px 22px 18px',
          }}
        >
          {formError && (
            <div
              role="alert"
              style={{
                marginBottom: 14,
                padding: '10px 14px',
                borderRadius: 14,
                background: 'rgba(201, 154, 169, 0.2)',
                border: '1px solid rgba(201, 154, 169, 0.55)',
                color: '#F6E8EC',
                fontSize: '0.86rem',
              }}
            >
              {formError}
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} noValidate>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label
                    htmlFor="mob-login-user"
                    style={{
                      display: 'block',
                      fontSize: '0.78rem',
                      color: '#EEE2D4',
                      marginBottom: 6,
                      paddingLeft: 10,
                    }}
                  >
                    Usuario o correo electrónico
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      background: '#FCFAF8',
                      borderRadius: 999,
                      padding: '4px 16px',
                      minHeight: 50,
                    }}
                  >
                    <input
                      id="mob-login-user"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Nombre de Usuario o correo"
                      autoComplete="username"
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        background: 'transparent',
                        color: '#5A3D4D',
                        fontSize: '0.95rem',
                      }}
                    />
                    <PointeShoesIcon size={24} />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mob-login-pass"
                    style={{
                      display: 'block',
                      fontSize: '0.78rem',
                      color: '#EEE2D4',
                      marginBottom: 6,
                      paddingLeft: 10,
                    }}
                  >
                    Contraseña
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      background: '#F5E7EB',
                      borderRadius: 999,
                      padding: '4px 14px 4px 16px',
                      minHeight: 50,
                    }}
                  >
                    <input
                      id="mob-login-pass"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Contraseña"
                      autoComplete="current-password"
                      style={{
                        flex: 1,
                        border: 'none',
                        outline: 'none',
                        background: 'transparent',
                        color: '#5A3D4D',
                        fontSize: '0.95rem',
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                      style={{ padding: 6, color: '#8A7380' }}
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right', marginTop: 8, marginBottom: 16 }}>
                <button
                  type="button"
                  onClick={() => {
                    setFormError('');
                    setForgotSent(false);
                    setMode('forgot');
                  }}
                  style={{
                    fontSize: '0.82rem',
                    color: '#EEE2D4',
                    textDecoration: 'underline',
                    textUnderlineOffset: 3,
                  }}
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  minHeight: 48,
                  borderRadius: 999,
                  background: 'linear-gradient(90deg, #C99AA9 0%, #E2C59B 100%)',
                  color: '#2A1D24',
                  fontWeight: 700,
                  fontSize: '1rem',
                  boxShadow: '0 8px 22px rgba(216, 188, 138, 0.28)',
                  marginBottom: 10,
                }}
              >
                Ingresar
              </button>

              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setMode('register');
                }}
                style={{
                  width: '100%',
                  minHeight: 46,
                  borderRadius: 999,
                  background: 'rgba(15, 15, 16, 0.55)',
                  border: '1.5px solid #D8BC8A',
                  color: '#FCFAF8',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                }}
              >
                Crear una cuenta
              </button>

              <div
                style={{
                  marginTop: 14,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontSize: '0.73rem',
                    color: '#D8BC8A',
                    width: '100%',
                    textAlign: 'center',
                  }}
                >
                  Entrada directa de prueba:
                </span>
                <button
                  type="button"
                  onClick={() => setActivePersona('student')}
                  style={{
                    fontSize: '0.76rem',
                    padding: '5px 12px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.08)',
                    color: '#EEE2D4',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  Valeria (Estudiante)
                </button>
                <button
                  type="button"
                  onClick={() => setActivePersona('guardian')}
                  style={{
                    fontSize: '0.76rem',
                    padding: '5px 12px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.08)',
                    color: '#EEE2D4',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  María (Representante)
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  margin: '18px 0 14px',
                }}
              >
                <span style={{ flex: 1, height: 1, background: 'rgba(238, 226, 212, 0.25)' }} />
                <span style={{ fontSize: '0.8rem', color: '#EEE2D4' }}>O continúa con</span>
                <span style={{ flex: 1, height: 1, background: 'rgba(238, 226, 212, 0.25)' }} />
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 20,
                  marginBottom: 8,
                }}
              >
                {SOCIAL_LINKS.map((net) => (
                  <a
                    key={net.name}
                    href={net.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ir al inicio de sesión de ${net.name}`}
                    onClick={() =>
                      pushToast(`Abriendo acceso oficial de ${net.name}.`, 'info')
                    }
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      border: '1.5px solid rgba(216, 188, 138, 0.72)',
                      background: 'rgba(255,255,255,0.03)',
                      color: '#D8BC8A',
                      fontWeight: 700,
                      fontSize: '1.05rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    {net.label}
                  </a>
                ))}
              </div>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} noValidate>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 14,
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setFormError('');
                    setMode('login');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    color: '#D8BC8A',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                  }}
                >
                  <ArrowLeft size={16} />
                  Volver
                </button>
                <span style={{ fontSize: '0.75rem', color: '#EEE2D4', opacity: 0.85 }}>
                  Borrador automático
                </span>
              </div>

              <h2
                style={{
                  color: '#FCFAF8',
                  fontSize: '1.3rem',
                  marginBottom: 12,
                  textAlign: 'center',
                }}
              >
                Crear cuenta en Glisangeli
              </h2>

              <div
                role="radiogroup"
                aria-label="Tipo de cuenta"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                {(['Estudiante', 'Representante'] as const).map((role) => {
                  const selected = reg.role === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => updateDraft('register', { role })}
                      style={{
                        padding: '11px 10px',
                        minHeight: 54,
                        borderRadius: 16,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 4,
                        background: selected
                          ? 'linear-gradient(135deg, rgba(201,154,169,0.34), rgba(216,188,138,0.28))'
                          : 'rgba(255,255,255,0.06)',
                        border: selected
                          ? '1.5px solid #D8BC8A'
                          : '1px solid rgba(255,255,255,0.14)',
                        color: '#FCFAF8',
                        fontWeight: selected ? 700 : 500,
                      }}
                    >
                      {role === 'Estudiante' ? <User size={18} /> : <Users size={18} />}
                      <span style={{ fontSize: '0.88rem' }}>{role}</span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  background: 'rgba(216, 188, 138, 0.14)',
                  border: '1px solid rgba(216, 188, 138, 0.45)',
                  borderRadius: 14,
                  padding: '10px 12px',
                  marginBottom: 14,
                  display: 'flex',
                  gap: 10,
                  alignItems: 'flex-start',
                }}
              >
                <ShieldCheck size={19} color="#D8BC8A" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: '0.8rem', color: '#F6F1EB', lineHeight: 1.4 }}>
                  <strong>Protección para menores:</strong> Si la bailarina es menor de edad, su
                  cuenta se vincula con la de su representante para recibir avisos, videos y
                  autorizaciones.
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                <div>
                  <label
                    htmlFor="reg-fullname"
                    style={{ display: 'block', fontSize: '0.77rem', color: '#EEE2D4', marginBottom: 4 }}
                  >
                    {reg.role === 'Representante'
                      ? 'Nombre completo de la representante'
                      : 'Nombre completo de la bailarina'}
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    value={reg.fullName}
                    onChange={(e) => updateDraft('register', { fullName: e.target.value })}
                    placeholder={
                      reg.role === 'Representante' ? 'Ej. María Ríos' : 'Ej. Valeria Mendoza'
                    }
                    style={{
                      width: '100%',
                      minHeight: 44,
                      borderRadius: 14,
                      border: 'none',
                      padding: '10px 14px',
                      background: '#FCFAF8',
                      color: '#5A3D4D',
                    }}
                  />
                </div>

                {reg.role === 'Representante' && (
                  <div>
                    <label
                      htmlFor="reg-student-name"
                      style={{
                        display: 'block',
                        fontSize: '0.77rem',
                        color: '#EEE2D4',
                        marginBottom: 4,
                      }}
                    >
                      Nombre de tu hija / representada
                    </label>
                    <input
                      id="reg-student-name"
                      type="text"
                      value={reg.studentName}
                      onChange={(e) => updateDraft('register', { studentName: e.target.value })}
                      placeholder="Ej. Isabella Ríos"
                      style={{
                        width: '100%',
                        minHeight: 44,
                        borderRadius: 14,
                        border: 'none',
                        padding: '10px 14px',
                        background: '#FCFAF8',
                        color: '#5A3D4D',
                      }}
                    />
                  </div>
                )}

                {reg.role === 'Estudiante' && (
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 9,
                      fontSize: '0.84rem',
                      color: '#EEE2D4',
                      cursor: 'pointer',
                      padding: '4px 2px',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={reg.isMinor}
                      onChange={(e) => updateDraft('register', { isMinor: e.target.checked })}
                      style={{ width: 18, height: 18, accentColor: '#C99AA9' }}
                    />
                    <span>Soy menor de edad (vincular a representante)</span>
                  </label>
                )}

                {reg.role === 'Estudiante' && reg.isMinor && (
                  <div>
                    <label
                      htmlFor="reg-guardian-email"
                      style={{
                        display: 'block',
                        fontSize: '0.77rem',
                        color: '#EEE2D4',
                        marginBottom: 4,
                      }}
                    >
                      Correo de tu representante (para vinculación)
                    </label>
                    <input
                      id="reg-guardian-email"
                      type="email"
                      value={reg.guardianEmail}
                      onChange={(e) => updateDraft('register', { guardianEmail: e.target.value })}
                      placeholder="mama.representante@correo.com"
                      style={{
                        width: '100%',
                        minHeight: 44,
                        borderRadius: 14,
                        border: 'none',
                        padding: '10px 14px',
                        background: '#F5E7EB',
                        color: '#5A3D4D',
                      }}
                    />
                  </div>
                )}

                <div>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.77rem',
                      color: '#EEE2D4',
                      marginBottom: 6,
                    }}
                  >
                    Grupo asignado
                  </span>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {ALL_GROUPS.map((g: GroupName) => {
                      const active = reg.group === g;
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => updateDraft('register', { group: g })}
                          style={{
                            padding: '6px 12px',
                            borderRadius: 999,
                            fontSize: '0.8rem',
                            fontWeight: active ? 700 : 500,
                            background: active ? '#D8BC8A' : 'rgba(255,255,255,0.08)',
                            color: active ? '#0F0F10' : '#EEE2D4',
                            border: '1px solid rgba(216,188,138,0.35)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          {active && <Check size={13} />}
                          {g}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    style={{ display: 'block', fontSize: '0.77rem', color: '#EEE2D4', marginBottom: 4 }}
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={reg.email}
                    onChange={(e) => updateDraft('register', { email: e.target.value })}
                    placeholder="tu.correo@ejemplo.com"
                    style={{
                      width: '100%',
                      minHeight: 44,
                      borderRadius: 14,
                      border: 'none',
                      padding: '10px 14px',
                      background: '#FCFAF8',
                      color: '#5A3D4D',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="reg-pass"
                    style={{ display: 'block', fontSize: '0.77rem', color: '#EEE2D4', marginBottom: 4 }}
                  >
                    Contraseña
                  </label>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      background: '#F5E7EB',
                      borderRadius: 14,
                      paddingRight: 10,
                    }}
                  >
                    <input
                      id="reg-pass"
                      type={showRegPassword ? 'text' : 'password'}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      style={{
                        flex: 1,
                        minHeight: 44,
                        border: 'none',
                        outline: 'none',
                        background: 'transparent',
                        padding: '10px 14px',
                        color: '#5A3D4D',
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegPassword((s) => !s)}
                      aria-label="Mostrar u ocultar contraseña"
                      style={{ color: '#8A7380', padding: 6 }}
                    >
                      {showRegPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    marginTop: 6,
                    width: '100%',
                    minHeight: 48,
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #C99AA9 0%, #E2C59B 100%)',
                    color: '#2A1D24',
                    fontWeight: 700,
                    fontSize: '0.98rem',
                  }}
                >
                  Crear cuenta y entrar
                </button>
              </div>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} noValidate>
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setMode('login');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: '#D8BC8A',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginBottom: 14,
                }}
              >
                <ArrowLeft size={16} />
                Volver al ingreso
              </button>

              <h2 style={{ color: '#FCFAF8', fontSize: '1.25rem', marginBottom: 8 }}>
                Recuperar tu contraseña
              </h2>
              <p style={{ color: '#EEE2D4', fontSize: '0.86rem', marginBottom: 14, opacity: 0.88 }}>
                Escribe tu correo y te enviaremos un acceso temporal para que no pierdas tus
                ensayos.
              </p>

              {forgotSent ? (
                <div
                  style={{
                    background: 'rgba(216, 188, 138, 0.16)',
                    border: '1px solid #D8BC8A',
                    borderRadius: 16,
                    padding: 16,
                    textAlign: 'center',
                  }}
                >
                  <MailCheck size={28} color="#D8BC8A" style={{ marginBottom: 8 }} />
                  <p style={{ fontSize: '0.92rem', color: '#FCFAF8', fontWeight: 600 }}>
                    Enlace enviado a {forgotEmail}
                  </p>
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="Tu correo registrado"
                    style={{
                      width: '100%',
                      minHeight: 46,
                      borderRadius: 999,
                      border: 'none',
                      padding: '10px 16px',
                      background: '#FCFAF8',
                      color: '#5A3D4D',
                      marginBottom: 12,
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      minHeight: 46,
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #C99AA9 0%, #E2C59B 100%)',
                      color: '#2A1D24',
                      fontWeight: 700,
                    }}
                  >
                    <Sparkles size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    Enviar enlace de recuperación
                  </button>
                </>
              )}
            </form>
          )}

          <div style={{ marginTop: 14, textAlign: 'center', pointerEvents: 'none' }}>
            <img
              src="/assets/images/ribbon-ballerina-transparent.png"
              onError={(e) => {
                e.currentTarget.src = '/assets/images/ribbon-ballerina.png';
              }}
              alt=""
              style={{ width: '88%', maxWidth: 280, height: 'auto', display: 'inline-block' }}
            />
          </div>
        </section>

        <div
          style={{
            marginTop: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: '0.75rem',
            color: 'rgba(238, 226, 212, 0.72)',
          }}
        >
          <button
            type="button"
            onClick={toggleHighContrast}
            style={{ color: highContrast ? '#D8BC8A' : 'inherit', textDecoration: 'underline' }}
          >
            {highContrast ? 'Luz alta: ON' : 'Modo luz alta'}
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={resetDemoData}
            style={{ color: 'inherit', textDecoration: 'underline' }}
          >
            Reiniciar datos demo
          </button>
        </div>
      </div>
    </main>
  );
};
