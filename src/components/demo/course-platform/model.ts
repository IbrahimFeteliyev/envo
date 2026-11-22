/** Data model of the course-management demo. Everything here is serializable. */

export type Role = "student" | "teacher" | "manager";
export type AttendanceStatus = "present" | "absent" | "late" | "excused";
export type ViewId =
  | "dashboard"
  | "schedule"
  | "attendance"
  | "exams"
  | "exam"
  | "results"
  | "result"
  | "assignments"
  | "assignment"
  | "students"
  | "student"
  | "groups"
  | "group"
  | "teachers"
  | "materials"
  | "notifications"
  | "profile";

export interface Route {
  view: ViewId;
  id?: string;
}

export type CourseId = "general" | "exam" | "business";
export type ExamType = "unit" | "progress" | "mock" | "speaking" | "writing" | "placement" | "final";
export type ExamStatus = "draft" | "scheduled" | "available" | "inProgress" | "completed";
export type MaterialType = "pdf" | "worksheet" | "audio" | "video" | "vocabulary";
export type QuestionCategory = "grammar" | "vocabulary" | "reading" | "practical" | "mixed";
export type OptionId = "A" | "B" | "C" | "D";

export interface Teacher {
  id: string;
  /** Number shown in the generic label ("Teacher 01"). */
  n: number;
  specialty: CourseId;
}

export interface Group {
  id: string;
  course: CourseId;
  level: string;
  cefr: string;
  teacherId: string;
  /** Weekdays, 0 = Sunday. */
  days: number[];
  time: string;
  room: string;
  start: string;
  end: string;
  capacity: number;
  status: "active" | "scheduled";
  progress: number;
}

export interface Student {
  id: string;
  n: number;
  groupId: string;
  enrolled: string;
  /** Fallback averages when no records exist. */
  attendance: number;
  average: number;
}

export interface Lesson {
  id: string;
  groupId: string;
  date: string;
  title: string;
  time: string;
}

export interface Exam {
  id: string;
  name: string;
  type: ExamType;
  groupId: string;
  date: string;
  time: string;
  duration: number;
  max: number;
  passing: number;
  status: ExamStatus;
  scoring: "percent" | "band";
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  score: number;
  status: "passed" | "failed" | "pending";
  components: Partial<Record<string, number>>;
  feedback?: string;
  response?: string;
  /** Online test only. */
  online?: {
    correct: number;
    incorrect: number;
    unanswered: number;
    elapsed: number;
    answers: Partial<Record<string, OptionId>>;
    auto: boolean;
    categories: Partial<Record<QuestionCategory, number>>;
  };
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  groupId: string;
  due: string;
  max: number;
}

export interface Submission {
  assignmentId: string;
  studentId: string;
  text: string;
  fileName?: string;
  date: string;
  score?: number;
  feedback?: string;
  status: "submitted" | "reviewed";
}

export interface Material {
  id: string;
  title: string;
  groupId: string;
  type: MaterialType;
  date: string;
  body: string;
}

export type NoticeKind =
  | "examReady"
  | "resultReady"
  | "newHomework"
  | "homeworkReviewed"
  | "submissionsWaiting"
  | "todayLesson"
  | "attendanceReminder"
  | "newSubmission"
  | "monthlyReport"
  | "newGroup"
  | "lowAttendance"
  | "examSubmitted";

export interface Notice {
  id: string;
  role: Role;
  kind: NoticeKind;
  params: Record<string, string | number>;
  /** Minutes before the anchor time; 0 = just now. */
  ago: number;
  read: boolean;
  target: Route;
}

export interface OnlineQuestion {
  id: string;
  n: number;
  text: string;
  options: { id: OptionId; text: string }[];
  correct: OptionId;
  category: QuestionCategory;
  passage?: boolean;
}

export interface OnlineTest {
  examId: string;
  name: string;
  durationMinutes: number;
  pointsPerQuestion: number;
  maximumScore: number;
  passingScore: number;
  passage: { title: string; text: string };
  questions: OnlineQuestion[];
}

export interface Attempt {
  startedAt: number;
  deadlineAt: number;
  current: number;
  answers: Partial<Record<string, OptionId>>;
  flags: string[];
}

/** Read-only catalog: rendered on the server and passed to the client app. */
export interface Catalog {
  today: string;
  me: { student: string; teacher: string };
  teachers: Teacher[];
  groups: Group[];
  students: Student[];
  lessons: Lesson[];
  materials: Material[];
  test: OnlineTest;
  trend: { month: number; score: number; attendance: number }[];
}

/** Mutable demo state (seeded on the server, changed and persisted on the client). */
export interface DemoState {
  attendance: Record<string, Partial<Record<string, AttendanceStatus>>>;
  exams: Exam[];
  results: ExamResult[];
  assignments: Assignment[];
  submissions: Submission[];
  notices: Notice[];
  attempt: Attempt | null;
}
