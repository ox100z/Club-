import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  Send,
  Sparkles,
  Flame,
  CalendarDays,
  BookOpen,
  Trophy,
  Clock,
  Plus,
  Trash2,
  Save,
  Upload,
  Star,
  MessageSquareQuote,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Modal } from './Shared'
import { programTypeLabels, submissionStatusLabels } from '../types'
import type { Submission, Program } from '../types'
import { memberStreak } from '../data/mockData'

const quickActions = [
  'اقترح فكرة نص',
  'راجع أسلوبي اللغوي',
  'لخّص ورشتي القادمة',
  'خطة كتابة أسبوعية',
]

const cannedResponses: Record<string, string> = {
  'اقترح فكرة نص':
    'بناءً على اهتمامك بالقصة القصيرة، إليك ثلاث أفكار:\n\n1. «ساعة الحذاء الأخضر»: حدّاد يصلح أحذية الغرباء فيكتشف حكاياتهم من خفّها.\n2. «بيت بلا عنوان»: عائلة تعود لبيت هُجر منذ عشرين عامًا ليجدوا رسالة على الباب.\n3. «آخر ممن يزور البحر»: صيّاد عجوز في ليلة آخر صيد قبل إغلاق الميناء للأبد.\n\nأي فكرة تستوقفك لنطوّرها معًا؟',
  'راجع أسلوبي اللغوي':
    'راجعتُ آخر نصوصك المسجلة («آخر قطار إلى اليامنة» و«على جدران بيتنا القديم»)، وهذه ملاحظاتي:\n\n• نقاط القوة: صورك الاستعارية أصيلة، وإيقاع الجمل متوازن في المقاطع الوصفية.\n• للتطوير: حواراتك قصيرة جدًا أحيانًا فتفقد الشخصية حضورها. جرّبي إطالة الحوار بسطرين من الإيماء أو الصمت.\n• لغويًا: انتبهي لتكرار «كان» التخفيفية في فقرات الافتتاح.',
  'لخّص ورشتي القادمة':
    'ورشتك القادمة هي «صناعة الشخصية في القصة القصيرة» مع الأديبة منى الحربي، خلال 7 أيام (5 مساءً).\n\nالملخص التحضيري:\n• المحاور: البنية النفسية للشخصية، الحركة والرغبة، وأسلوب «الإظهار لا الإخبار».\n• المطلوب إحضاره: نص قصير عن شخصية حقيقية تعرفينها (صفحة واحدة).\n• التمارين ستكون جماعية مع تغذية راجعة فورية.',
  'خطة كتابة أسبوعية':
    'هذه خطة أسبوعية تناسب معدلك الحالي (6 أيام متتالية):\n\n• السبت–الأحد: 30 دقيقة كتابة حرية صباحية (500 كلمة).\n• الاثنين: تطوير شخصية واحدة بعمق (بطاقة شخصية + مشهد كاشف).\n• الثلاثاء: مراجعة نص «آخر قطار» وفق ملاحظات المدرب.\n• الأربعاء: يوم قراءة تحليلية — قصة واحدة من أدب عالمي مع تدوين ثلاث تقنيات.\n• الخميس: حضور جلسة الخميس الثقافية + مشاركة سؤال.\n\nأرسلي لي تقريرك اليومي وسأحفظ سلسلتك!',
}

function aiReply(prompt: string): string {
  const exact = cannedResponses[prompt]
  if (exact) return exact
  return `سؤال ممتاز! بصفتي مساعدك الكتابي، أقترح أن نبدأ بتحديد الهدف: هل تريدين تطوير النص الحالي، أم البحث عن فكرة جديدة، أم تحسين أسلوبك؟\n\nجرّبي أحد الاختصارات السريعة بالأسفل، أو اسأليني عن ورشك القادمة أو خطتك الأسبوعية.`
}

