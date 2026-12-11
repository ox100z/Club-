import type {
  AiMessage,
  Enrollment,
  Profile,
  Program,
  ProgramType,
  Submission,
} from '../types'

const iso = (daysFromNow: number, hour: number) => {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  d.setHours(hour, 0, 0, 0)
  return d.toISOString()
}

const isoPast = (daysAgo: number, hour: number) => iso(-daysAgo, hour)

export const mockProfiles: Profile[] = [
  {
    id: 'u-member',
    full_name: 'سارة العتيبي',
    role: 'member',
    bio: 'كاتبة شابة تحب القصة القصيرة والأدب السعودي المعاصر، تطمح لنشر مجموعتها الأولى.',
    writing_focus: 'القصة القصيرة',
    points: 340,
    avatar_url: '',
    created_at: isoPast(120, 10),
  },
  {
    id: 'u-admin',
    full_name: 'د. خالد الشمري',
    role: 'admin',
    bio: 'أكاديمي وكاتب عمود، يشرف على البرامج التدريبية في المنصة.',
    writing_focus: 'الكتابة المقالية',
    points: 1200,
    avatar_url: '',
    created_at: isoPast(400, 10),
  },
]

const member: Profile = mockProfiles[0]

export const mockPrograms: Program[] = [
  {
    id: 'p-1',
    title: 'جلسة الخميس الثقافية: حوار حول الرواية العربية الجديدة',
    type: 'session',
    description:
      'جلسة أسبوعية مفتوحة يناقش فيها الأعضاء آخر الإصدارات الروائية العربية مع قراءات مختارة.',
    date_time: iso(3, 19),
    capacity: 40,
    instructor_name: 'د. خالد الشمري',
    status: 'published',
    created_at: isoPast(20, 10),
  },
  {
    id: 'p-2',
    title: 'ورشة: صناعة الشخصية في القصة القصيرة',
    type: 'workshop',
    description:
      'ورشة عملية لبناء شخصيات قصصية متكاملة عبر تمارين كتابية مباشرة وتغذية راجعة فورية.',
    date_time: iso(7, 17),
    capacity: 20,
    instructor_name: 'الأديبة منى الحربي',
    status: 'published',
    created_at: isoPast(15, 10),
  },
  {
    id: 'p-3',
    title: 'هاكاثون الكتابة الختامي: مدينة تُروى في 48 ساعة',
    type: 'hackathon',
    description:
      'تحدٍ كتابي لمدة 48 ساعة: اكتب نصًا أدبيًا كاملاً حول موضوع يُعلن لحظة الانطلاق، مع جوائز للنصوص الفائزة.',
    date_time: iso(14, 20),
    capacity: 60,
    instructor_name: 'لجنة التحكيم',
    status: 'published',
    created_at: isoPast(10, 10),
  },
  {
    id: 'p-4',
    title: 'استشارة فردية: مراجعة مخطوطة مع مدرب معتمد',
    type: 'consultation',
    description:
      'جلسة فردية مدتها 45 دقيقة لمراجعة نصك أو خطتك الكتابية مع مدرب مختص.',
    date_time: iso(5, 16),
    capacity: 1,
    instructor_name: 'الأديب فيصل القحطاني',
    status: 'published',
    created_at: isoPast(8, 10),
  },
  {
    id: 'p-5',
    title: 'ورشة: كتابة السيناريو للمبتدئين',
    type: 'workshop',
    description: 'مقدمة عملية في كتابة السيناريو: البنية الثلاثية، الحوار، وتنسيق المشاهد.',
    date_time: iso(10, 18),
    capacity: 25,
    instructor_name: 'المخرج سعود الدوسري',
    status: 'published',
    created_at: isoPast(6, 10),
  },
  {
    id: 'p-6',
    title: 'جلسة: فن الخاطرة الأدبية',
    type: 'session',
    description: 'أمسية قراءة وتدوين حول فن الخاطرة، وكيف نحوّل الملاحظات اليومية إلى نصوص.',
    date_time: iso(6, 20),
    capacity: 35,
    instructor_name: 'الأديبة هند العمري',
    status: 'draft',
    created_at: isoPast(3, 10),
  },
  {
    id: 'p-7',
    title: 'ورشة مغلقة: تحرير النص والمراجعة اللغوية',
    type: 'workshop',
    description: 'ورشة متقدمة حول قواعد التحرير، علامات الترقيم، وتجنب الركاكة.',
    date_time: isoPast(30, 18),
    capacity: 20,
    instructor_name: 'المدرب ياسر السبيعي',
    status: 'closed',
    created_at: isoPast(45, 10),
  },
]

