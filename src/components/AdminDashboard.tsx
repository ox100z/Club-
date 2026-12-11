import { useState } from 'react'
import {
  Users,
  GraduationCap,
  FileEdit,
  Clock,
  Plus,
  Pencil,
  Trash2,
  Star,
  CheckCircle2,
  BarChart3,
  Eye,
  EyeOff,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { useApp } from '../context/AppContext'
import { Modal } from './Shared'
import { programTypeLabels, statusLabels, submissionStatusLabels, programTypeColors } from '../types'
import type { Program, ProgramType, ProgramStatus } from '../types'

const CHART_COLORS = ['#0f766e', '#d97706', '#e11d48', '#0284c7']

function kpis(programs: Program[], memberCount: number, enrollmentCount: number, submissionCount: number) {
  const consults = programs.filter((p) => p.type === 'consultation' && p.status === 'published').length
  return [
    { icon: Users, label: 'إجمالي الأعضاء', value: memberCount, color: 'text-brand' },
    { icon: GraduationCap, label: 'التسجيلات النشطة', value: enrollmentCount, color: 'text-sky-600' },
    { icon: FileEdit, label: 'مساهمات الهاكاثون', value: submissionCount, color: 'text-gold' },
    { icon: Clock, label: 'ساعات الاستشارة', value: consults, color: 'text-rose-500' },
  ]
}

const emptyForm: Omit<Program, 'id' | 'created_at'> = {
  title: '',
  type: 'session',
  description: '',
  date_time: new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 16),
  capacity: 20,
  instructor_name: '',
  status: 'published',
}

