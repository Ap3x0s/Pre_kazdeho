import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Globe, GraduationCap, Users, Clock, ArrowRight, Star } from 'lucide-react'

const TELEGRAM_URL = 'https://t.me/your_admin_username'

export default function Home() {
  const { t } = useTranslation()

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
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-400/10 rounded-full blur-[100px]" />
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
              Мы создали условия для комфортного и эффективного обучения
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
                Изучайте словацкий язык с лучшими преподавателями онлайн
              </h2>
              <p className="text-muted leading-relaxed mb-6">
                {t('about.text')}
              </p>
              <Link
                to="/teachers"
                className="inline-flex items-center gap-2 text-primary-600 font-semibold text-[15px] hover:text-primary-700 transition-colors group"
              >
                Познакомиться с преподавателями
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
            <h2 className="text-2xl sm:text-3xl font-bold text-dark tracking-tight mb-3">Отзывы студентов</h2>
            <p className="text-muted max-w-md mx-auto">Что говорят наши ученики об обучении</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Анна К.', text: 'Отличные преподаватели и удобный формат. За 3 месяца я смогла свободно общаться на словацком.' },
              { name: 'Дмитрий С.', text: 'Помогли с поступлением в УК в Братиславе. Поддержка на каждом этапе — рекомендую!' },
              { name: 'Елена М.', text: 'Гибкий график, что очень важно при работе. Материалы качественные, обратная связь быстрая.' },
            ].map((review, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-border-light"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-[15px] text-dark leading-relaxed mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary-50 flex items-center justify-center">
                    <span className="text-primary-600 font-semibold text-xs">{review.name[0]}</span>
                  </div>
                  <span className="text-sm font-medium text-dark">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-dark rounded-3xl px-8 sm:px-12 py-14 text-center relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-600/20 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-primary-400/10 rounded-full blur-[60px]" />
            </div>
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
                Готовы начать изучение словацкого?
              </h2>
              <p className="text-white/50 max-w-md mx-auto mb-8">
                Запишитесь на бесплатную консультацию и мы подберём для вас оптимальную программу обучения
              </p>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-500 transition-all duration-200 shadow-lg shadow-primary-600/30"
              >
                Получить консультацию
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
