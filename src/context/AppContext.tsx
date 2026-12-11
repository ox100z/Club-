import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type {
  AiMessage,
  AiConversation,
  Enrollment,
  Profile,
  Program,
  Submission,
  ViewRole,
} from '../types'
import {
  initialAiMessages,
  mockEnrollments,
  mockMembers,
  mockPrograms,
  mockSubmissions,
} from '../data/mockData'

interface AppState {
  viewRole: ViewRole
  setViewRole: (r: ViewRole) => void
  profiles: Profile[]
  programs: Program[]
  enrollments: Enrollment[]
  submissions: Submission[]
  conversations: Record<string, AiConversation>
  currentMember: Profile
  currentAdmin: Profile
  addProgram: (p: Omit<Program, 'id' | 'created_at'>) => void
  updateProgram: (id: string, patch: Partial<Program>) => void
  deleteProgram: (id: string) => void
  addEnrollment: (programId: string) => void
  cancelEnrollment: (id: string) => void
  addSubmission: (s: Omit<Submission, 'id' | 'created_at' | 'updated_at' | 'feedback' | 'score' | 'status'>) => void
  updateSubmission: (id: string, patch: Partial<Submission>) => void
  deleteSubmission: (id: string) => void
  appendAiMessage: (userId: string, msg: AiMessage) => void
  registerGuest: (fullName: string, focus: string) => void
  toast: string | null
  showToast: (msg: string) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [viewRole, setViewRole] = useState<ViewRole>('visitor')
  const [profiles, setProfiles] = useState<Profile[]>(mockMembers)
  const [programs, setPrograms] = useState<Program[]>(mockPrograms)
  const [enrollments, setEnrollments] = useState<Enrollment[]>(mockEnrollments)
  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions)
  const [conversations, setConversations] = useState<Record<string, AiConversation>>({
    'u-member': {
      id: 'c-1',
      user_id: 'u-member',
      messages: initialAiMessages,
      updated_at: new Date().toISOString(),
    },
  })
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 3000)
  }, [])

  const addProgram = useCallback((p: Omit<Program, 'id' | 'created_at'>) => {
    setPrograms((prev) => [
      { ...p, id: `p-${Date.now()}`, created_at: new Date().toISOString() },
      ...prev,
    ])
  }, [])

  const updateProgram = useCallback((id: string, patch: Partial<Program>) => {
    setPrograms((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }, [])

  const deleteProgram = useCallback((id: string) => {
    setPrograms((prev) => prev.filter((p) => p.id !== id))
    setEnrollments((prev) => prev.filter((e) => e.program_id !== id))
  }, [])

  const addEnrollment = useCallback(
    (programId: string) => {
      setEnrollments((prev) => {
        if (prev.some((e) => e.user_id === 'u-member' && e.program_id === programId)) return prev
        return [
          ...prev,
          {
            id: `e-${Date.now()}`,
            user_id: 'u-member',
            program_id: programId,
            status: 'active',
            created_at: new Date().toISOString(),
          },
        ]
      })
    },
    []
  )

  const cancelEnrollment = useCallback((id: string) => {
    setEnrollments((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const addSubmission = useCallback(
    (s: Omit<Submission, 'id' | 'created_at' | 'updated_at' | 'feedback' | 'score' | 'status'>) => {
      setSubmissions((prev) => [
        {
          ...s,
          id: `s-${Date.now()}`,
          feedback: '',
          score: null,
          status: 'draft',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        ...prev,
      ])
    },
    []
  )

  const updateSubmission = useCallback((id: string, patch: Partial<Submission>) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, ...patch, updated_at: new Date().toISOString() } : s
      )
    )
  }, [])

  const deleteSubmission = useCallback((id: string) => {
    setSubmissions((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const appendAiMessage = useCallback((userId: string, msg: AiMessage) => {
    setConversations((prev) => {
      const existing = prev[userId]
      if (existing) {
        return {
          ...prev,
          [userId]: {
            ...existing,
            messages: [...existing.messages, msg],
            updated_at: new Date().toISOString(),
          },
        }
      }
      return {
        ...prev,
        [userId]: {
          id: `c-${Date.now()}`,
          user_id: userId,
          messages: [msg],
          updated_at: new Date().toISOString(),
        },
      }
    })
  }, [])

  const registerGuest = useCallback(
    (fullName: string, focus: string) => {
      const newProfile: Profile = {
        id: `u-${Date.now()}`,
        full_name: fullName,
        role: 'member',
        bio: '',
        writing_focus: focus,
        points: 0,
        avatar_url: '',
        created_at: new Date().toISOString(),
      }
      setProfiles((prev) => [...prev, newProfile])
    },
    []
  )

  const value = useMemo<AppState>(
    () => ({
      viewRole,
      setViewRole,
      profiles,
      programs,
      enrollments,
      submissions,
      conversations,
      currentMember: profiles[0],
      currentAdmin: mockMembers.find((m) => m.role === 'admin')!,
      addProgram,
      updateProgram,
      deleteProgram,
      addEnrollment,
      cancelEnrollment,
      addSubmission,
      updateSubmission,
      deleteSubmission,
      appendAiMessage,
      registerGuest,
      toast,
      showToast,
    }),
    [
      viewRole,
      profiles,
      programs,
      enrollments,
      submissions,
      conversations,
      addProgram,
      updateProgram,
      deleteProgram,
      addEnrollment,
      cancelEnrollment,
      addSubmission,
      updateSubmission,
      deleteSubmission,
      appendAiMessage,
      registerGuest,
      toast,
      showToast,
    ]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
