export type ProgramType = 'session' | 'workshop' | 'hackathon' | 'consultation'
export type ProgramStatus = 'draft' | 'published' | 'closed'
export type MemberRole = 'member' | 'admin'
export type ViewRole = 'visitor' | 'member' | 'admin'
export type SubmissionStatus = 'draft' | 'submitted' | 'reviewed'
export type EnrollmentStatus = 'active' | 'completed' | 'cancelled'

export interface Profile {
  id: string
  full_name: string
  role: MemberRole
  bio: string
  writing_focus: string
  points: number
  avatar_url: string
  created_at: string
}

export interface Program {
  id: string
  title: string
  type: ProgramType
  description: string
  date_time: string
  capacity: number
  instructor_name: string
  status: ProgramStatus
  created_at: string
}

export interface Enrollment {
  id: string
  user_id: string
  program_id: string
  status: EnrollmentStatus
  created_at: string
}

export interface Submission {
  id: string
  user_id: string
  program_id: string
  title: string
  content: string
  feedback: string
  score: number | null
  status: SubmissionStatus
  created_at: string
  updated_at: string
}

export interface AiMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface AiConversation {
  id: string
  user_id: string
  messages: AiMessage[]
  updated_at: string
}

export const programTypeLabels: Record<ProgramType, string> = {
  session: 'جلسة أسبوعية',
  workshop: 'ورشة تدريبية',
  hackathon: 'هاكاثون كتابة',
  consultation: 'استشارة فردية',
}

export const programTypeColors: Record<ProgramType, string> = {
  session: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',
  workshop: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  hackathon: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
  consultation: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
}

export const statusLabels: Record<ProgramStatus, string> = {
  draft: 'مسودة',
  published: 'منشور',
  closed: 'مغلق',
}

export const submissionStatusLabels: Record<SubmissionStatus, string> = {
  draft: 'مسودة',
  submitted: 'مُرسل للمراجعة',
  reviewed: 'تم التقييم',
}
