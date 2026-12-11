import { useState } from 'react'
import {
  ArrowLeft,
  ArrowUpLeft,
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  FileText,
  GraduationCap,
  AtSign,
  Globe2,
  Mail,
  Menu,
  MessageCircle,
  PenLine,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import { Logo } from './Logo'
import { useApp } from '../context/AppContext'
import { LoginModal, Modal, RoleSwitcher, DarkModeToggle } from './Shared'
import { programTypeLabels, programTypeColors } from '../types'
import { programTypeOrder, platformStats } from '../data/mockData'
import type { Program, ProgramType } from '../types'

const editorialImages = {
  hero: 'https://images.pexels.com/photos/1448709/pexels-photo-1448709.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  desk: 'https://images.pexels.com/photos/9572404/pexels-photo-9572404.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  library: 'https://images.pexels.com/photos/14697602/pexels-photo-14697602.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  books: 'https://images.pexels.com/photos/9572635/pexels-photo-9572635.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
}

const typeIcons: Record<ProgramType, typeof BookOpen> = {
  session: BookOpen,
  workshop: GraduationCap,
  hackathon: Trophy,
  consultation: CalendarDays,
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('ar-SA-u-nu-latn', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString('ar-SA-u-nu-latn', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function RegistrationModal({ program, onClose }: { program: Program | null; onClose: () => void }) {
  const { addEnrollment, showToast } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [focus, setFocus] = useState('')
  const isConsult = program?.type === 'consultation'

  const submit = () => {
    if (!name.trim() || !email.trim()) return
    if (program) addEnrollment(program.id)
    showToast(program ? `تم تسجيلك في "${program.title}" بنجاح!` : 'تم إنشاء حسابك في منصة أذكار بنجاح!')
    onClose()
    setName('')
    setEmail('')
    setFocus('')
  }

  return (
    <Modal open={!!program} onClose={onClose} title={isConsult ? 'حجز استشارة فردية' : 'التسجيل في البرنامج'}>
      {program && (
        <div className="space-y-4">
          <div className="rounded-xl bg-brand/5 dark:bg-brand/15 p-4 text-sm">
            <p className="font-bold text-brand dark:text-brand-soft">{program.title}</p>
            <p className="mt-1 text-ink-soft dark:text-ink-soft-dark">
              {fmtDate(program.date_time)} — {fmtTime(program.date_time)} · مع {program.instructor_name}
            </p>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">الاسم الكامل</label>
            <input className="input-field" placeholder="اكتب اسمك" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">البريد الإلكتروني</label>
            <input type="email" className="input-field" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {isConsult ? (
            <div>
              <label className="block text-sm font-semibold mb-1.5">اختر الموعد المناسب</label>
              <div className="grid grid-cols-3 gap-2">
                {['الأحد 4م', 'الثلاثاء 6م', 'الخميس 8م'].map((slot) => (
                  <button key={slot} className={`rounded-lg border-2 px-2 py-2.5 text-xs font-semibold transition-all ${focus === slot ? 'border-brand bg-brand/10 text-brand' : 'border-slate-200 dark:border-slate-600 hover:border-brand/50'}`} onClick={() => setFocus(slot)}>
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-sm font-semibold mb-1.5">اهتمامك الكتابي (اختياري)</label>
              <input className="input-field" placeholder="مثال: القصة القصيرة، الشعر النثري..." value={focus} onChange={(e) => setFocus(e.target.value)} />
            </div>
          )}
          <button className="btn-primary w-full" disabled={!name.trim() || !email.trim() || (isConsult && !focus)} onClick={submit}>
            {isConsult ? 'تأكيد الحجز' : 'تأكيد التسجيل'}
          </button>
        </div>
      )}
    </Modal>
  )
}

function PillButton({ children, onClick, dark = false }: { children: React.ReactNode; onClick?: () => void; dark?: boolean }) {
  return (
    <button onClick={onClick} className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all active:scale-[0.98] ${dark ? 'bg-[#17231f] text-white hover:bg-brand' : 'bg-gold-soft text-[#17231f] hover:bg-gold'}`}>
      {children}
    </button>
  )
}

export function LandingPage() {
  const { programs, enrollments, showToast } = useApp()
  const [filter, setFilter] = useState<ProgramType | 'all'>('all')
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const published = programs.filter((p) => p.status === 'published')
  const filtered = filter === 'all' ? published : published.filter((p) => p.type === filter)

  return (
    <div className="landing-shell min-h-screen overflow-hidden bg-[#f5f5f0] text-[#17231f]">
      <header className="px-3 pt-3 sm:px-6 sm:pt-5">
        <div className="landing-nav mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full bg-[#17231f] px-4 py-2.5 text-white shadow-xl shadow-[#17231f]/10 sm:px-5">
          <Logo />
          <nav className="hidden items-center gap-6 text-xs font-semibold text-white/70 lg:flex">
            <a href="#programs" className="transition-colors hover:text-white">البرامج</a>
            <a href="#about" className="transition-colors hover:text-white">عن النادي</a>
            <a href="#agent" className="transition-colors hover:text-white">الوكيل الذكي</a>
            <a href="#community" className="transition-colors hover:text-white">المجتمع</a>
          </nav>
          <div className="hidden items-center gap-2 sm:flex">
            <button onClick={() => setLoginOpen(true)} className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/10">تسجيل الدخول</button>
            <RoleSwitcher />
            <DarkModeToggle />
            <PillButton onClick={() => setSelectedProgram(published[0] ?? null)}>انضم للنادي <ArrowLeft size={15} /></PillButton>
          </div>
          <button className="rounded-full p-2 sm:hidden" aria-label="فتح القائمة" onClick={() => setMobileMenu((open) => !open)}>
            {mobileMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileMenu && (
          <div className="mx-3 mt-2 rounded-3xl bg-[#17231f] p-4 text-white shadow-xl sm:hidden">
            <div className="grid gap-2 text-sm font-semibold">
              <a href="#programs" onClick={() => setMobileMenu(false)} className="rounded-xl px-3 py-2 hover:bg-white/10">البرامج</a>
              <a href="#about" onClick={() => setMobileMenu(false)} className="rounded-xl px-3 py-2 hover:bg-white/10">عن النادي</a>
              <a href="#agent" onClick={() => setMobileMenu(false)} className="rounded-xl px-3 py-2 hover:bg-white/10">الوكيل الذكي</a>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3"><button onClick={() => setLoginOpen(true)} className="rounded-full border border-white/20 px-4 py-2 text-xs font-bold">تسجيل الدخول</button><RoleSwitcher /><DarkModeToggle /></div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <section className="grid items-center gap-8 pb-10 pt-14 sm:pb-16 sm:pt-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <div className="order-2 animate-fade-up lg:order-1">
            <p className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
              <span className="h-2 w-2 rounded-full bg-gold" /> مساحة للكلمة والصوت
            </p>
            <h1 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-[#17231f] sm:text-6xl lg:text-7xl">
              اكتب شيئًا
              <span className="block text-brand">يستحق أن يُقرأ.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-[175%] text-slate-600 sm:text-lg">
              نادي الكتابة الثقافي هو بيتك الإبداعي: ورش عملية، جلسات ملهمة، مجتمع يقرأك، ووكيل ذكي يرافق كل فكرة حتى تكتمل.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <PillButton onClick={() => setSelectedProgram(published[0] ?? null)}>ابدأ رحلتك الكتابية <ArrowLeft size={17} /></PillButton>
              <a href="#programs" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#17231f]/20 px-5 py-3 text-sm font-bold transition-colors hover:bg-white">استكشف البرامج <ArrowUpLeft size={16} /></a>
            </div>
            <div className="mt-10 flex items-center gap-6 border-t border-[#17231f]/10 pt-5 text-xs text-slate-500">
              <div><strong className="block text-xl text-[#17231f]">{platformStats.members}+</strong>عضو نشط</div>
              <div><strong className="block text-xl text-[#17231f]">{platformStats.publishedTexts}+</strong>نص منشور</div>
              <div><strong className="block text-xl text-[#17231f]">4.9</strong>تقييم المجتمع</div>
            </div>
          </div>
          <div className="relative order-1 min-h-[400px] animate-fade-up lg:order-2 lg:min-h-[560px]" style={{ animationDelay: '0.1s' }}>
            <div className="absolute inset-x-5 top-5 bottom-0 overflow-hidden rounded-[2rem] bg-[#dce8d8] sm:inset-x-12">
              <img src={editorialImages.hero} alt="كاتبة تعمل على نصها" className="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-700 hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17231f]/55 via-transparent to-transparent" />
            </div>
            <div className="absolute left-0 top-0 max-w-[190px] rounded-2xl bg-white/95 p-4 shadow-xl shadow-[#17231f]/10 backdrop-blur sm:left-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold"><Sparkles size={15} className="text-gold" /> فكرة اليوم</div>
              <p className="text-sm font-bold leading-[150%]">كل نص عظيم يبدأ بملاحظة صغيرة.</p>
            </div>
            <div className="absolute bottom-5 right-0 rounded-2xl bg-[#17231f] p-4 text-white shadow-xl sm:right-5">
              <div className="mb-1 flex items-center gap-2 text-[11px] text-white/60"><Users size={14} /> مجتمع يقرأك</div>
              <p className="text-sm font-bold">اكتب. شارك. تطوّر.</p>
            </div>
          </div>
        </section>

        <section id="community" className="grid gap-3 border-y border-[#17231f]/10 py-5 sm:grid-cols-4">
          {[
            { icon: Users, value: platformStats.members, label: 'كاتبًا في المجتمع' },
            { icon: GraduationCap, value: platformStats.workshopsDone, label: 'ورشة مكتملة' },
            { icon: Trophy, value: platformStats.hackathons, label: 'تحديات قادمة' },
            { icon: FileText, value: platformStats.publishedTexts, label: 'نصًا منشورًا' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center justify-center gap-3 py-2 text-center sm:border-l sm:border-[#17231f]/10 last:border-0">
              <stat.icon size={18} className="text-brand" />
              <span><strong className="text-lg">{stat.value}</strong> <span className="text-xs text-slate-500">{stat.label}</span></span>
            </div>
          ))}
        </section>

        <section id="programs" className="py-16 sm:py-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand">اكتشف مساحتك</p>
              <h2 className="text-3xl font-bold sm:text-5xl">اختر تحدّيك القادم.</h2>
            </div>
            <p className="max-w-sm text-sm leading-[170%] text-slate-500">أنشطة مصممة لتخرج الفكرة من رأسك وتضعها على الورق، بصحبة كتاب ومدربين يشبهونك.</p>
          </div>
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {(['all', ...programTypeOrder] as const).map((type) => (
              <button key={type} onClick={() => setFilter(type)} className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all ${filter === type ? 'bg-[#17231f] text-white' : 'bg-white text-slate-600 hover:bg-brand/10'}`}>
                {type === 'all' ? 'الكل' : programTypeLabels[type]}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((program, index) => {
              const Icon = typeIcons[program.type]
              const enrolled = enrollments.filter((enrollment) => enrollment.program_id === program.id).length
              const image = [editorialImages.desk, editorialImages.library, editorialImages.books][index % 3]
              return (
                <article key={program.id} className="group overflow-hidden rounded-[1.6rem] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-52 overflow-hidden">
                    <img src={image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className={`absolute right-4 top-4 badge ${programTypeColors[program.type]}`}><Icon size={12} />{programTypeLabels[program.type]}</span>
                    <span className="absolute bottom-4 right-4 text-xs font-semibold text-white">{program.type === 'consultation' ? 'جلسة فردية' : `${enrolled}/${program.capacity} مقعد`}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="min-h-12 font-bold leading-[160%]">{program.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-[165%] text-slate-500">{program.description}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <div className="text-[11px] text-slate-500"><div>{fmtDate(program.date_time)}</div><div className="mt-1">مع {program.instructor_name}</div></div>
                      <button className="inline-flex items-center gap-1 rounded-full bg-[#17231f] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand" onClick={() => setSelectedProgram(program)}>سجّل <ChevronLeft size={14} /></button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="agent" className="grid items-center gap-8 rounded-[2rem] bg-[#17231f] p-6 text-white sm:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-soft"><Sparkles size={15} /> وكيل أذكار الذكي</p>
            <h2 className="max-w-lg text-3xl font-bold leading-[125%] sm:text-5xl">من الفكرة الأولى إلى نص مكتمل.</h2>
            <p className="mt-5 max-w-md text-sm leading-[175%] text-white/65">احكِ للوكيل عن فكرتك، وسيصنع لك خارطة كتابة واضحة بمهام ومواعيد وتذكيرات تساعدك على الاستمرار.</p>
            <a href="/ai" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold-soft px-5 py-3 text-sm font-bold text-[#17231f] transition-colors hover:bg-white">جرّب الوكيل الآن <ArrowLeft size={16} /></a>
          </div>
          <div className="rounded-[1.5rem] bg-white/10 p-5 backdrop-blur">
            <div className="mb-5 flex items-center justify-between"><span className="text-sm font-bold">خطة الكتابة النشطة</span><span className="rounded-full bg-emerald-400/20 px-3 py-1 text-[11px] text-emerald-200">33% مكتمل</span></div>
            <div className="mb-5 h-2 rounded-full bg-white/10"><div className="h-full w-1/3 rounded-full bg-gold-soft" /></div>
            {['تحديد صوت النص وفكرته', 'كتابة المسودة الأولى', 'مراجعة النص مع المجموعة'].map((task, index) => (
              <div key={task} className="flex items-center gap-3 border-t border-white/10 py-3 text-sm"><span className={`flex h-6 w-6 items-center justify-center rounded-full ${index === 0 ? 'bg-emerald-400 text-[#17231f]' : 'border border-white/20 text-white/50'}`}>{index === 0 ? <Check size={14} /> : index + 1}</span><span className={index === 0 ? 'text-white/50 line-through' : ''}>{task}</span></div>
            ))}
          </div>
        </section>

        <section id="about" className="grid items-center gap-8 py-16 sm:py-24 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-[2rem] sm:h-96"><img src={editorialImages.library} alt="كتب وأدوات الكتابة" className="h-full w-full object-cover" /><div className="absolute bottom-5 right-5 rounded-2xl bg-white/95 p-4 shadow-lg"><p className="text-xs text-slate-500">منذ البداية</p><p className="text-xl font-bold">نكتب معًا</p></div></div>
          <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand">لماذا نادي الكتابة؟</p><h2 className="text-3xl font-bold leading-[130%] sm:text-5xl">مكان هادئ للأفكار الكبيرة.</h2><p className="mt-5 text-sm leading-[180%] text-slate-500">لا تحتاج إلى انتظار الإلهام وحده. تحتاج إلى مساحة، رفاق، ومواعيد صغيرة تلتزم بها. هنا تبدأ الحكاية من سطر، ثم تكبر بصوتك.</p><div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-white p-4"><PenLine size={20} className="mb-3 text-brand" /><strong className="block text-sm">اكتب بحرية</strong><span className="mt-1 block text-xs text-slate-500">مساحات آمنة للتجربة</span></div><div className="rounded-2xl bg-white p-4"><BookOpen size={20} className="mb-3 text-gold" /><strong className="block text-sm">اقرأ بعمق</strong><span className="mt-1 block text-xs text-slate-500">تغذية راجعة تصنع الفرق</span></div></div></div>
        </section>
      </main>

      <footer className="bg-[#17231f] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-[180%] text-white/60">نادي الكتابة الثقافي في المملكة العربية السعودية — مساحة تجمع الكلمة، المعرفة، والمجتمع.</p>
            <div className="mt-5 flex gap-2">
              {[
                { label: 'Instagram', icon: AtSign },
                { label: 'LinkedIn', icon: Globe2 },
                { label: 'YouTube', icon: MessageCircle },
              ].map((social) => (
                <button key={social.label} aria-label={social.label} onClick={() => showToast(`سيتم ربط حساب ${social.label} قريبًا`)} className="rounded-full border border-white/15 p-2.5 text-white/70 transition-colors hover:border-gold-soft hover:text-gold-soft"><social.icon size={16} /></button>
              ))}
            </div>
          </div>
          <div><h3 className="mb-4 font-bold">استكشف</h3><div className="grid gap-3 text-sm text-white/60"><a href="#programs" className="transition-colors hover:text-white">البرامج والورش</a><a href="#agent" className="transition-colors hover:text-white">الوكيل الذكي</a><a href="#community" className="transition-colors hover:text-white">مجتمع الكتاب</a></div></div>
          <div><h3 className="mb-4 font-bold">عن النادي</h3><div className="grid gap-3 text-sm text-white/60"><a href="#about" className="transition-colors hover:text-white">من نحن</a><button onClick={() => showToast('سياسة الخصوصية قيد الإعداد')} className="text-right transition-colors hover:text-white">الخصوصية</button><button onClick={() => showToast('شروط الاستخدام قيد الإعداد')} className="text-right transition-colors hover:text-white">شروط الاستخدام</button></div></div>
          <div id="contact"><h3 className="mb-4 font-bold">تواصل معنا</h3><div className="grid gap-3 text-sm text-white/60"><button onClick={() => showToast('سيتم تفعيل البريد الرسمي قريبًا')} className="flex items-center gap-2 text-right transition-colors hover:text-white"><Mail size={15} /> البريد الإلكتروني</button><span className="text-xs leading-[170%]">المملكة العربية السعودية<br />نرحب برسائلكم واستفساراتكم</span><button onClick={() => setLoginOpen(true)} className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-gold-soft px-4 py-2 text-xs font-bold text-[#17231f] transition-colors hover:bg-white">ابدأ الآن <ArrowLeft size={14} /></button></div></div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-5 text-xs text-white/40">نادي الكتابة الثقافي — حيث تبدأ الحكاية © 2026</div>
      </footer>
      <RegistrationModal program={selectedProgram} onClose={() => setSelectedProgram(null)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  )
}