function ProgramForm({
  open,
  onClose,
  editing,
}: {
  open: boolean
  onClose: () => void
  editing: Program | null
}) {
  const { addProgram, updateProgram, showToast } = useApp()
  const [form, setForm] = useState(editing ? { ...editing } : { ...emptyForm })

  const set = (k: keyof typeof form, v: string | number) =>
    setForm((f) => ({ ...f, [k]: v }))

  const save = () => {
    if (!form.title.trim() || !form.instructor_name.trim()) return
    const payload = {
      ...form,
      date_time: new Date(form.date_time).toISOString(),
    }
    if (editing) {
      updateProgram(editing.id, payload)
      showToast('تم تحديث البرنامج')
    } else {
      addProgram(payload)
      showToast('تم إنشاء البرنامج')
    }
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={editing ? 'تعديل برنامج' : 'إضافة برنامج جديد'}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5">عنوان البرنامج</label>
          <input
            className="input-field"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="مثال: ورشة الكتابة الإبداعية"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold mb-1.5">النوع</label>
            <select
              className="input-field"
              value={form.type}
              onChange={(e) => set('type', e.target.value as ProgramType)}
            >
              {(Object.keys(programTypeLabels) as ProgramType[]).map((t) => (
                <option key={t} value={t}>
                  {programTypeLabels[t]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">الحالة</label>
            <select
              className="input-field"
              value={form.status}
              onChange={(e) => set('status', e.target.value as ProgramStatus)}
            >
              {(Object.keys(statusLabels) as ProgramStatus[]).map((s) => (
                <option key={s} value={s}>
                  {statusLabels[s]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold mb-1.5">التاريخ والوقت</label>
            <input
              type="datetime-local"
              className="input-field"
              value={form.date_time.slice(0, 16)}
              onChange={(e) => set('date_time', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">السعة</label>
            <input
              type="number"
              min={1}
              className="input-field"
              value={form.capacity}
              onChange={(e) => set('capacity', Number(e.target.value))}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">اسم المدرب</label>
          <input
            className="input-field"
            value={form.instructor_name}
            onChange={(e) => set('instructor_name', e.target.value)}
            placeholder="مثال: د. خالد الشمري"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">الوصف</label>
          <textarea
            className="input-field min-h-[90px]"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder="وصف مختصر للبرنامج..."
          />
        </div>
        <button
          className="btn-primary w-full"
          disabled={!form.title.trim() || !form.instructor_name.trim()}
          onClick={save}
        >
          {editing ? 'حفظ التعديلات' : 'إنشاء البرنامج'}
        </button>
      </div>
    </Modal>
  )
}

export function AdminDashboard() {
  const { profiles, programs, enrollments, submissions, updateProgram, deleteProgram, updateSubmission, showToast } =
    useApp()
  const [tab, setTab] = useState<'analytics' | 'programs' | 'members'>('analytics')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Program | null>(null)
  const [reviewing, setReviewing] = useState<string | null>(null)
  const [reviewScore, setReviewScore] = useState(80)
  const [reviewFeedback, setReviewFeedback] = useState('')

  const memberCount = profiles.length
  const activeEnrollments = enrollments.filter((e) => e.status === 'active').length
  const hackSubs = submissions.filter(
    (s) => programs.find((p) => p.id === s.program_id)?.type === 'hackathon'
  ).length

  const typeChartData = (Object.keys(programTypeLabels) as ProgramType[]).map((t) => ({
    name: programTypeLabels[t],
    value: programs.filter((p) => p.type === t).length,
  }))

  const enrollmentChartData = programs.slice(0, 5).map((p) => ({
    name: p.title.length > 18 ? p.title.slice(0, 18) + '…' : p.title,
    التسجيلات: enrollments.filter((e) => e.program_id === p.id).length,
  }))

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {(
          [
            { key: 'analytics', label: 'التحليلات', icon: BarChart3 },
            { key: 'programs', label: 'إدارة البرامج', icon: GraduationCap },
            { key: 'members', label: 'الأعضاء والمراجعة', icon: Users },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
              tab === t.key
                ? 'bg-brand text-white shadow-md shadow-teal-600/20'
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand/40'
            }`}
          >
            <t.icon size={16} />
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'analytics' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis(programs, memberCount, activeEnrollments, hackSubs).map((k) => (
              <div key={k.label} className="card-surface p-5">
                <k.icon size={22} className={k.color} />
                <div className="text-2xl font-bold mt-2">{k.value}</div>
                <div className="text-xs text-ink-soft dark:text-ink-soft-dark mt-0.5">{k.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card-surface p-5">
              <h3 className="font-bold mb-4">التسجيلات حسب البرنامج</h3>
              <div dir="ltr" className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={enrollmentChartData}>
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 10, fontFamily: 'inherit' }}
                      interval={0}
                      angle={-20}
                      textAnchor="end"
                      height={60}
                    />
                    <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                    <Tooltip contentStyle={{ fontFamily: 'inherit', borderRadius: 12 }} />
                    <Bar dataKey="التسجيلات" fill="#0f766e" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card-surface p-5">
              <h3 className="font-bold mb-4">توزيع البرامج حسب النوع</h3>
              <div dir="ltr" className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={typeChartData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                    >
                      {typeChartData.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontFamily: 'inherit', borderRadius: 12 }} />
                    <Legend
                      verticalAlign="bottom"
                      formatter={(v) => <span style={{ fontFamily: 'inherit', fontSize: 12 }}>{v}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'programs' && (
        <div className="animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">برامج وأنشطة المنصة ({programs.length})</h3>
            <button
              className="btn-primary px-4 py-2 text-sm"
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <Plus size={16} />
              برنامج جديد
            </button>
          </div>

          <div className="card-surface overflow-x-auto">
            <table className="w-full text-sm min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-ink-soft dark:text-ink-soft-dark text-xs">
                  <th className="text-right p-4 font-semibold">العنوان</th>
                  <th className="text-right p-4 font-semibold">النوع</th>
                  <th className="text-right p-4 font-semibold">التاريخ</th>
                  <th className="text-right p-4 font-semibold">المدرب</th>
                  <th className="text-right p-4 font-semibold">السعة</th>
                  <th className="text-right p-4 font-semibold">الحالة</th>
                  <th className="text-right p-4 font-semibold">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="p-4 font-semibold max-w-[240px]">{p.title}</td>
                    <td className="p-4">
                      <span className={`badge ${programTypeColors[p.type]}`}>
                        {programTypeLabels[p.type]}
                      </span>
                    </td>
                    <td className="p-4 text-xs">
                      {new Date(p.date_time).toLocaleDateString('ar-SA-u-nu-latn', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </td>
                    <td className="p-4 text-xs">{p.instructor_name}</td>
                    <td className="p-4 text-xs">
                      {enrollments.filter((e) => e.program_id === p.id).length}/{p.capacity}
                    </td>
                    <td className="p-4">
                      <span
                        className={`badge ${
                          p.status === 'published'
                            ? 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300'
                            : p.status === 'draft'
                              ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                              : 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                        }`}
                      >
                        {statusLabels[p.status]}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        <button
                          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                          title={p.status === 'published' ? 'إلغاء النشر' : 'نشر'}
                          onClick={() => {
                            updateProgram(p.id, {
                              status: p.status === 'published' ? 'draft' : 'published',
                            })
                            showToast(
                              p.status === 'published' ? 'تم إلغاء النشر' : 'تم نشر البرنامج'
                            )
                          }}
                        >
                          {p.status === 'published' ? <EyeOff size={15} /> : <Eye size={15} />}
                        </button>
                        <button
                          className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                          title="تعديل"
                          onClick={() => {
                            setEditing(p)
                            setFormOpen(true)
                          }}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          className="rounded-lg p-2 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-900/20 transition-colors"
                          title="حذف"
                          onClick={() => {
                            deleteProgram(p.id)
                            showToast('تم حذف البرنامج')
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'members' && (
        <div className="grid lg:grid-cols-2 gap-6 animate-fade-in">
          {/* Members */}
          <div className="card-surface p-5">
            <h3 className="font-bold mb-4">الأعضاء المسجلون ({profiles.length})</h3>
            <div className="space-y-3">
              {profiles.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 p-3.5"
                >
                  <div className="w-10 h-10 rounded-full bg-brand/15 text-brand flex items-center justify-center font-bold shrink-0">
                    {m.full_name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm truncate">{m.full_name}</h4>
                      {m.role === 'admin' && (
                        <span className="badge bg-gold-light text-gold dark:bg-gold/20 dark:text-gold-soft">
                          مدير
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-ink-soft dark:text-ink-soft-dark truncate">
                      {m.writing_focus} · {m.points} نقطة
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submissions review */}
          <div className="card-surface p-5">
            <h3 className="font-bold mb-4">مراجعة النصوص المسلّمة</h3>
            <div className="space-y-3">
              {submissions.map((s) => {
                const author = profiles.find((p) => p.id === s.user_id)
                return (
                  <div
                    key={s.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 p-4"
                  >
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <h4 className="font-bold text-sm">{s.title}</h4>
                        <p className="text-xs text-ink-soft dark:text-ink-soft-dark mt-0.5">
                          {author?.full_name} · {submissionStatusLabels[s.status]}
                          {s.score !== null && ` · ${s.score}/100`}
                        </p>
                      </div>
                      {s.status === 'submitted' && (
                        <button
                          className="btn-primary px-3 py-1.5 text-xs"
                          onClick={() => {
                            setReviewing(s.id)
                            setReviewScore(80)
                            setReviewFeedback('')
                          }}
                        >
                          <CheckCircle2 size={14} />
                          مراجعة وتقييم
                        </button>
                      )}
                    </div>
                    {s.status === 'reviewed' && s.feedback && (
                      <p className="mt-2 rounded-lg bg-brand/5 dark:bg-brand/15 p-2.5 text-xs leading-relaxed">
                        {s.feedback}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      <ProgramForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        editing={editing}
        key={editing?.id ?? 'new'}
      />

      {/* Review modal */}
      <Modal open={!!reviewing} onClose={() => setReviewing(null)} title="تقييم النص">
        {reviewing && (
          <div className="space-y-4">
            {(() => {
              const s = submissions.find((x) => x.id === reviewing)!
              return (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 max-h-40 overflow-y-auto text-sm leading-[160%] whitespace-pre-line">
                  {s.content || 'لا يوجد محتوى.'}
                </div>
              )
            })()}
            <div>
              <label className="block text-sm font-semibold mb-1.5">
                الدرجة: <span className="text-brand font-bold">{reviewScore}</span> / 100
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={reviewScore}
                onChange={(e) => setReviewScore(Number(e.target.value))}
                className="w-full accent-teal-700"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5">ملاحظات وتغذية راجعة</label>
              <textarea
                className="input-field min-h-[100px]"
                value={reviewFeedback}
                onChange={(e) => setReviewFeedback(e.target.value)}
                placeholder="اكتب ملاحظاتك للعضو حول نقاط القوة وما يمكن تطويره..."
              />
            </div>
            <button
              className="btn-primary w-full"
              disabled={!reviewFeedback.trim()}
              onClick={() => {
                updateSubmission(reviewing, {
                  status: 'reviewed',
                  score: reviewScore,
                  feedback: reviewFeedback,
                })
                setReviewing(null)
                showToast('تم إرسال التقييم للعضو')
              }}
            >
              <Star size={16} />
              إرسال التقييم
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}
