import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import { ThemeProvider } from './context/ThemeContext'
import { PlatformLayout, IsolatedLayout, HomeRoute } from './components/AppLayout'
import { MemberDashboard } from './components/MemberDashboard'
import { AdminDashboard } from './components/AdminDashboard'
import { AgentPage } from './components/AgentPage'
import { Toast } from './components/Shared'

function AboutRoute() {
  return (
    <div className="card-surface p-10 text-center">
      <h2 className="text-xl font-bold">عن المنصة</h2>
      <p className="text-ink-soft dark:text-ink-soft-dark mt-2 text-sm">
        منصة أذكار — بيئة إبداعية تجمع الكُتّاب، مع لوحات مخصّصة للأعضاء والمدراء ووكيل ذكي مرافق.
      </p>
    </div>
  )
}

function MemberOnlyRoute() {
  const { viewRole } = useApp()
  if (viewRole === 'admin') return <Navigate to="/admin" replace />
  return <MemberDashboard />
}

function AdminOnlyRoute() {
  const { viewRole } = useApp()
  if (viewRole === 'member') return <Navigate to="/dashboard" replace />
  return <AdminDashboard />
}

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<PlatformLayout />}>
              <Route path="/" element={<HomeRoute />} />
              <Route path="/ai" element={<AgentPage />} />
              <Route path="/about" element={<AboutRoute />} />
            </Route>
            <Route
              element={
                <IsolatedLayout role="member" title="مساحة الأعضاء" />
              }
            >
              <Route path="/dashboard" element={<MemberOnlyRoute />} />
            </Route>
            <Route
              element={
                <IsolatedLayout
                  role="admin"
                  title="مساحة الإدارة"
                  accent="bg-gold-light text-gold dark:bg-gold/20 dark:text-gold-soft"
                />
              }
            >
              <Route path="/admin" element={<AdminOnlyRoute />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Toast />
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  )
}
