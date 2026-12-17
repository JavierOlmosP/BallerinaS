export type GroupName = 'Copelia' | 'Giselle' | 'Esmeralda' | 'Adultas';

export type ActivePersona = 'login' | 'student' | 'guardian' | 'admin';

export type MobileTab = 'home' | 'calendar' | 'videos' | 'notices';

export type AdminSection =
  | 'panel'
  | 'activities'
  | 'notices'
  | 'videos'
  | 'students'
  | 'justifications';

export type ActivityType = 'Clase' | 'Ensayo' | 'Evento';

export interface Activity {
  id: string;
  title: string;
  type: ActivityType;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  room: string;
  groups: GroupName[];
  notes?: string;
  createdAt: string;
}

export interface Notice {
  id: string;
  title: string;
  message: string;
  groups: (GroupName | 'Todos')[];
  createdAt: string;
  author: string;
  category: 'Horario' | 'Vestuario' | 'Video' | 'General';
  readByIds: string[];
  linkedTab?: MobileTab;
}

export interface PracticeVideo {
  id: string;
  title: string;
  choreography: string;
  group: GroupName | 'Gala General';
  duration: string;
  coach: string;
  description: string;
  stepsSummary: string[];
  thumbnailVariant: 'giselle' | 'copelia' | 'gala' | 'esmeralda';
  baseViewsCount: number; // Conteo histórico del grupo antes de las acciones de la sesión demo
  totalTargetCount: number; // Ej. 12, 10, 40
  viewedByIds: string[];
  createdAt: string;
  dataSizeMb: number;
  lowDataSizeMb: number;
}

export interface StudentRecord {
  id: string;
  name: string;
  age: number;
  group: GroupName;
  accountType: 'Cuenta propia' | 'Representante';
  guardianName?: string;
  guardianEmail?: string;
  attendanceRate: number;
}

export type JustificationReason = 'Enfermedad' | 'Calamidad' | 'Otro';
export type JustificationStatus = 'Pendiente' | 'Aprobado' | 'Rechazado';

export interface Justification {
  id: string;
  studentId: string;
  studentName: string;
  group: GroupName;
  submittedBy: string; // ej. "Valeria Mendoza" o "María (Rep. de Isabella)"
  date: string;
  reason: JustificationReason;
  detail: string;
  attachmentName?: string;
  status: JustificationStatus;
  createdAt: string;
  reviewedAt?: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'warning';
  undoAction?: () => void;
  undoLabel?: string;
}

export interface AppDrafts {
  justification: {
    date: string;
    reason: JustificationReason;
    detail: string;
    attachmentName: string;
  };
  activity: {
    title: string;
    type: ActivityType;
    date: string;
    time: string;
    room: string;
    groups: GroupName[];
    notes: string;
  };
  notice: {
    title: string;
    message: string;
    category: Notice['category'];
    groups: (GroupName | 'Todos')[];
  };
  video: {
    title: string;
    choreography: string;
    group: GroupName | 'Gala General';
    duration: string;
    description: string;
  };
  register: {
    role: 'Estudiante' | 'Representante';
    fullName: string;
    studentName: string;
    isMinor: boolean;
    guardianEmail: string;
    group: GroupName;
    email: string;
  };
}