function AiCompanion() {
  const { currentMember, conversations, appendAiMessage } = useApp()
  const conv = conversations[currentMember.id]
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conv?.messages.length, typing])

  const send = (text: string) => {
    if (!text.trim()) return
    appendAiMessage(currentMember.id, { role: 'user', content: text })
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      appendAiMessage(currentMember.id, { role: 'assistant', content: aiReply(text) })
      setTyping(false)
    }, 900)
  }

  return (
    <div className="card-surface flex flex-col h-[560px] overflow-hidden">
      <div className="flex items-center gap-3 p-4 border-b border-slate-100 dark:border-slate-700/50 bg-gradient-to-l from-brand/5 to-transparent">
        <div className="rounded-xl bg-brand p-2 text-white animate-pulse-soft">
          <Bot size={20} />
        </div>
        <div>
          <h3 className="font-bold text-sm flex items-center gap-1.5">
            المساعد الذكي الشخصي
            <Sparkles size={13} className="text-gold" />
          </h3>
          <p className="text-xs text-ink-soft dark:text-ink-soft-dark">
            يفهم ملفك وأهدافك وورشك المسجلة
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {conv?.messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === 'user' ? 'justify-start flex-row-reverse' : ''}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-[160%] whitespace-pre-line animate-fade-in ${
                m.role === 'user'
                  ? 'bg-brand text-white rounded-br-md'
                  : 'bg-slate-100 dark:bg-slate-800 rounded-bl-md'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex gap-1 px-4">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full bg-brand/50 animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="p-3 border-t border-slate-100 dark:border-slate-700/50">
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {quickActions.map((qa) => (
            <button
              key={qa}
              onClick={() => send(qa)}
              className="rounded-full border border-brand/40 text-brand dark:text-brand-soft px-3 py-1 text-xs font-semibold hover:bg-brand/10 transition-colors"
            >
              {qa}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            className="input-field flex-1"
            placeholder="اسأل مساعدك الكتابي..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send(input)}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim()}
            className="btn-primary px-4"
            aria-label="إرسال"
          >
            <Send size={17} />
          </button>
        </div>
      </div>
    </div>
  )
}

function SubmissionsEditor() {
  const { currentMember, submissions, programs, addSubmission, updateSubmission, deleteSubmission, showToast } =
    useApp()
  const mine = submissions.filter((s) => s.user_id === currentMember.id)
  const [editing, setEditing] = useState<Submission | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newProgram, setNewProgram] = useState('')

  const hackathonPrograms = programs.filter(
    (p) => p.type === 'hackathon' || p.type === 'workshop'
  )

  const create = () => {
    if (!newTitle.trim() || !newProgram) return
    addSubmission({
      user_id: currentMember.id,
      program_id: newProgram,
      title: newTitle,
      content: '',
    })
    setNewTitle('')
    setNewProgram('')
    setCreateOpen(false)
    showToast('تم إنشاء نص جديد — ابدأي الكتابة!')
  }

  return (
    <div className="card-surface p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold flex items-center gap-2">
          <BookOpen size={18} className="text-brand" />
          نصوصي ومشاريعي
        </h3>
        <button className="btn-primary px-4 py-2 text-sm" onClick={() => setCreateOpen(true)}>
          <Plus size={16} />
          نص جديد
        </button>
      </div>

      <div className="space-y-3">
        {mine.map((s) => (
          <div
            key={s.id}
            className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 transition-colors hover:border-brand/40"
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex-1 min-w-[180px]">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-bold text-sm">{s.title}</h4>
                  <span
                    className={`badge ${
                      s.status === 'reviewed'
                        ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300'
                        : s.status === 'submitted'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {submissionStatusLabels[s.status]}
                  </span>
                  {s.score !== null && (
                    <span className="badge bg-gold-light text-gold dark:bg-gold/20 dark:text-gold-soft">
                      <Star size={11} />
                      {s.score}/100
                    </span>
                  )}
                </div>
                {s.status === 'reviewed' && s.feedback && (
                  <div className="mt-2 rounded-lg bg-brand/5 dark:bg-brand/15 p-3 text-xs leading-[160%]">
                    <p className="font-semibold text-brand dark:text-brand-soft flex items-center gap-1 mb-1">
                      <MessageSquareQuote size={12} />
                      تغذية راجعة من المدرب
                    </p>
                    {s.feedback}
                  </div>
                )}
              </div>
              <div className="flex gap-1.5">
                <button
                  className="rounded-lg border border-slate-200 dark:border-slate-600 p-2 hover:border-brand hover:text-brand transition-colors"
                  onClick={() => setEditing(s)}
                  aria-label="تحرير"
                >
                  <Save size={15} />
                </button>
                {s.status === 'draft' && (
                  <button
                    className="rounded-lg border border-slate-200 dark:border-slate-600 p-2 hover:border-brand hover:text-brand transition-colors"
                    onClick={() => {
                      updateSubmission(s.id, { status: 'submitted' })
                      showToast('تم إرسال النص للمراجعة')
                    }}
                    aria-label="إرسال للمراجعة"
                  >
                    <Upload size={15} />
                  </button>
                )}
                <button
                  className="rounded-lg border border-slate-200 dark:border-slate-600 p-2 hover:border-rose-400 hover:text-rose-500 transition-colors"
                  onClick={() => deleteSubmission(s.id)}
                  aria-label="حذف"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {mine.length === 0 && (
          <p className="text-sm text-ink-soft dark:text-ink-soft-dark text-center py-6">
            لا توجد نصوص بعد — أنشئ نصك الأول وابدأ الكتابة.
          </p>
        )}
      </div>

      {/* Create modal */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="إنشاء نص جديد">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">عنوان النص</label>
            <input
              className="input-field"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="مثال: حكاية الحارة العتيقة"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">
              اربطه ببرنامج (هاكاثون أو ورشة)
            </label>
            <select
              className="input-field"
              value={newProgram}
              onChange={(e) => setNewProgram(e.target.value)}
            >
              <option value="">اختر برنامجًا</option>
              {hackathonPrograms.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <button
            className="btn-primary w-full"
            disabled={!newTitle.trim() || !newProgram}
            onClick={create}
          >
            إنشاء النص
          </button>
        </div>
      </Modal>

      {/* Editor modal */}
      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing ? `تحرير: ${editing.title}` : ''}
      >
        {editing && (
          <div className="space-y-4">
            <input
              className="input-field font-bold"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
            />
            <textarea
              className="input-field min-h-[280px] leading-[170%]"
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              placeholder="اكتب نصك هنا... دع الكلمات تتدفق دون قيود."
            />
            <div className="flex items-center justify-between text-xs text-ink-soft dark:text-ink-soft-dark">
              <span>{editing.content.trim() ? editing.content.trim().split(/\s+/).length : 0} كلمة</span>
              <button
                className="btn-primary px-4 py-1.5 text-xs"
                onClick={() => {
                  updateSubmission(editing.id, {
                    title: editing.title,
                    content: editing.content,
                  })
                  setEditing(null)
                  showToast('تم حفظ النص')
                }}
              >
                <Save size={14} />
                حفظ
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function ConsultationBooking() {
  const { programs, addEnrollment, showToast } = useApp()
  const [selected, setSelected] = useState<Program | null>(null)

  const consultations = programs.filter(
    (p) => p.type === 'consultation' && p.status === 'published'
  )
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i)
    return d
  })

  return (
    <div className="card-surface p-5">
      <h3 className="font-bold flex items-center gap-2 mb-4">
        <CalendarDays size={18} className="text-brand" />
        حجز استشارة فردية
      </h3>
      <p className="text-sm text-ink-soft dark:text-ink-soft-dark mb-4">
        احجز جلسة 1:1 مع مدرب معتمد لمراجعة نصك أو خطتك الكتابية.
      </p>
      <div className="grid grid-cols-7 gap-1.5 mb-4">
        {days.map((d, i) => (
          <button
            key={i}
            onClick={() => setSelected(consultations[0] ?? null)}
            disabled={!consultations.length}
            className={`rounded-lg py-2 text-center text-xs transition-all ${
              selected && i === 4
                ? 'bg-brand text-white shadow-md'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-brand/10 disabled:opacity-40'
            }`}
          >
            <div className="font-bold">{d.getDate()}</div>
            <div className="text-[10px] opacity-75">
              {d.toLocaleDateString('ar-SA-u-nu-latn', { weekday: 'short' })}
            </div>
          </button>
        ))}
      </div>
      {consultations.map((c) => (
        <div key={c.id} className="rounded-xl bg-brand/5 dark:bg-brand/15 p-4 flex items-center justify-between gap-3 flex-wrap">
          <div>
            <p className="font-bold text-sm">{c.instructor_name}</p>
            <p className="text-xs text-ink-soft dark:text-ink-soft-dark mt-1">{c.description}</p>
          </div>
          <button
            className="btn-primary px-4 py-2 text-sm"
            onClick={() => {
              addEnrollment(c.id)
              showToast(`تم حجز استشارتك مع ${c.instructor_name}`)
            }}
          >
            احجز موعدًا
          </button>
        </div>
      ))}
      {consultations.length === 0 && (
        <p className="text-sm text-ink-soft dark:text-ink-soft-dark">
          لا توجد مواعيد متاحة حاليًا.
        </p>
      )}
    </div>
  )
}

export function MemberDashboard() {
  const { currentMember, enrollments, programs, showToast } = useApp()

  const myEnrollments = enrollments.filter((e) => e.user_id === currentMember.id)
  const upcoming = myEnrollments
    .map((e) => programs.find((p) => p.id === e.program_id))
    .filter((p): p is Program => !!p && p.date_time > new Date().toISOString())
    .sort((a, b) => a.date_time.localeCompare(b.date_time))
    .slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="card-surface p-6 bg-gradient-to-l from-brand/10 via-transparent to-gold/5">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">
              أهلًا بك، {currentMember.full_name.split(' ')[0]}
            </h2>
            <p className="text-sm text-ink-soft dark:text-ink-soft-dark mt-1">
              {currentMember.writing_focus} · {currentMember.points} نقطة إنجاز
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-gold-light dark:bg-gold/20 px-4 py-3 text-gold dark:text-gold-soft">
            <Flame size={22} />
            <div>
              <div className="text-xl font-bold leading-none">{memberStreak}</div>
              <div className="text-[11px] font-semibold">يوم كتابة متتالي</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SubmissionsEditor />
          <ConsultationBooking />
        </div>

        <div className="space-y-6">
          <AiCompanion />

          {/* Upcoming events */}
          <div className="card-surface p-5">
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <Clock size={18} className="text-brand" />
              مواعيدي القادمة
            </h3>
            <div className="space-y-3">
              {upcoming.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 p-3.5"
                >
                  <span className={`badge ${p.type === 'hackathon' ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' : 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300'}`}>
                    {p.type === 'hackathon' && <Trophy size={11} />}
                    {programTypeLabels[p.type]}
                  </span>
                  <h4 className="text-sm font-bold mt-2 leading-relaxed">{p.title}</h4>
                  <p className="text-xs text-ink-soft dark:text-ink-soft-dark mt-1">
                    {new Date(p.date_time).toLocaleDateString('ar-SA-u-nu-latn', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                    })}{' '}
                    —{' '}
                    {new Date(p.date_time).toLocaleTimeString('ar-SA-u-nu-latn', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              ))}
              {upcoming.length === 0 && (
                <p className="text-sm text-ink-soft dark:text-ink-soft-dark">
                  لا مواعيد قادمة — استكشف البرامج وسجّل الآن.
                </p>
              )}
            </div>
            <button
              className="btn-secondary w-full mt-4 text-sm"
              onClick={() => showToast('انتقل إلى صفحة البرامج للتسجيل في أنشطة جديدة')}
            >
              تسجيل في برنامج جديد
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