export const mockEnrollments: Enrollment[] = [
  { id: 'e-1', user_id: 'u-member', program_id: 'p-1', status: 'active', created_at: isoPast(12, 10) },
  { id: 'e-2', user_id: 'u-member', program_id: 'p-2', status: 'active', created_at: isoPast(10, 10) },
  { id: 'e-3', user_id: 'u-member', program_id: 'p-3', status: 'active', created_at: isoPast(5, 10) },
  { id: 'e-4', user_id: 'u-member', program_id: 'p-7', status: 'completed', created_at: isoPast(40, 10) },
]

export const mockSubmissions: Submission[] = [
  {
    id: 's-1',
    user_id: 'u-member',
    program_id: 'p-3',
    title: 'آخر قطار إلى اليامنة',
    content:
      'في المحطة الأخيرة، حيث تنطفئ مصابيح الشوارع واحدة تلو الأخرى، يجلس العجوز ينتظر قطارًا لا يمرّ منذ سنوات...\n\nيكتب في دفتره الصفراوي كل من رآه، كل همسة، كل وداع. وحين سأله الطفل: "لمن هذه القصة؟" أجاب: "لمدينةٍ لا تنسى."',
    feedback:
      'نص واعد لغويًا؛ الصورة الافتتاحية قوية والرصانة الأسلوبية جيدة. يُنصح بتقوية الحوار بين العجوز والطفل وإعادة النظر في نهاية مقطعية أكثر انفتاحًا.',
    score: 88,
    status: 'reviewed',
    created_at: isoPast(4, 9),
    updated_at: isoPast(1, 9),
  },
  {
    id: 's-2',
    user_id: 'u-member',
    program_id: 'p-7',
    title: 'مقال: على جدران بيتنا القديم',
    content:
      'على جدران بيتنا القديم خطوطٌ تنمو كالأشجار؛ خط لطفلي الأول، وخط شقيقة التي كتبت اسمها بالمقلوب، وخطّ أبي الذي قاس بنا كل عام...',
    feedback: 'تحرير ممتاز. انتبهي لتكرار أداة "الـ" في بداية الجمل المتتالية.',
    score: 92,
    status: 'reviewed',
    created_at: isoPast(35, 9),
    updated_at: isoPast(32, 9),
  },
  {
    id: 's-3',
    user_id: 'u-member',
    program_id: 'p-2',
    title: 'مسودة: امرأة كانت تهتم بالنباتات',
    content: 'كانت تُصرّ على أن النباتات تسمع؛ تغمز لها، وتحدّثها عن نزواتها...',
    feedback: '',
    score: null,
    status: 'draft',
    created_at: isoPast(2, 9),
    updated_at: isoPast(0, 9),
  },
]

export const initialAiMessages: AiMessage[] = [
  {
    role: 'assistant',
    content:
      'مرحبًا سارة! أنا مساعدك الكتابي الذكي. أرى أنك مسجلة في "صناعة الشخصية في القصة القصيرة" وهاكاثون "مدينة تُروى". كيف أقدر أساعدك اليوم؟',
  },
]

export const myEnrollmentCount = mockEnrollments.filter((e) => e.user_id === member.id).length

export const memberStreak = 6

export const mockMembers: Profile[] = [
  ...mockProfiles,
  {
    id: 'u-3',
    full_name: 'عبدالله المطيري',
    role: 'member',
    bio: 'مهتم بأدب الرحلات وكتابة المدونات الثقافية.',
    writing_focus: 'أدب الرحلات',
    points: 210,
    avatar_url: '',
    created_at: isoPast(90, 10),
  },
  {
    id: 'u-4',
    full_name: 'نورة الزهراني',
    role: 'member',
    bio: 'شاعرة نثر تحاول أولى تجاربها في الشعر العمودي.',
    writing_focus: 'الشعر النثري',
    points: 480,
    avatar_url: '',
    created_at: isoPast(150, 10),
  },
  {
    id: 'u-5',
    full_name: 'محمد الغامدي',
    role: 'member',
    bio: 'كاتب سينمائي هاوٍ يحلم بتحويل سيناريو قصير إلى فيلم.',
    writing_focus: 'السيناريو',
    points: 175,
    avatar_url: '',
    created_at: isoPast(60, 10),
  },
]

export const platformStats = {
  members: 148,
  workshopsDone: 32,
  hackathons: 4,
  publishedTexts: 276,
}

export const programTypeOrder: ProgramType[] = ['session', 'workshop', 'hackathon', 'consultation']
