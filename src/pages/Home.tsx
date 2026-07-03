import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Globe, GraduationCap, Users, Clock, ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const TELEGRAM_URL = 'https://t.me/your_admin_username'

const testimonials = [
  { name: 'Екатерина', date: '13 апреля 2026', text: 'Обратились за помощью в подаче заявления в университет в Словакии. Стоимость адекватна, услуга оказана своевременно, пришло приглашение на экзамен. Также подтянул нашего будущего студента по словацкому языку с уровня А2 до уровня В1 за короткий срок, помог успешно сдать языковой экзамен.', avatar: null },
  { name: 'Ира', date: '9 февраля 2026', text: 'Учу словацкий с ноября. Уже могу общаться с приятелем из Братиславы как ровная фрайерка и читать тексты практически любого содержания. Егор замечательный учитель, три месяца двигаемся на свэге и позитиве, ощущение, что язык учится сам.', avatar: '/ira-otziv.png' },
  { name: 'Валерия', date: '11 ноября 2025', text: 'Хороший преподаватель, все понятно объяснял. Егор шел навстречу всегда насчет расписания занятий, могли провести урок рано утром или поздно вечером, что было удобно.', avatar: '/valeria-otziv.png' },
  { name: 'Алена', date: '25 сентября 2025', text: 'Егор отличный репетитор! Сын занимается с июля и по сей день, готовимся к поступлению, сыну занятия нравятся и Егора отметил как отличного преподавателя! Всем рекомендуем однозначно!', avatar: null },
  { name: 'Ольга', date: '2 сентября 2025', text: 'Дочь занимается с Егором уже 5 месяцев с нуля, и за этот относительно короткий срок достигли уверенного А2, в начале В1. Самое главное – занимается с огромным удовольствием и уже самостоятельно читает художественную литературу на словацком.', avatar: null },
  { name: 'Владислав', date: '20 августа 2025', text: 'Егор - отличный преподаватель. Быстро нашли общий язык, что очень помогло образовательному процессу. Очень доступно объясняет материал, так же предоставил общение с носителями языка. Рекомендую всем!', avatar: '/vladislav-otziv.png' },
  { name: 'Богдан', date: '18 августа 2025', text: 'Отличный репетитор. На занятиях всё хорошо и доходчиво объясняет. Всегда готов помочь и объяснить, если что-то непонятно.', avatar: null },
  { name: 'Данил', date: '12 августа 2025', text: 'Хочу выразить огромную благодарность Егору за его профессионализм и индивидуальный подход к обучению! Благодаря его занятиям я значительно улучшил свои знания словацкого языка, почувствовал уверенность в разговорной речи и расширил словарный запас.', avatar: null },
  { name: 'Алексей', date: '12 августа 2025', text: 'Да, соответствует. В непринужденной обстановке можно поднять язык с нуля достаточно легко и быстро. Не стоит ожидать формальной и академичной атмосферы.', avatar: null },
  { name: 'Анна', date: '5 августа 2025', text: 'Егор моментально откликнулся и дал консультацию. Разложил лично для меня все по полочкам. Будем заниматься, будем однозначно рекомендовать друзьям.', avatar: null },
  { name: 'Максим', date: '19 июня 2025', text: 'Договорился об уроке буквально сразу, все быстро и четко, весело и полезно)', avatar: null },
  { name: 'Арсений', date: '10 мая 2025', text: 'Преподаватель супер! Подтянул с А1 до Б1 за 4 месяца', avatar: null },
  { name: 'Евгения', date: '6 мая 2025', text: 'Занимались словацким я и дочка 8 лет. Понятные объяснения, гибкий график, Егор адаптировал занятия под возраст дочки. Спасибо', avatar: null },
  { name: 'Владик', date: '2 апреля 2025', text: 'Хороший репетитор по Словацкому, советую всем', avatar: null },
  { name: 'Анастасия', date: '22 декабря 2024', text: 'Егор — замечательный репетитор словацкого языка. Он не только доступно объясняет материал, но и всегда готов обсудить любые темы, что делает занятия разнообразными и увлекательными.', avatar: '/anastasia.webp' },
  { name: 'Аркадий', date: '8 ноября 2024', text: 'Если вы до сих пор думаете к какому репетитору идти, то самым лучшим вариантом будут занятия с Егором. Ни с одним репетитором мне не было так интересно как с ним. Помимо того, что он научит вас языку, он познакомит вас с самой страной, расскажет всё обо всём.', avatar: null },
  { name: 'Раиль', date: '26 октября 2024', text: 'Рекомендую.', avatar: '/rail.webp' },
  { name: 'Мария', date: '13 октября 2024', text: 'Егор отличный преподаватель, занятия проходят легко и продуктивно, рада, что нашла его:) рекомендую на все сто, если хотите выучить словацкий язык', avatar: null },
  { name: 'Софья', date: '12 июля 2024', text: 'Лучший репетитор, занимаемся 2,5 месяца и уже отличные результаты, если вы хотите учить словацкий, это точно для вас', avatar: '/sofia.webp' },
  { name: 'Софья', date: '19 июня 2024', text: 'Егор замечательный репетитор, занималась с ним 3,5 месяца, заметила явные улучшения в знании языка, помогал подготовиться к экзаменам и с подачей приглашек, также многое рассказал о самой стране, об особенностях и нюансах, что было весьма полезно.', avatar: null },
]

