import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  CalendarCheck,
  ListChecks,
  Target,
  Bot,
  CalendarClock,
  Bell,
  BarChart3,
  ArrowLeft,
  Clock,
  CheckCircle2,
  Flame,
  Users,
  FileText,
  TrendingUp,
  Home,
} from 'lucide-react'
import { Logo } from './Logo'
import { DarkModeToggle } from './Shared'

const steps = [
  { icon: Sparkles, t: 'صِف هدفك الكتابي', d: 'نوع النص، مدّتك، وأسلوبك المفضل.' },
  { icon: Bot, t: 'الذكاء الاصطناعي يبني خطتك', d: 'مراحل ومهام ومواعيد خلال ثوانٍ.' },
  { icon: Bell, t: 'تصلك التذكيرات', d: 'تنبيهات ذكية على مهامك اليومية.' },
  { icon: Target, t: 'ابقَ على المسار', d: 'أجب «تم» ليتحدّث تقدّمك تلقائيًا.' },
]

const features = [
  { icon: ListChecks, t: 'مخطّط الكتابة الذكي', d: 'خطة زمنية مرحلية مخصّصة من هدفك ونوع نصك وموعد التسليم.' },
  { icon: CalendarCheck, t: 'جدولة الجلسات', d: 'تنسيق تلقائي بين ورشك واستشاراتك ومواعيد كتابتك.' },
  { icon: Flame, t: 'حماية السلسلة', d: 'تذكير يومي ذكي يحافظ على سلسلة أيام كتابتك المتتالية.' },
  { icon: Users, t: 'جلسة أسبوعية مباشرة', d: 'جلسة جماعية مجانية مع مرشد أدبي — مفتوحة للأعضاء.' },
]

const demoTemplates = [
  { topic: 'قصة قصيرة عن المدينة القديمة', plan: ['تحديد الفكرة والراوي', 'بناء الشخصية الرئيسية', 'كتابة المسودة الأولى (1200 كلمة)', 'التحرير ومراجعة الأسلوب'] },
  { topic: 'خاطرات أسبوعية في مدونة', plan: ['اختيار موضوع الأسبوع', 'جمع المراجع والتدوينات', 'كتابة 3 خاطرات', 'التحرير والنشر'] },
  { topic: 'سيناريو قصير (5 دقائق)', plan: ['فكرة المشهد الختامي أولاً', 'ورقة القوافع والحوار', 'المسودة الكاملة', 'قراءة جماعية وتعديل'] },
]

function useDemoPlan() {
  const [topic, setTopic] = useState('')
  const [plan, setPlan] = useState<string[] | null>(null)
  const [loading, setLoading] = useState(false)
  const generate = () => {
    if (!topic.trim()) return
    setLoading(true)
    setPlan(null)
    window.setTimeout(() => {
      const tpl = demoTemplates[Math.floor(Math.random() * demoTemplates.length)]
      setPlan(tpl.plan)
      setLoading(false)
    }, 1100)
  }
  return { topic, setTopic, plan, loading, generate }
}

