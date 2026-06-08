'use client';

import { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Phone,
  ArrowRight,
  Star,
  Shield,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Award,
} from 'lucide-react';

// ─── DATA ────────────────────────────────────────────────────────────────────

const doctors = [
  {
    name: 'Дмитрий Владимирович Соколов',
    role: 'Главный имплантолог, хирург',
    experience: '22 года практики',
    cases: '1 840+ имплантаций',
    spec: 'All-on-4, сложная костная пластика',
    photo: 'https://raw.createusercontent.com/754b5f48-60a4-487f-88a2-29829a7d46ef/',
  },
  {
    name: 'Марина Александровна Ковалёва',
    role: 'Хирург-имплантолог',
    experience: '15 лет практики',
    cases: '970+ имплантаций',
    spec: 'Экспресс-имплантация, All-on-6',
    photo: 'https://raw.createusercontent.com/b8674ad6-9c5a-4f25-b0a3-a4972b951da4/',
  },
  {
    name: 'Алексей Николаевич Попов',
    role: 'Ортопед, хирург-имплантолог',
    experience: '18 лет практики',
    cases: '1 200+ имплантаций',
    spec: 'Немедленная нагрузка, мини-импланты',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&h=800&fit=crop&q=80',
  },
  {
    name: 'Наталья Сергеевна Морозова',
    role: 'Хирург, анестезиолог',
    experience: '12 лет практики',
    cases: '680+ имплантаций',
    spec: 'Безболезненная анестезия, седация',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&h=800&fit=crop&q=80',
  },
];

const implantTypes = [
  {
    tag: '1 зуб',
    label: 'Единичный имплант',
    title: 'Один зуб — как родной',
    price: 'от 35 000 ₽',
    time: '30–60 минут',
    warranty: 'Гарантия 10 лет',
    pain: 'Стесняетесь улыбнуться из-за одного зуба? Прячете рот на фото? Один имплант — и никто не заметит разницы.',
    image: 'https://raw.createusercontent.com/96cf8f1a-69d8-4420-b196-5157d67aef6a/',
    tags: ['Nobel Biocare', 'Straumann', '1 день'],
  },
  {
    tag: '2–4 зуба',
    label: 'Мостовидный протез на имплантах',
    title: 'Несколько зубов без съёмных конструкций',
    price: 'от 90 000 ₽',
    time: '1–2 визита',
    warranty: 'Гарантия 10 лет',
    pain: 'Жуёте только на одной стороне? Соседние зубы смещаются и разрушаются следом? Мостовидный протез на имплантах — навсегда.',
    image: 'https://raw.createusercontent.com/8b30a045-0821-432a-834b-c472708fb57b/',
    tags: ['Фиксированный', 'Без нагрузки на дёсны', 'Долгосрочно'],
  },
  {
    tag: 'Все зубы',
    label: 'All-on-4 / All-on-6',
    title: 'Полная реставрация за 1 день',
    price: 'от 180 000 ₽',
    time: 'Зубы за 1 день',
    warranty: 'Гарантия 10 лет',
    pain: 'Съёмный протез натирает, болтается и выпадает? Вы боитесь кашлянуть в компании? All-on-4 — это фиксированные зубы. Навсегда.',
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&h=500&fit=crop&q=80',
    tags: ['All-on-4', 'All-on-6', 'Immediate Loading'],
  },
  {
    tag: 'Отторжение',
    label: 'Реимплантация',
    title: 'Когда прошлое лечение подвело',
    price: 'Индивидуально',
    time: 'После диагностики',
    warranty: 'Гарантия 10 лет',
    pain: 'Потратили деньги, перенесли операцию — а имплант не прижился? Бывает. Мы разбираемся, почему — и делаем правильно.',
    image: 'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=800&h=500&fit=crop&q=80',
    tags: ['Диагностика 3D', 'Анализ причин', 'Новый протокол'],
  },
];