export default function Home() {
  const { t } = useTranslation()
  const [currentSlide, setCurrentSlide] = useState(0)

  const advantages = [
    { key: 'online', icon: Globe },
    { key: 'teachers', icon: Users },
    { key: 'admission', icon: GraduationCap },
    { key: 'schedule', icon: Clock },
  ] as const

  const courseLevels = ['a0a1', 'a2b1', 'b2plus'] as const
  const courseColors = [
    'from-blue-600 to-blue-500',
    'from-emerald-600 to-emerald-500',
    'from-violet-600 to-violet-500',
  ]

  return (
    <div>
      {/* Hero — clean, modern */}
      <section className="relative bg-dark text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src="/mainfontv2.png" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none select-none" draggable="false" />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-sm text-white/70 mb-6 backdrop-blur-sm border border-white/10">
              <Globe className="w-3.5 h-3.5" />
              Онлайн-школа словацкого языка
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold mb-5 leading-[1.1] tracking-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg sm:text-xl text-white/60 leading-relaxed mb-10 max-w-lg">
              {t('hero.description')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 text-center">
                <div className="text-3xl font-bold text-white mb-2">300+</div>
                <div className="text-xs text-white/60 leading-relaxed">{t('hero.stats.students')}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 text-center">
                <div className="text-3xl font-bold text-white mb-2">95%</div>
                <div className="text-xs text-white/60 leading-relaxed">{t('hero.stats.admitted')}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 text-center">
                <div className="text-3xl font-bold text-white mb-2">6</div>
                <div className="text-xs text-white/60 leading-relaxed">{t('hero.stats.universities')}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 text-center">
                <div className="text-3xl font-bold text-white mb-2">5+</div>
                <div className="text-xs text-white/60 leading-relaxed">{t('hero.stats.experience')}</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-500 transition-all duration-200 shadow-lg shadow-primary-600/30"
              >
                {t('hero.cta')}
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/15 transition-all duration-200 backdrop-blur-sm border border-white/10"
              >
                {t('courses_preview.view_all')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages — clean cards */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark tracking-tight mb-3">
              {t('advantages.title')}
            </h2>
            <p className="text-muted max-w-md mx-auto">
              {t('advantages.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {advantages.map(({ key, icon: Icon }, i) => (
              <div
                key={key}
                className={`group p-6 rounded-2xl bg-lighter border border-border-light hover:bg-white hover:border-border hover:shadow-lg transition-all duration-300 animate-fade-up ${i > 0 ? `animate-fade-up-delay-${Math.min(i, 3)}` : ''}`}
              >
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center mb-5 group-hover:bg-primary-100 transition-colors">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="font-semibold text-[15px] text-dark mb-2">{t(`advantages.${key}.title`)}</h3>
                <p className="text-sm text-muted leading-relaxed">{t(`advantages.${key}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* University logos */}
      <section className="py-16 sm:py-20 border-y border-border-light bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-muted uppercase tracking-wider mb-8">
            {t('universities.graduates_study')}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
            <div className="group p-4 border border-border-light rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white">
              <img src="/comenius-university-in-bratislava-logo.png" alt="Univerzita Komenského" className="h-16 object-contain opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="group p-4 border border-border-light rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white">
              <img src="/slovak-university-of-technology-in-bratislava-logo.png" alt="STU Bratislava" className="h-16 object-contain opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="group p-4 border border-border-light rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white">
              <img src="/university-of-economics-in-bratislava-logo.png" alt="EUBA" className="h-16 object-contain opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="group p-4 border border-border-light rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white">
              <img src="/technical-university-of-kosice-logo.png" alt="TUKE" className="h-16 object-contain opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="group p-4 border border-border-light rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white">
              <img src="/university-of-zilina-logo.png" alt="UNIZA" className="h-16 object-contain opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="group p-4 border border-border-light rounded-xl hover:border-primary-300 hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white">
              <img src="/trnava-university-logo.png" alt="Trnavská univerzita" className="h-16 object-contain opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </section>

      {/* About — asymmetric layout */}
      <section className="py-20 sm:py-24 bg-lighter">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="w-full lg:w-2/5">
              <div className="aspect-[4/5] bg-gradient-to-br from-primary-100 via-primary-50 to-blue-50 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <Globe className="w-12 h-12 text-primary-300 mx-auto mb-3" />
                  <span className="text-xs text-primary-400 font-medium">Photo</span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-3/5">
              <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-3 block">
                {t('about.title')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-dark tracking-tight mb-6 leading-tight">
                {t('about.subtitle_online')}
              </h2>
              <p className="text-muted leading-relaxed mb-6">
                {t('about.text')}
              </p>
              <Link
                to="/teachers"
                className="inline-flex items-center gap-2 text-primary-600 font-semibold text-[15px] hover:text-primary-700 transition-colors group"
              >
                {t('about.link_teachers')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Courses preview */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-dark tracking-tight mb-2">
                {t('courses_preview.title')}
              </h2>
              <p className="text-muted">Выберите подходящий уровень и начните обучение</p>
            </div>
            <Link
              to="/courses"
              className="hidden sm:inline-flex items-center gap-1.5 text-primary-600 font-semibold text-sm hover:text-primary-700 transition-colors group"
            >
              {t('courses_preview.view_all')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {courseLevels.map((level, i) => (
              <Link
                key={level}
                to="/courses"
                className="group rounded-2xl overflow-hidden border border-border-light hover:border-border hover:shadow-lg transition-all duration-300"
              >
                <div className={`bg-gradient-to-br ${courseColors[i]} px-6 py-5`}>
                  <h3 className="text-white font-bold text-lg">
                    {t(`courses.levels.${level}.name`)}
                  </h3>
                  <p className="text-white/70 text-sm mt-1">
                    {t('courses.duration')}: {t(`courses.levels.${level}.duration`)}
                  </p>
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted leading-relaxed mb-4">
                    {t(`courses.levels.${level}.description`)}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-primary-600 font-semibold text-sm group-hover:gap-2.5 transition-all">
                    Подробнее
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <Link
            to="/courses"
            className="sm:hidden mt-6 inline-flex items-center gap-1.5 text-primary-600 font-semibold text-sm"
          >
            {t('courses_preview.view_all')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-24 bg-lighter">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-dark tracking-tight mb-3">{t('testimonials.title')}</h2>
            <p className="text-muted max-w-md mx-auto">{t('testimonials.subtitle')}</p>
          </div>

          <div className="relative">
            {/* Navigation arrows */}
            <button
              onClick={() => setCurrentSlide((currentSlide - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-white border border-border-light shadow-lg flex items-center justify-center hover:bg-lighter transition-colors"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5 text-dark" />
            </button>
            <button
              onClick={() => setCurrentSlide((currentSlide + 1) % testimonials.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-white border border-border-light shadow-lg flex items-center justify-center hover:bg-lighter transition-colors"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5 text-dark" />
            </button>

            {/* Carousel */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {testimonials.map((review, i) => (
                  <div key={i} className="w-full flex-shrink-0 px-2">
                    <div className="bg-white rounded-2xl p-6 border border-border-light h-full">
                      <div className="flex items-center gap-1 mb-4">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="text-[15px] text-dark leading-relaxed mb-5 line-clamp-4">
                        {review.text}
                      </p>
                      <div className="flex items-center gap-3">
                        {review.avatar ? (
                          <img src={review.avatar} alt={review.name} className="w-9 h-9 rounded-full object-cover" />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-primary-50 flex items-center justify-center">
                            <span className="text-primary-600 font-semibold text-xs">{review.name[0]}</span>
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-medium text-dark">{review.name}</div>
                          <div className="text-xs text-muted">{review.date}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentSlide ? 'bg-primary-600 w-6' : 'bg-border'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA with steps */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-dark rounded-3xl px-8 sm:px-12 py-14 relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-600/20 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-primary-400/10 rounded-full blur-[60px]" />
            </div>

            <div className="relative">
              {/* Steps */}
              <div className="mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-white text-center tracking-tight mb-10">
                  {t('how_it_works.title')}
                </h2>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Step 1 */}
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary-600 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg">
                      1
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{t('how_it_works.step1_title')}</h3>
                    <p className="text-sm text-white/60">{t('how_it_works.step1_description')}</p>
                  </div>

                  {/* Arrow 1->2 */}
                  <div className="hidden md:block absolute top-8 left-[calc(33.33%-24px)] w-[48px]">
                    <svg className="w-12 h-6 text-primary-400" fill="none" viewBox="0 0 48 24">
                      <path d="M1 12h42m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>

                  {/* Step 2 */}
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary-600 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg">
                      2
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{t('how_it_works.step2_title')}</h3>
                    <p className="text-sm text-white/60">{t('how_it_works.step2_description')}</p>
                  </div>

                  {/* Arrow 2->3 */}
                  <div className="hidden md:block absolute top-8 left-[calc(66.66%-24px)] w-[48px]">
                    <svg className="w-12 h-6 text-primary-400" fill="none" viewBox="0 0 48 24">
                      <path d="M1 12h42m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>

                  {/* Step 3 */}
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-primary-600 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg">
                      3
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{t('how_it_works.step3_title')}</h3>
                    <p className="text-sm text-white/60">{t('how_it_works.step3_description')}</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="text-center pt-0">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
                  {t('cta.title')}
                </h3>
                <p className="text-white/50 max-w-md mx-auto mb-8">
                  {t('cta.description')}
                </p>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-500 transition-all duration-200 shadow-lg shadow-primary-600/30"
                >
                  {t('cta.button')}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
