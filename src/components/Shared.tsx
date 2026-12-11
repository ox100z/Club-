import { Moon, Sun, ChevronDown, UserRound, ShieldCheck, Globe, LockKeyhole, LogIn, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { useContext } from 'react'
import { useApp } from '../context/AppContext'
import { ThemeContext } from '../context/ThemeContext'
import type { ViewRole } from '../types'

const roleOptions: { value: ViewRole; label: string; icon: typeof Globe }[] = [
  { value: 'visitor', label: 'زائر', icon: Globe },
  { value: 'member', label: 'عضو', icon: UserRound },
  { value: 'admin', label: 'مدير', icon: ShieldCheck },
]

export function RoleSwitcher() {
  const { viewRole, setViewRole, showToast } = useApp()
  const [open, setOpen] = useState(false)
  const current = roleOptions.find((r) => r.value === viewRole)!

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 px-3 py-2 text-sm font-semibold text-ink dark:text-paper transition-colors hover:border-brand/50"
      >
        <current.icon size={16} className="text-brand" />
        <span className="hidden sm:inline">تبديل العرض: {current.label}</span>
        <span className="sm:hidden">{current.label}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute left-0 mt-2 z-40 w-44 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl animate-scale-in overflow-hidden">
            {roleOptions.map((r) => (
              <button
                key={r.value}
                onClick={() => {
                  setViewRole(r.value)
                  setOpen(false)
                  showToast(`تم التبديل إلى عرض ${r.label}`)
                }}
                className={`flex w-full items-center gap-2 px-4 py-2.5 text-sm transition-colors ${
                  viewRole === r.value
                    ? 'bg-brand/10 text-brand font-semibold'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'
                }`}
              >
                <r.icon size={16} />
                {r.label}
                {viewRole === r.value && <span className="ms-auto">✓</span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { setViewRole, showToast } = useApp()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submit = () => {
    if (!email.trim() || !password.trim() || (mode === 'register' && !fullName.trim())) return
    setViewRole('member')
    showToast(mode === 'login' ? 'تم تسجيل الدخول في وضع المعاينة' : 'تم إنشاء حسابك في وضع المعاينة')
    onClose()
    setFullName('')
    setEmail('')
    setPassword('')
  }

  return (
    <Modal open={open} onClose={onClose} title={mode === 'login' ? 'تسجيل الدخول إلى المنصة' : 'إنشاء حساب جديد'}>
      <div className="space-y-4">
        <div className="rounded-xl bg-brand/5 dark:bg-brand/15 p-4 text-sm leading-[160%]">
          {mode === 'login' ? 'ادخل إلى مساحة الكتابة الخاصة بك وتابع برامجك ونصوصك.' : 'أنشئ حسابًا تجريبيًا وابدأ رحلتك مع نادي الكتابة.'}
        </div>
        {mode === 'register' && (
          <div>
            <label className="mb-1.5 block text-sm font-semibold">الاسم الكامل</label>
            <input className="input-field" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="مثال: سارة العتيبي" />
          </div>
        )}
        <div>
          <label className="mb-1.5 block text-sm font-semibold">البريد الإلكتروني</label>
          <input type="email" className="input-field" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold">كلمة المرور</label>
          <div className="relative">
            <LockKeyhole size={16} className="absolute right-3 top-3 text-slate-400" />
            <input type="password" className="input-field pr-10" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" />
          </div>
        </div>
        <button className="btn-primary w-full" disabled={!email.trim() || !password.trim() || (mode === 'register' && !fullName.trim())} onClick={submit}>
          {mode === 'login' ? <LogIn size={17} /> : <UserPlus size={17} />}
          {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء الحساب'}
        </button>
        <button className="w-full text-sm font-semibold text-brand hover:underline" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'ليس لديك حساب؟ أنشئ حسابًا' : 'لديك حساب؟ سجّل الدخول'}
        </button>
        <p className="text-center text-[11px] text-ink-soft dark:text-ink-soft-dark">هذه معاينة فورية للتجربة، ويمكن ربطها بالمصادقة الفعلية لاحقًا.</p>
      </div>
    </Modal>
  )
}

export function DarkModeToggle() {
  const { dark, toggle } = useContext(ThemeContext)
  return (
    <button
      onClick={toggle}
      aria-label="تبديل الوضع الداكن"
      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 p-2 text-ink dark:text-gold-soft transition-all hover:border-gold/50 hover:scale-105"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}

export function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div className="fixed bottom-6 right-1/2 translate-x-1/2 z-[100] animate-fade-up">
      <div className="rounded-xl bg-ink dark:bg-white text-white dark:text-ink px-5 py-3 shadow-2xl text-sm font-semibold">
        {toast}
      </div>
    </div>
  )
}

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative card-surface w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 shadow-2xl animate-scale-in">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:text-ink hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-xl leading-none"
            aria-label="إغلاق"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