const segments = [
  {
    title: 'Потеряли зуб из-за кариеса или травмы',
    body: 'Запущенный кариес, удар — и зуба нет. Кость начинает рассасываться уже через 3 месяца. Промедление = потеря соседних зубов. Имплант сейчас дешевле проблем потом.',
    items: ['Кость сохраняется', 'Соседние зубы не трогаем', 'Результат — пожизненно'],
  },
  {
    title: 'Протез надоел. Он натирает. Выпадает. Мешает жить.',
    body: 'Вы покупали протез «на время», но «временное» затянулось на годы. Каждый приём пищи — стресс. Каждый выход в люди — страх. Хватит.',
    items: ['Фиксированные зубы вместо съёмных', 'Ешьте всё что хотите', 'Живите без ограничений'],
  },
  {
    title: 'Зубов нет давно. Боитесь, что уже поздно.',
    body: 'Вам говорили, что нет кости, что нужна пластика, что дорого. Мы слышим это каждый день. 90% случаев — решаемы. Приходите на снимок — поймём точно.',
    items: [
      '3D-диагностика бесплатно',
      'Костная пластика при необходимости',
      'Протоколы для сложных случаев',
    ],
  },
  {
    title: 'Хотите сделать раз — и забыть про зубы навсегда',
    body: 'Вы готовы инвестировать один раз, чтобы потом вообще не думать о зубах. Правильный подход. Импланты Straumann или Nobel — это 20+ лет без вопросов.',
    items: [
      'Премиальные бренды имплантов',
      'Гарантия 10 лет письменно',
      'Пожизненное сопровождение',
    ],
  },
];

const comparisons = [
  {
    name: 'Импланты (наш метод)',
    cols: [
      '✓ Навсегда',
      '✓ Как родные',
      '✓ 10 лет гарантии',
      '✓ Кость сохраняется',
      '✓ Без ограничений',
    ],
    best: true,
  },
  {
    name: 'Съёмный протез',
    cols: ['✗ 3–5 лет', '✗ Скользит', '✗ Нет гарантии', '✗ Кость убывает', '✗ Ограничения'],
  },
  {
    name: 'Мостовидный протез (без имплантов)',
    cols: ['~ 7–10 лет', '~ Шлифуем зубы', '~ Условная', '✗ Кость убывает', '~ Частично'],
  },
  { name: 'Ничего не делать', cols: ['✗ Ухудшается', '✗ Нет', '—', '✗ Атрофия', '✗ Ограничения'] },
];

const reviews = [
  {
    name: 'Валентина К.',
    age: '54 года',
    tag: 'All-on-6',
    text: 'Носила съёмный протез 6 лет. Он натирал, выпадал — я перестала ходить в гости. После All-on-6 живу нормально. Ем что хочу. Жалею, что не решилась раньше.',
    rating: 5,
  },
  {
    name: 'Игорь М.',
    age: '47 лет',
    tag: 'Единичный имплант',
    text: 'Потерял зуб после травмы. Стеснялся улыбаться. Имплант поставили за час. Уже 2 года — как будто ничего и не было. Никаких болей, никаких проблем.',
    rating: 5,
  },
  {
    name: 'Светлана Р.',
    age: '61 год',
    tag: 'All-on-4',
    text: 'Думала, что в моём возрасте импланты уже не ставят. Оказалось — ставят. Теперь зубы есть, ем всё что хочу, и перестала стесняться смеяться.',
    rating: 5,
  },
];