function AgentHero() {
  const { topic, setTopic, plan, loading, generate } = useDemoPlan()
  return (
    <section className="py-12 sm:py-16 animate-fade-up">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="badge bg-gold-light text-gold dark:bg-gold/20 dark:text-gold-soft mb-4">
          <Sparkles size={13} />
          وكيل الكتابة الذكي — مبني داخل منصة أذكار
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold leading-[1.25]">
          وكيلك الأدبي الذكي
          <span className="block text-brand mt-2">يحوّل هدفك إلى خطة متابَعة</span>
        </h1>
        <p className="mt-4 text-ink-soft dark:text-ink-soft-dark leading-[150%]">
          أخبر الوكيل عن نصك القادم، فيبني لك خطة مرحلية بالمهام والمواعيد — ثم يبقيك على المسار بتذكيرات ذكية حتى التسليم.
        </p>
      </div>

      {/* Interactive agent demo */}
      <div className="card-surface p-6 sm:p-8 max-w-2xl mx-auto shadow-xl shadow-slate-200/50 dark:shadow-black/20">
        <div className="flex items-center gap-3 mb-5">
          <div className="rounded-xl bg-gradient-to-br from-brand to-brand-soft p-2.5 text-white">
            <Bot size={22} />
          </div>
          <div>
            <div className="font-bold text-sm">وكيل أذكار</div>
            <div className="text-[11px] text-ink-soft dark:text-ink-soft-dark flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              متصل وجاهز للتوليد
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            className="input-field flex-1"
            placeholder="مثال: قصة قصيرة عن المدينة القديمة..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generate()}
          />
          <button className="btn-primary" onClick={generate} disabled={!topic.trim() || loading}>
            {loading ? 'جارٍ التوليد…' : 'ولّد خطتي'}
            <Sparkles size={16} />
          </button>
        </div>

        {loading && (
          <div className="mt-5 flex gap-1.5 px-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-2.5 h-2.5 rounded-full bg-brand/50 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        )}

        {plan && (
          <div className="mt-6 rounded-2xl border border-brand/20 bg-brand/5 dark:bg-brand/10 p-5 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm flex items-center gap-1.5">
                <ListChecks size={16} className="text-brand" />
                الخطة الزمنية المولّدة — 4 مراحل
              </h3>
              <span className="badge bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300">~ أسبوعان</span>
            </div>
            <ol className="space-y-3">
              {plan.map((p, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <span className="w-7 h-7 rounded-full bg-brand text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {i + 1}
                  </span>
                  <span className="flex-1">{p}</span>
                  <CheckCircle2 size={16} className="text-slate-300 dark:text-slate-600" />
                </li>
              ))}
            </ol>
          </div>
        )}
        {!plan && !loading && (
          <p className="mt-4 text-xs text-ink-soft dark:text-ink-soft-dark text-center">
            اكتب هدفك وشاهد الوكيل يبني خطة مرحلية خلال ثوانٍ — بدون تسجيل.
          </p>
        )}
      </div>
    </section>
  )
}

function MemberAgentPanel() {
  const tasks = [
    { t: 'اكتب 500 كلمة في «آخر قطار إلى اليامنة»', done: true },
    { t: 'مراجعة ملاحظات المدربة على المسودة', done: false, due: 'اليوم' },
    { t: 'حضور ورشة «صناعة الشخصية»', done: false, due: 'خلال 3 أيام' },
  ]
  return (
    <div className="card-surface p-6 animate-fade-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="rounded-xl bg-brand/10 text-brand p-2.5"><CalendarClock size={20} /></div>
        <div>
          <h3 className="font-bold">لوحة الوكيل — العضو</h3>
          <p className="text-xs text-ink-soft dark:text-ink-soft-dark">مهامك وخطة كتابتك النشطة</p>
        </div>
        <span className="badge bg-gold-light text-gold dark:bg-gold/20 dark:text-gold-soft ms-auto">
          <Flame size={12} /> سلسلة 6 أيام
        </span>
      </div>
      <div className="rounded-xl bg-brand/5 dark:bg-brand/10 p-4 mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-bold">تقدّم الخطة الحالية</span>
          <span className="text-brand font-bold">33%</span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div className="h-full w-1/3 rounded-full bg-gradient-to-l from-brand to-brand-soft transition-all duration-500" />
        </div>
      </div>
      <ul className="space-y-2.5">
        {tasks.map((t, i) => (
          <li key={i} className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 p-3.5 text-sm">
            <CheckCircle2 size={17} className={t.done ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'} />
            <span className={`flex-1 ${t.done ? 'line-through text-ink-soft dark:text-ink-soft-dark' : ''}`}>{t.t}</span>
            {!t.done && <span className="badge bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">{t.due}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function AdminAgentPanel() {
  const stats = [
    { icon: Users, label: 'أعضاء يستخدمون الوكيل', value: '96' },
    { icon: FileText, label: 'خطط مولّدة هذا الشهر', value: '312' },
    { icon: TrendingUp, label: 'معدّل الالتزام بالمهام', value: '82%' },
    { icon: Clock, label: 'متوسط وقت التوليد', value: '3 ثوانٍ' },
  ]
  return (
    <div className="card-surface p-6 animate-fade-up">
      <div className="flex items-center gap-3 mb-5">
        <div className="rounded-xl bg-gold/10 text-gold p-2.5"><BarChart3 size={20} /></div>
        <div>
          <h3 className="font-bold">لوحة الوكيل — الإدارة</h3>
          <p className="text-xs text-ink-soft dark:text-ink-soft-dark">استخدام الوكيل وأداءه على مستوى المنصة</p>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-center">
            <s.icon size={18} className="mx-auto text-brand mb-1.5" />
            <div className="text-xl font-bold">{s.value}</div>
            <div className="text-[11px] text-ink-soft dark:text-ink-soft-dark mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-gold-light/60 dark:bg-gold/10 p-4 text-sm leading-[160%] text-gold dark:text-gold-soft">
        <strong>توصية الوكيل:</strong> نشاط التوليد أعلى قبل الهاكاثون بـ 48 ساعة — يُنصح بتفعيل تذكير إضافي للمسجلين الجدد.
      </div>
    </div>
  )
}

export function AgentPage() {
  const [domain, setDomain] = useState<'member' | 'admin'>('member')
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-slate-700/50 bg-paper/80 dark:bg-paper-dark/80 backdrop-blur-lg">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Logo />
          <div className="flex items-center gap-2">
            <Link to="/" className="btn-secondary px-4 py-2 text-sm">
              <Home size={16} />
              المنصة
            </Link>
            <DarkModeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
        <AgentHero />

        {/* How it works */}
        <section id="how" className="py-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold">كيف يعمل وكيل أذكار</h2>
            <p className="text-ink-soft dark:text-ink-soft-dark mt-2">
              أربع خطوات من الفكرة إلى خطة متابَعة في موعدها.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <div key={s.t} className="card-surface p-5 relative transition-transform hover:-translate-y-1 duration-200">
                <span className="absolute top-4 left-4 text-3xl font-bold text-brand/10">{i + 1}</span>
                <s.icon size={24} className="text-brand mb-3" />
                <h3 className="font-bold text-sm mb-1.5">{s.t}</h3>
                <p className="text-xs text-ink-soft dark:text-ink-soft-dark leading-[160%]">{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-6">
          <div className="card-surface p-8 bg-gradient-to-b from-brand/5 to-transparent">
            <h2 className="text-2xl font-bold text-center mb-8">كل ما تحتاجه لتُنهي نصك في موعده</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {features.map((f) => (
                <div key={f.t} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-brand/10 text-brand flex items-center justify-center mx-auto mb-3">
                    <f.icon size={22} />
                  </div>
                  <h3 className="font-bold text-sm mb-1">{f.t}</h3>
                  <p className="text-xs text-ink-soft dark:text-ink-soft-dark leading-[160%]">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Two-domain dashboard */}
        <section className="py-14">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold">لوحة معلومات بدومينين مختلفين</h2>
            <p className="text-ink-soft dark:text-ink-soft-dark mt-2">
              لوحة للعضو تتابع فيها خطتك، ولوحة للإدارة تراقب منها أداء الوكيل على المنصة.
            </p>
          </div>
          <div className="flex justify-center gap-2 mb-6">
            {(
              [
                { key: 'member', label: 'لوحة العضو', icon: CalendarClock },
                { key: 'admin', label: 'لوحة الإدارة', icon: BarChart3 },
              ] as const
            ).map((t) => (
              <button
                key={t.key}
                onClick={() => setDomain(t.key)}
                className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                  domain === t.key
                    ? 'bg-brand text-white shadow-md shadow-teal-600/20'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand/40'
                }`}
              >
                <t.icon size={16} />
                {t.label}
              </button>
            ))}
          </div>
          {domain === 'member' ? <MemberAgentPanel /> : <AdminAgentPanel />}
        </section>

        {/* CTA */}
        <section className="pb-8">
          <div className="rounded-3xl p-10 text-center text-white relative overflow-hidden bg-gradient-to-bl from-brand via-brand-soft to-sky-700">
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">جاهز لتُنهي نصك في موعده؟</h2>
              <p className="opacity-90 text-sm sm:text-base">وكيل أذكار متاح لكل أعضاء المنصة — ضمن لوحة العضو.</p>
              <Link to="/dashboard" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white text-brand font-bold px-6 py-3 hover:bg-gold-light transition-colors">
                افتح لوحة العضو
                <ArrowLeft size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-700/50 py-8 text-center text-sm text-ink-soft dark:text-ink-soft-dark">
        وكيل أذكار الذكي — جزء من منصة أذكار © 2026
      </footer>
    </div>
  )
}
