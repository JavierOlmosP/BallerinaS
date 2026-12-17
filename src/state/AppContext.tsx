import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ALL_GROUPS,
  INITIAL_ACTIVITIES,
  INITIAL_DRAFTS,
  INITIAL_JUSTIFICATIONS,
  INITIAL_NOTICES,
  INITIAL_STUDENTS,
  INITIAL_VIDEOS,
} from '../data/mockData';
import {
  ActivePersona,
  Activity,
  AdminSection,
  AppDrafts,
  GroupName,
  Justification,
  JustificationReason,
  JustificationStatus,
  MobileTab,
  Notice,
  PracticeVideo,
  StudentRecord,
  ToastMessage,
} from '../types';

const STORAGE_KEY = 'ballerinas_glisangeli_state_v1';

interface PersistedState {
  activePersona: ActivePersona;
  mobileTab: MobileTab;
  adminSection: AdminSection;
  selectedCalendarDay: string;
  dataSaver: boolean;
  highContrast: boolean;
  activeStudentId: string;
  guardianStudentId: string;
  guardianName: string;
  activities: Activity[];
  notices: Notice[];
  videos: PracticeVideo[];
  students: StudentRecord[];
  justifications: Justification[];
  drafts: AppDrafts;
}

const DEFAULT_STATE: PersistedState = {
  activePersona: 'login',
  mobileTab: 'home',
  adminSection: 'panel',
  selectedCalendarDay: '2026-12-09',
  dataSaver: false,
  highContrast: false,
  activeStudentId: 'stu-valeria',
  guardianStudentId: 'stu-isabella',
  guardianName: 'María',
  activities: INITIAL_ACTIVITIES,
  notices: INITIAL_NOTICES,
  videos: INITIAL_VIDEOS,
  students: INITIAL_STUDENTS,
  justifications: INITIAL_JUSTIFICATIONS,
  drafts: INITIAL_DRAFTS,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      drafts: {
        ...INITIAL_DRAFTS,
        ...(parsed.drafts ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface AppContextValue extends PersistedState {
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (
    text: string,
    tone?: ToastMessage['tone'],
    undoAction?: () => void,
    undoLabel?: string
  ) => void;
  setActivePersona: (persona: ActivePersona) => void;
  setMobileTab: (tab: MobileTab) => void;
  setAdminSection: (section: AdminSection) => void;
  setSelectedCalendarDay: (date: string) => void;
  setActiveStudentId: (studentId: string) => void;
  toggleDataSaver: () => void;
  toggleHighContrast: () => void;
  updateDraft: <K extends keyof AppDrafts>(key: K, patch: Partial<AppDrafts[K]>) => void;
  resetDraft: <K extends keyof AppDrafts>(key: K) => void;
  markVideoViewed: (videoId: string, studentId: string) => void;
  toggleVideoViewed: (videoId: string, studentId: string) => void;
  markNoticeRead: (noticeId: string, studentId: string) => void;
  toggleNoticeRead: (noticeId: string, studentId: string) => void;
  markAllNoticesRead: (studentId: string, group: GroupName) => void;
  submitJustification: (payload: {
    studentId: string;
    studentName: string;
    group: GroupName;
    submittedBy: string;
    date: string;
    reason: JustificationReason;
    detail: string;
    attachmentName?: string;
  }) => void;
  updateJustificationStatus: (id: string, status: JustificationStatus) => void;
  createActivity: (payload: {
    title: string;
    type: Activity['type'];
    date: string;
    time: string;
    room: string;
    groups: GroupName[];
    notes?: string;
    alsoNotify: boolean;
  }) => void;
  deleteActivity: (id: string) => void;
  createNotice: (payload: {
    title: string;
    message: string;
    category: Notice['category'];
    groups: (GroupName | 'Todos')[];
  }) => void;
  deleteNotice: (id: string) => void;
  createVideo: (payload: {
    title: string;
    choreography: string;
    group: GroupName | 'Gala General';
    duration: string;
    description: string;
  }) => void;
  registerAccount: (payload: {
    role: 'Estudiante' | 'Representante';
    fullName: string;
    studentName?: string;
    isMinor: boolean;
    guardianEmail?: string;
    group: GroupName;
  }) => void;
  addStudentManual: (payload: {
    name: string;
    age: number;
    group: GroupName;
    accountType: 'Cuenta propia' | 'Representante';
    guardianName?: string;
  }) => void;
  logoutSecure: (clearSharedDevice: boolean) => void;
  resetDemoData: () => void;
  currentMobileStudent: StudentRecord;
  isNoticeVisibleForGroup: (notice: Notice, group: GroupName) => boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Silencio seguro si localStorage está restringido
    }
  }, [state]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const pushToast = (
    text: string,
    tone: ToastMessage['tone'] = 'success',
    undoAction?: () => void,
    undoLabel = 'Deshacer'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone, undoAction, undoLabel }]);
    window.setTimeout(() => {
      dismissToast(id);
    }, 5200);
  };

  const setActivePersona = (activePersona: ActivePersona) =>
    setState((prev) => ({ ...prev, activePersona }));

  const setMobileTab = (mobileTab: MobileTab) =>
    setState((prev) => ({ ...prev, mobileTab }));

  const setAdminSection = (adminSection: AdminSection) =>
    setState((prev) => ({ ...prev, adminSection }));

  const setSelectedCalendarDay = (selectedCalendarDay: string) =>
    setState((prev) => ({ ...prev, selectedCalendarDay }));

  const setActiveStudentId = (activeStudentId: string) =>
    setState((prev) => ({ ...prev, activeStudentId }));

  const toggleDataSaver = () => {
    setState((prev) => {
      const next = !prev.dataSaver;
      pushToast(
        next
          ? 'Ahorro de datos activado · Se evita carga pesada en red móvil.'
          : 'Ahorro de datos desactivado · Calidad estándar disponible.',
        'info'
      );
      return { ...prev, dataSaver: next };
    });
  };

  const toggleHighContrast = () => {
    setState((prev) => {
      const next = !prev.highContrast;
      pushToast(
        next
          ? 'Contraste reforzado activado para luz intensa o escenario.'
          : 'Contraste cálido estándar restaurado.',
        'info'
      );
      return { ...prev, highContrast: next };
    });
  };

  const updateDraft = <K extends keyof AppDrafts>(key: K, patch: Partial<AppDrafts[K]>) => {
    setState((prev) => ({
      ...prev,
      drafts: {
        ...prev.drafts,
        [key]: {
          ...prev.drafts[key],
          ...patch,
        },
      },
    }));
  };

  const resetDraft = <K extends keyof AppDrafts>(key: K) => {
    setState((prev) => ({
      ...prev,
      drafts: {
        ...prev.drafts,
        [key]: INITIAL_DRAFTS[key],
      },
    }));
  };

  const markVideoViewed = (videoId: string, studentId: string) => {
    setState((prev) => {
      let changed = false;
      const videos = prev.videos.map((v) => {
        if (v.id === videoId && !v.viewedByIds.includes(studentId)) {
          changed = true;
          return {
            ...v,
            viewedByIds: [...v.viewedByIds, studentId],
            baseViewsCount: Math.min(v.totalTargetCount, v.baseViewsCount + 1),
          };
        }
        return v;
      });
      if (!changed) return prev;
      return { ...prev, videos };
    });
  };

  const toggleVideoViewed = (videoId: string, studentId: string) => {
    setState((prev) => {
      const videos = prev.videos.map((v) => {
        if (v.id !== videoId) return v;
        const already = v.viewedByIds.includes(studentId);
        return {
          ...v,
          viewedByIds: already
            ? v.viewedByIds.filter((id) => id !== studentId)
            : [...v.viewedByIds, studentId],
          baseViewsCount: already
            ? Math.max(0, v.baseViewsCount - 1)
            : Math.min(v.totalTargetCount, v.baseViewsCount + 1),
        };
      });
      return { ...prev, videos };
    });
  };

  const markNoticeRead = (noticeId: string, studentId: string) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) =>
        n.id === noticeId && !n.readByIds.includes(studentId)
          ? { ...n, readByIds: [...n.readByIds, studentId] }
          : n
      ),
    }));
  };

  const toggleNoticeRead = (noticeId: string, studentId: string) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) => {
        if (n.id !== noticeId) return n;
        const already = n.readByIds.includes(studentId);
        return {
          ...n,
          readByIds: already
            ? n.readByIds.filter((id) => id !== studentId)
            : [...n.readByIds, studentId],
        };
      }),
    }));
  };

  const isNoticeVisibleForGroup = (notice: Notice, group: GroupName) =>
    notice.groups.includes('Todos') || notice.groups.includes(group);

  const markAllNoticesRead = (studentId: string, group: GroupName) => {
    setState((prev) => ({
      ...prev,
      notices: prev.notices.map((n) =>
        isNoticeVisibleForGroup(n, group) && !n.readByIds.includes(studentId)
          ? { ...n, readByIds: [...n.readByIds, studentId] }
          : n
      ),
    }));
    pushToast('Todos tus avisos quedaron marcados como leídos.', 'success');
  };

  const submitJustification: AppContextValue['submitJustification'] = (payload) => {
    const newItem: Justification = {
      id: `just-${Date.now()}`,
      studentId: payload.studentId,
      studentName: payload.studentName,
      group: payload.group,
      submittedBy: payload.submittedBy,
      date: payload.date,
      reason: payload.reason,
      detail: payload.detail.trim() || `Ausencia por ${payload.reason.toLowerCase()}.`,
      attachmentName: payload.attachmentName || undefined,
      status: 'Pendiente',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      justifications: [newItem, ...prev.justifications],
      drafts: {
        ...prev.drafts,
        justification: INITIAL_DRAFTS.justification,
      },
    }));
    pushToast('Justificativo enviado a la maestra Mercedes.', 'success', () => {
      setState((prev) => ({
        ...prev,
        justifications: prev.justifications.filter((j) => j.id !== newItem.id),
      }));
    }, 'Retirar');
  };

  const updateJustificationStatus = (id: string, status: JustificationStatus) => {
    const target = state.justifications.find((j) => j.id === id);
    if (!target) return;
    const prevStatus = target.status;

    setState((prev) => ({
      ...prev,
      justifications: prev.justifications.map((j) =>
        j.id === id
          ? {
              ...j,
              status,
              reviewedAt: status === 'Pendiente' ? undefined : new Date().toISOString(),
            }
          : j
      ),
    }));

    const label =
      status === 'Aprobado'
        ? `Justificativo de ${target.studentName} aprobado.`
        : status === 'Rechazado'
          ? `Justificativo de ${target.studentName} marcado como no aprobado.`
          : `Justificativo de ${target.studentName} devuelto a pendiente.`;

    pushToast(label, status === 'Rechazado' ? 'warning' : 'success', () => {
      setState((prev) => ({
        ...prev,
        justifications: prev.justifications.map((j) =>
          j.id === id ? { ...j, status: prevStatus } : j
        ),
      }));
    });
  };

  const createActivity: AppContextValue['createActivity'] = (payload) => {
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      title: payload.title.trim(),
      type: payload.type,
      date: payload.date,
      time: payload.time,
      room: payload.room.trim() || 'Sala principal',
      groups: payload.groups.length ? payload.groups : ['Giselle'],
      notes: payload.notes?.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    const autoNotice: Notice | null = payload.alsoNotify
      ? {
          id: `not-act-${Date.now()}`,
          title: `Nueva actividad: ${newActivity.title}`,
          message: `${newActivity.type} programada para el ${newActivity.date} a las ${newActivity.time} en ${newActivity.room}. ${
            newActivity.notes ? newActivity.notes : ''
          }`.trim(),
          groups:
            newActivity.groups.length === ALL_GROUPS.length ? ['Todos'] : newActivity.groups,
          createdAt: new Date().toISOString(),
          author: 'Mercedes · Dirección',
          category: 'Horario',
          readByIds: [],
          linkedTab: 'calendar',
        }
      : null;

    setState((prev) => ({
      ...prev,
      activities: [newActivity, ...prev.activities].sort((a, b) =>
        `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
      ),
      notices: autoNotice ? [autoNotice, ...prev.notices] : prev.notices,
      drafts: {
        ...prev.drafts,
        activity: INITIAL_DRAFTS.activity,
      },
    }));

    pushToast(
      payload.alsoNotify
        ? 'Actividad guardada y aviso enviado a los grupos.'
        : 'Actividad guardada en el calendario.',
      'success',
      () => {
        setState((prev) => ({
          ...prev,
          activities: prev.activities.filter((a) => a.id !== newActivity.id),
          notices: autoNotice
            ? prev.notices.filter((n) => n.id !== autoNotice.id)
            : prev.notices,
        }));
      }
    );
  };

  const deleteActivity = (id: string) => {
    const removed = state.activities.find((a) => a.id === id);
    if (!removed) return;
    setState((prev) => ({
      ...prev,
      activities: prev.activities.filter((a) => a.id !== id),
    }));
    pushToast(`"${removed.title}" fue retirada del calendario.`, 'info', () => {
      setState((prev) => ({
        ...prev,
        activities: [...prev.activities, removed].sort((a, b) =>
          `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
        ),
      }));
    });
  };

  const createNotice: AppContextValue['createNotice'] = (payload) => {
    const newNotice: Notice = {
      id: `not-${Date.now()}`,
      title: payload.title.trim(),
      message: payload.message.trim(),
      category: payload.category,
      groups: payload.groups.length ? payload.groups : ['Todos'],
      createdAt: new Date().toISOString(),
      author: 'Mercedes · Dirección',
      readByIds: [],
    };
    setState((prev) => ({
      ...prev,
      notices: [newNotice, ...prev.notices],
      drafts: {
        ...prev.drafts,
        notice: INITIAL_DRAFTS.notice,
      },
    }));
    pushToast('Comunicado publicado para los grupos seleccionados.', 'success', () => {
      setState((prev) => ({
        ...prev,
        notices: prev.notices.filter((n) => n.id !== newNotice.id),
      }));
    });
  };

  const deleteNotice = (id: string) => {
    const removed = state.notices.find((n) => n.id === id);
    if (!removed) return;
    setState((prev) => ({
      ...prev,
      notices: prev.notices.filter((n) => n.id !== id),
    }));
    pushToast('Comunicado archivado.', 'info', () => {
      setState((prev) => ({ ...prev, notices: [removed, ...prev.notices] }));
    });
  };

  const createVideo: AppContextValue['createVideo'] = (payload) => {
    const audienceMap: Record<GroupName | 'Gala General', number> = {
      Copelia: 10,
      Giselle: 12,
      Esmeralda: 9,
      Adultas: 9,
      'Gala General': 40,
    };
    const variantMap: Record<
      GroupName | 'Gala General',
      PracticeVideo['thumbnailVariant']
    > = {
      Copelia: 'copelia',
      Giselle: 'giselle',
      Esmeralda: 'esmeralda',
      Adultas: 'giselle',
      'Gala General': 'gala',
    };

    const newVideo: PracticeVideo = {
      id: `vid-${Date.now()}`,
      title: payload.title.trim(),
      choreography: payload.choreography.trim() || 'Práctica de repertorio',
      group: payload.group,
      duration: payload.duration.trim() || '03:30',
      coach: 'Maestra Mercedes',
      description:
        payload.description.trim() ||
        'Video de repaso optimizado para consulta móvil con ahorro de datos.',
      stepsSummary: [
        '00:00 – 01:10 · Marcación inicial y postura',
        '01:11 – 02:30 · Secuencia musical principal',
        '02:31 – Final · Cierre y respiración',
      ],
      thumbnailVariant: variantMap[payload.group],
      baseViewsCount: 0,
      totalTargetCount: audienceMap[payload.group],
      viewedByIds: [],
      createdAt: new Date().toISOString(),
      dataSizeMb: 32,
      lowDataSizeMb: 5,
    };

    const noticeForVideo: Notice = {
      id: `not-vid-${Date.now()}`,
      title: `Nuevo video disponible: ${newVideo.title}`,
      message: `Ya puedes practicar "${newVideo.title}" (${newVideo.duration}) en la sección Videos.`,
      groups: newVideo.group === 'Gala General' ? ['Todos'] : [newVideo.group],
      createdAt: new Date().toISOString(),
      author: 'Mercedes · Dirección',
      category: 'Video',
      readByIds: [],
      linkedTab: 'videos',
    };

    setState((prev) => ({
      ...prev,
      videos: [newVideo, ...prev.videos],
      notices: [noticeForVideo, ...prev.notices],
      drafts: {
        ...prev.drafts,
        video: INITIAL_DRAFTS.video,
      },
    }));

    pushToast(`Video "${newVideo.title}" publicado y notificado.`, 'success');
  };

  const registerAccount: AppContextValue['registerAccount'] = (payload) => {
    const newId = `stu-${Date.now()}`;
    const isRep = payload.role === 'Representante';
    const studentName = isRep
      ? payload.studentName?.trim() || 'Nueva bailarina'
      : payload.fullName.trim();

    const newStudent: StudentRecord = {
      id: newId,
      name: studentName,
      age: isRep ? 8 : payload.isMinor ? 14 : 22,
      group: payload.group,
      accountType: isRep || payload.isMinor ? 'Representante' : 'Cuenta propia',
      guardianName: isRep
        ? payload.fullName.trim()
        : payload.isMinor
          ? 'Representante por confirmar'
          : undefined,
      guardianEmail: payload.guardianEmail?.trim() || undefined,
      attendanceRate: 100,
    };

    setState((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
      activePersona: isRep ? 'guardian' : 'student',
      activeStudentId: isRep ? prev.activeStudentId : newId,
      guardianStudentId: isRep ? newId : prev.guardianStudentId,
      guardianName: isRep ? payload.fullName.trim() : prev.guardianName,
      mobileTab: 'home',
      drafts: {
        ...prev.drafts,
        register: INITIAL_DRAFTS.register,
      },
    }));

    pushToast(
      isRep
        ? `Bienvenida, ${payload.fullName.trim()}. Cuenta vinculada a ${studentName}.`
        : `¡Bienvenida a Glisangeli, ${studentName}!`,
      'success'
    );
  };

  const addStudentManual: AppContextValue['addStudentManual'] = (payload) => {
    const newStudent: StudentRecord = {
      id: `stu-${Date.now()}`,
      name: payload.name.trim(),
      age: payload.age,
      group: payload.group,
      accountType: payload.accountType,
      guardianName:
        payload.accountType === 'Representante'
          ? payload.guardianName?.trim() || 'Representante'
          : undefined,
      attendanceRate: 100,
    };
    setState((prev) => ({
      ...prev,
      students: [newStudent, ...prev.students],
    }));
    pushToast(`${newStudent.name} fue agregada al grupo ${newStudent.group}.`, 'success');
  };

  const logoutSecure = (clearSharedDevice: boolean) => {
    if (clearSharedDevice) {
      setState((prev) => ({
        ...prev,
        activePersona: 'login',
        mobileTab: 'home',
        drafts: INITIAL_DRAFTS,
        dataSaver: false,
      }));
      pushToast(
        'Sesión cerrada y borradores locales limpiados para proteger tu privacidad.',
        'info'
      );
    } else {
      setState((prev) => ({
        ...prev,
        activePersona: 'login',
      }));
      pushToast('Sesión cerrada correctamente.', 'info');
    }
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    pushToast('Datos de demostración restaurados al estado inicial.', 'info');
  };

  const currentMobileStudent =
    state.activePersona === 'guardian'
      ? state.students.find((s) => s.id === state.guardianStudentId) ?? state.students[1]
      : state.students.find((s) => s.id === state.activeStudentId) ?? state.students[0];

  return (
    <AppContext.Provider
      value={{
        ...state,
        toasts,
        dismissToast,
        pushToast,
        setActivePersona,
        setMobileTab,
        setAdminSection,
        setSelectedCalendarDay,
        setActiveStudentId,
        toggleDataSaver,
        toggleHighContrast,
        updateDraft,
        resetDraft,
        markVideoViewed,
        toggleVideoViewed,
        markNoticeRead,
        toggleNoticeRead,
        markAllNoticesRead,
        submitJustification,
        updateJustificationStatus,
        createActivity,
        deleteActivity,
        createNotice,
        deleteNotice,
        createVideo,
        registerAccount,
        addStudentManual,
        logoutSecure,
        resetDemoData,
        currentMobileStudent,
        isNoticeVisibleForGroup,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp debe usarse dentro de AppProvider');
  }
  return ctx;
}