const faqs = [
  {
    q: 'Больно ли ставить имплант?',
    a: 'Нет. Вся процедура — под местной анестезией. Во время операции боли нет. После — лёгкий дискомфорт 1–2 дня, снимается обычными таблетками.',
  },
  {
    q: 'Есть ли возрастные ограничения?',
    a: 'Верхней границы нет. Мы ставим импланты пациентам 70–75 лет. Главное — состояние здоровья и объём кости, которые мы оцениваем на консультации.',
  },
  {
    q: 'Сколько стоит имплантация?',
    a: 'Единичный имплант — от 35 000 ₽. All-on-4 — от 180 000 ₽ за челюсть. Точная цена — только после 3D-снимка. Консультация и снимок — бесплатно.',
  },
  {
    q: 'Сколько времени занимает лечение?',
    a: 'Установка импланта — 30–60 минут. Временные зубы — в тот же день. Постоянная коронка — через 3–6 месяцев после приживления.',
  },
  {
    q: 'У меня диабет / гипертония — можно?',
    a: 'В большинстве случаев — да. Компенсированные хронические заболевания не являются противопоказанием. Врач изучит историю болезни и подберёт безопасный протокол.',
  },
  {
    q: 'Что если имплант не приживётся?',
    a: 'Мы даём письменную гарантию: если имплант не прижился — переустановка бесплатно. За 12 лет работы это случалось в 1,4% случаев.',
  },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function Page() {
  const [doctorIdx, setDoctorIdx] = useState(0);
  const [implantIdx, setImplantIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', phone: '', segment: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activeSegment, setActiveSegment] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  // Auto-advance doctor slider
  useEffect(() => {
    const t = setInterval(() => setDoctorIdx((i) => (i + 1) % doctors.length), 5000);
    return () => clearInterval(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const doc = doctors[doctorIdx];
  const implant = implantTypes[implantIdx];

  return (
    <div className="min-h-screen bg-[#07111f] text-white font-inter overflow-x-hidden">
      {/* ── ANIMATED BG ── */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#07111f] via-[#0a1f3a] to-[#071428]" />
        <div
          className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #1a6eb5 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-[10%] right-[-15%] w-[50vw] h-[50vw] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #0e5ca8 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-[40%] left-[50%] w-[40vw] h-[40vw] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #f97316 0%, transparent 70%)' }}
        />
      </div>

      {/* ── HEADER ── */}
      <header
        className="sticky top-0 z-50 border-b border-white/10"
        style={{
          background: 'rgba(7,17,31,0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-white text-sm">
              И
            </div>
            <span className="font-semibold text-white">ИмплантЦентр</span>
            <span className="hidden md:inline text-white/30 text-xs ml-1">| Москва</span>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/50">
            {[
              ['#doctors', 'Врачи'],
              ['#implants', 'Виды имплантации'],
              ['#segments', 'Кому подходит'],
              ['#reviews', 'Отзывы'],
            ].map(([href, label]) => (
              <a key={href} href={href} className="hover:text-white transition-colors">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+74951234567"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition-colors"
            >
              <Phone size={13} />
              +7 (495) 123-45-67
            </a>
            <a
              href="#form"
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Записаться
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative z-10 pt-12 pb-0 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-orange-500/40 text-orange-400 rounded-full px-4 py-1.5 text-xs font-medium mb-8">
            <span
              className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block"
              style={{ animation: 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite' }}
            />
            БЕСПЛАТНАЯ КОНСУЛЬТАЦИЯ + 3D-СНИМОК — СЕГОДНЯ
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
            {/* Left copy */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
                Верните зубы
                <br />
                <span className="text-orange-400">раз и навсегда.</span>
              </h1>

              <p className="text-white/60 text-lg leading-relaxed mb-4 max-w-xl">
                Без съёмных протезов. Без стеснения. Без отказа от еды. Имплантация — это не дорого.
                Это — правильно.
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {['Приживаемость 98.6%', 'Зубы в день операции', 'Гарантия 10 лет'].map((t) => (
                  <div
                    key={t}
                    className="inline-flex items-center gap-1.5 border border-white/15 rounded-full px-3 py-1 text-xs text-white/60"
                  >
                    <Check size={10} className="text-orange-400" />
                    {t}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-12">
                <a
                  href="#form"
                  className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
                >
                  Записаться на консультацию <ArrowRight size={16} />
                </a>
                <a
                  href="tel:+74951234567"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-white/80 hover:text-white hover:border-white/40 font-medium px-6 py-3.5 rounded-xl transition-colors text-sm"
                >
                  <Phone size={14} />
                  Позвонить
                </a>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 pb-10 border-b border-white/10">
                {[
                  ['3 200+', 'пациентов'],
                  ['98.6%', 'приживаемость'],
                  ['12 лет', 'на рынке'],
                ].map(([val, lbl]) => (
                  <div key={val}>
                    <div className="text-2xl font-bold text-white">{val}</div>
                    <div className="text-xs text-white/40 mt-0.5">{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Doctor Slider */}
            <div id="doctors" className="relative">
              <div className="relative rounded-2xl overflow-hidden" style={{ height: '520px' }}>
                {/* Image */}
                <img
                  key={doctorIdx}
                  src={doc.photo}
                  alt={doc.name}
                  className="w-full h-full object-cover object-top"
                  style={{ transition: 'opacity 0.5s' }}
                />
                {/* gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-transparent to-transparent" />

                {/* Card bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="inline-flex items-center gap-1.5 border border-orange-500/40 text-orange-400 rounded-full px-3 py-1 text-xs font-medium mb-3">
                    {doc.role}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{doc.name}</h3>
                  <p className="text-white/50 text-sm mb-3">{doc.spec}</p>
                  <div className="flex gap-4">
                    <div>
                      <div className="text-base font-bold text-white">{doc.experience}</div>
                      <div className="text-xs text-white/40">практики</div>
                    </div>
                    <div className="w-px bg-white/10" />
                    <div>
                      <div className="text-base font-bold text-white">{doc.cases}</div>
                      <div className="text-xs text-white/40">выполнено</div>
                    </div>
                  </div>
                </div>

                {/* Nav arrows */}
                <button
                  onClick={() => setDoctorIdx((i) => (i - 1 + doctors.length) % doctors.length)}
                  className="absolute top-1/2 left-3 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setDoctorIdx((i) => (i + 1) % doctors.length)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-4">
                {doctors.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setDoctorIdx(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === doctorIdx ? 'bg-orange-500 w-6' : 'bg-white/20'}`}
                  />
                ))}
              </div>

              {/* Label */}
              <p className="text-center text-xs text-white/30 mt-3">НАШИ ВРАЧИ-ИМПЛАНТОЛОГИ</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMPLANT TYPES ── */}
      <section id="implants" className="relative z-10 py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-orange-400 text-xs font-semibold tracking-widest mb-3">
                ВИДЫ ИМПЛАНТАЦИИ
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Решение для каждой ситуации
              </h2>
              <p className="text-white/40 text-sm mt-2 max-w-md">
                4 вида имплантации — под любой случай. Один зуб или все сразу.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setImplantIdx((i) => (i - 1 + implantTypes.length) % implantTypes.length)
                }
                className="w-10 h-10 rounded-full border border-white/15 hover:border-orange-500/50 flex items-center justify-center transition-colors text-white/50 hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => setImplantIdx((i) => (i + 1) % implantTypes.length)}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-orange-500/50 flex items-center justify-center transition-colors text-white/50 hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {implantTypes.map((t, i) => (
              <button
                key={i}
                onClick={() => setImplantIdx(i)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${i === implantIdx ? 'bg-orange-500 border-orange-500 text-white' : 'border-white/15 text-white/50 hover:text-white hover:border-white/30'}`}
              >
                {t.tag}
              </button>
            ))}
          </div>

          {/* Active card */}
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 rounded-2xl overflow-hidden border border-white/10"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            {/* Image */}
            <div className="relative" style={{ minHeight: 320 }}>
              <img
                src={implant.image}
                alt={implant.label}
                className="w-full h-full object-cover"
                style={{ minHeight: 320 }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#07111f]/80" />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {implant.tags.map((tg) => (
                  <span
                    key={tg}
                    className="border border-orange-500/40 text-orange-400 text-xs rounded-full px-3 py-1"
                  >
                    {tg}
                  </span>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="p-8 flex flex-col justify-center">
              <div className="text-orange-400 text-xs font-semibold tracking-wider mb-2">
                {implant.label}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{implant.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">{implant.pain}</p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'Стоимость', val: implant.price },
                  { label: 'Время', val: implant.time },
                  { label: 'Гарантия', val: implant.warranty },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="border border-white/10 rounded-xl p-3"
                    style={{ background: 'rgba(255,255,255,0.03)' }}
                  >
                    <div className="text-xs text-white/30 mb-1">{m.label}</div>
                    <div className="text-sm font-semibold text-white">{m.val}</div>
                  </div>
                ))}
              </div>

              <a
                href="#form"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-xl transition-colors text-sm self-start"
              >
                Записаться <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {/* All types grid below */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            {implantTypes.map((t, i) => (
              <button
                key={i}
                onClick={() => setImplantIdx(i)}
                className={`relative rounded-xl overflow-hidden text-left transition-all border ${i === implantIdx ? 'border-orange-500/60' : 'border-white/10 opacity-60 hover:opacity-80'}`}
                style={{ height: 120 }}
              >
                <img src={t.image} alt={t.label} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-2 left-3 text-xs font-semibold text-white">
                  {t.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEGMENTS (РЕЗОНАНС) ── */}
      <section id="segments" className="relative z-10 py-24 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="text-orange-400 text-xs font-semibold tracking-widest mb-3">
              УЗНАЙТЕ СЕБЯ
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">Идеальное решение, если вы…</h2>
            <p className="text-white/40 text-sm max-w-lg">
              Узнайте, подходит ли вам имплантация, и какой именно вариант решит вашу проблему
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: segment list */}
            <div className="space-y-2 lg:col-span-1">
              {segments.map((seg, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSegment(i)}
                  className={`w-full text-left rounded-xl px-5 py-4 border transition-all ${i === activeSegment ? 'border-orange-500/50 bg-orange-500/10' : 'border-white/10 hover:border-white/20'}`}
                  style={{
                    background:
                      i === activeSegment ? 'rgba(249,115,22,0.08)' : 'rgba(255,255,255,0.02)',
                  }}
                >
                  <div className="text-sm font-semibold text-white leading-snug">{seg.title}</div>
                  {i === activeSegment && (
                    <div className="mt-1 text-xs text-orange-400">Смотреть решение →</div>
                  )}
                </button>
              ))}
            </div>

            {/* Right: active segment detail */}
            <div
              className="lg:col-span-2 rounded-2xl border border-white/10 p-8"
              style={{ background: 'rgba(255,255,255,0.03)' }}
            >
              <div className="text-orange-400 text-xs font-semibold tracking-wider mb-4">
                СИТУАЦИЯ {activeSegment + 1} из {segments.length}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                {segments[activeSegment].title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                {segments[activeSegment].body}
              </p>
              <div className="space-y-2.5">
                {segments[activeSegment].items.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-orange-400" />
                    </div>
                    <span className="text-sm text-white/70">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                <a
                  href="#form"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-xl transition-colors text-sm"
                >
                  Подобрать мой вариант <ArrowRight size={15} />
                </a>
                <a
                  href="#implants"
                  className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 text-white/60 hover:text-white font-medium px-5 py-3 rounded-xl transition-colors text-sm"
                >
                  Виды имплантации
                </a>
              </div>
            </div>
          </div>

          {/* Не нашли себя */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className="rounded-2xl border border-orange-500/30 p-6"
              style={{ background: 'rgba(249,115,22,0.06)' }}
            >
              <div className="text-sm font-semibold text-white mb-1">Увидели себя?</div>
              <div className="text-xs text-white/40 mb-4">
                Запишитесь на бесплатную консультацию
              </div>
              <a
                href="#form"
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2.5 rounded-lg transition-colors text-sm"
              >
                Записаться <ArrowRight size={14} />
              </a>
            </div>
            <div
              className="rounded-2xl border border-white/10 p-6"
              style={{ background: 'rgba(255,255,255,0.02)' }}
            >
              <div className="text-sm font-semibold text-white mb-1">Не нашли свою ситуацию?</div>
              <div className="text-xs text-white/40 mb-4">
                Опишите — найдём решение под ваш случай
              </div>
              <a
                href="tel:+74951234567"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-medium px-4 py-2.5 rounded-lg transition-colors text-sm"
              >
                <Phone size={13} />
                Позвонить
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="relative z-10 py-24 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="text-orange-400 text-xs font-semibold tracking-widest mb-3">
              АНАЛИТИКА
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">Почему импланты — лучший выбор</h2>
            <p className="text-white/40 text-sm">Сравнение методов восстановления зубов</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-5 py-4 text-white/40 font-medium w-48">Метод</th>
                  {['Срок службы', 'Ощущения', 'Гарантия', 'Кость', 'Качество жизни'].map((h) => (
                    <th key={h} className="px-4 py-4 text-white/40 font-medium text-center text-xs">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisons.map((row, i) => (
                  <tr
                    key={i}
                    className={`border-b border-white/5 ${row.best ? 'bg-orange-500/8' : ''}`}
                    style={{ background: row.best ? 'rgba(249,115,22,0.06)' : undefined }}
                  >
                    <td className="px-5 py-4 font-semibold text-white">
                      {row.name}
                      {row.best && (
                        <span className="ml-2 text-[10px] bg-orange-500 text-white rounded-full px-2 py-0.5 font-semibold">
                          ЛУЧШИЙ
                        </span>
                      )}
                    </td>
                    {row.cols.map((c, j) => (
                      <td
                        key={j}
                        className={`px-4 py-4 text-center text-xs ${c.startsWith('✓') ? 'text-green-400' : c.startsWith('✗') ? 'text-red-400' : 'text-white/50'}`}
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-white/30 mt-3 text-center">Листайте вправо на мобильном</p>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="relative z-10 py-24 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="text-orange-400 text-xs font-semibold tracking-widest mb-3">
              РЕАЛЬНЫЕ ЛЮДИ
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">Они уже не думают о зубах.</h2>
            <p className="text-white/40 text-sm mt-2">Просто живут. Едят. Улыбаются.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="rounded-2xl border border-white/10 p-6"
                style={{ background: 'rgba(255,255,255,0.03)' }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={13} className="fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6">«{r.text}»</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <p className="text-sm font-semibold text-white">{r.name}</p>
                    <p className="text-xs text-white/30">{r.age}</p>
                  </div>
                  <span className="border border-orange-500/30 text-orange-400 text-xs rounded-full px-3 py-1">
                    {r.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GUARANTEES ── */}
      <section className="relative z-10 py-24 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <div className="text-orange-400 text-xs font-semibold tracking-widest mb-3">
              НЕ СЛОВА — ПУНКТЫ ДОГОВОРА
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">Наши обязательства перед вами</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: <Shield size={18} className="text-orange-400" />,
                title: 'Гарантия приживаемости',
                desc: 'Если имплант не прижился — переустановка бесплатно. Без оговорок. Это в договоре.',
              },
              {
                icon: <Award size={18} className="text-orange-400" />,
                title: 'Сертифицированные импланты',
                desc: 'Nobel Biocare, Straumann, MIS. Оригиналы с сертификатами. Не no-name из Китая.',
              },
              {
                icon: <Clock size={18} className="text-orange-400" />,
                title: 'Точные сроки',
                desc: 'Называем дату — держим её. Никаких «ещё немного подождите».',
              },
              {
                icon: <Check size={18} className="text-orange-400" />,
                title: 'Фиксированная цена',
                desc: 'Цена в договоре — финальная. Никаких доплат в процессе лечения.',
              },
              {
                icon: <Star size={18} className="text-orange-400" />,
                title: 'Один врач от и до',
                desc: 'Ваш имплантолог ведёт вас сам — не передаёт коллеге на полпути.',
              },
              {
                icon: <Phone size={18} className="text-orange-400" />,
                title: 'Поддержка 24/7',
                desc: 'Если что-то не так — звоните в любое время. Не ждите приёма.',
              },
            ].map((g) => (
              <div
                key={g.title}
                className="flex gap-4 rounded-xl border border-white/10 p-5"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <div className="w-9 h-9 rounded-lg bg-orange-500/15 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                  {g.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">{g.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="relative z-10 py-24 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <div className="text-orange-400 text-xs font-semibold tracking-widest mb-3">
              ВОПРОСЫ И ОТВЕТЫ
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold">Спрашивают все — отвечаем честно</h2>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/10 overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.02)' }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left flex items-center justify-between px-6 py-4 hover:bg-white/5 transition-colors"
                >
                  <span className="text-sm font-semibold text-white pr-4">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp size={16} className="text-white/30 flex-shrink-0" />
                  ) : (
                    <ChevronDown size={16} className="text-white/30 flex-shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 border-t border-white/5">
                    <p className="text-sm text-white/50 leading-relaxed pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM ── */}
      <section id="form" className="relative z-10 py-24 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div>
              <div className="text-orange-400 text-xs font-semibold tracking-widest mb-4">
                БЕСПЛАТНО — БЕЗ ОБЯЗАТЕЛЬСТВ
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Узнайте, подходит ли
                <br />
                вам имплантация
              </h2>
              <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-md">
                Запишитесь на бесплатную консультацию. Врач осмотрит, сделает 3D-снимок и скажет
                честно — что нужно именно в вашем случае и сколько это стоит.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Консультация бесплатно',
                  '3D-снимок включён',
                  'Без навязывания услуг',
                  'Работаем без выходных',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-orange-400" />
                    </div>
                    <span className="text-sm text-white/60">{item}</span>
                  </div>
                ))}
              </div>

              <div
                className="inline-flex items-center gap-3 border border-white/10 rounded-xl px-5 py-4"
                style={{ background: 'rgba(255,255,255,0.03)' }}
              >
                <Phone size={18} className="text-orange-400" />
                <div>
                  <div className="text-white font-semibold text-sm">+7 (495) 123-45-67</div>
                  <div className="text-white/30 text-xs">Пн–Вс 9:00–21:00</div>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div
              className="rounded-2xl border border-white/10 p-7"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center mx-auto mb-4">
                    <Check size={24} className="text-orange-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Заявка принята!</h3>
                  <p className="text-sm text-white/40">
                    Администратор свяжется с вами в течение 15 минут для подтверждения времени.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-white mb-1">Записаться на консультацию</h3>
                  <p className="text-white/30 text-xs mb-5">Бесплатно. Без навязывания.</p>

                  <div>
                    <label className="block text-xs font-medium text-white/40 mb-1.5">
                      Ваше имя
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Иван Иванов"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:ring-1 focus:ring-orange-500 transition-all border border-white/10"
                      style={{ background: 'rgba(255,255,255,0.05)' }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/40 mb-1.5">
                      Номер телефона
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+7 (___) ___-__-__"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:ring-1 focus:ring-orange-500 transition-all border border-white/10"
                      style={{ background: 'rgba(255,255,255,0.05)' }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/40 mb-1.5">
                      Ваша ситуация
                    </label>
                    <select
                      value={formData.segment}
                      onChange={(e) => setFormData({ ...formData, segment: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-orange-500 transition-all border border-white/10"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        color: formData.segment ? 'white' : 'rgba(255,255,255,0.2)',
                      }}
                    >
                      <option value="" style={{ background: '#07111f' }}>
                        Выберите ситуацию
                      </option>
                      <option value="single" style={{ background: '#07111f', color: 'white' }}>
                        Нет одного зуба
                      </option>
                      <option value="multiple" style={{ background: '#07111f', color: 'white' }}>
                        Нет нескольких зубов
                      </option>
                      <option value="all" style={{ background: '#07111f', color: 'white' }}>
                        Нет всех зубов
                      </option>
                      <option value="denture" style={{ background: '#07111f', color: 'white' }}>
                        Протез не устраивает
                      </option>
                      <option value="failed" style={{ background: '#07111f', color: 'white' }}>
                        Был неудачный имплант
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    Записаться на консультацию <ArrowRight size={16} />
                  </button>

                  <p className="text-xs text-white/20 text-center">
                    Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative z-10 border-t border-white/10 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">И</span>
              </div>
              <span className="font-semibold text-white">ИмплантЦентр</span>
            </div>
            <p className="text-xs text-white/30">Специализированная клиника имплантации зубов</p>
            <p className="text-xs text-white/20 mt-1">
              г. Москва, ул. Тверская, д. 12 — Пн–Вс 9:00–21:00
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <a
              href="tel:+74951234567"
              className="text-sm font-semibold text-white hover:text-orange-400 transition-colors"
            >
              +7 (495) 123-45-67
            </a>
            <a
              href="mailto:info@implant-center.ru"
              className="text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              info@implant-center.ru
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/20">
          <span>© 2025 ИмплантЦентр. Все права защищены.</span>
          <span>Лицензия Минздрава РФ №ЛО-77-01-023456</span>
        </div>
      </footer>

      {/* ── ANIMATIONS ── */}
      <style jsx global>{`
        @keyframes bgFloat1 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(4%, 3%) scale(1.08);
          }
        }
        @keyframes bgFloat2 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(-5%, 4%) scale(1.05);
          }
        }
        @keyframes bgFloat3 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(3%, -4%) scale(1.1);
          }
        }
        .fixed .absolute:nth-child(2) {
          animation: bgFloat1 18s ease-in-out infinite;
        }
        .fixed .absolute:nth-child(3) {
          animation: bgFloat2 22s ease-in-out infinite;
        }
        .fixed .absolute:nth-child(4) {
          animation: bgFloat3 26s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
