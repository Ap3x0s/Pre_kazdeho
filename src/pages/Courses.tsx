import { useTranslation } from 'react-i18next'
import { ArrowRight, Check, Clock, Video, BookOpen, Users, Trophy, Headphones } from 'lucide-react'
import Accordion from '../components/Accordion'

const TELEGRAM_URL = 'https://t.me/your_admin_username'

const courses = [
  {
    key: 'a0a1' as const,
    level: 'A0–A1',
    icon: BookOpen,
    featureKeys: ['small_groups', 'listening', 'certificate'] as const,
    colorClasses: {
      accent: 'bg-blue-600',
      accentLight: 'bg-blue-50',
      text: 'text-blue-600',
      tag: 'bg-blue-50 text-blue-700',
      cta: 'bg-blue-600 hover:bg-blue-700',
      progressBg: 'bg-blue-100',
      progressFill: 'bg-blue-600',
    },
    progress: 33,
  },
  {
    key: 'a2b1' as const,
    level: 'A2–B1',
    icon: Trophy,
    featureKeys: ['speaking', 'exam_prep', 'partner_exercises'] as const,
    colorClasses: {
      accent: 'bg-emerald-600',
      accentLight: 'bg-emerald-50',
      text: 'text-emerald-600',
      tag: 'bg-emerald-50 text-emerald-700',
      cta: 'bg-emerald-600 hover:bg-emerald-700',
      progressBg: 'bg-emerald-100',
      progressFill: 'bg-emerald-600',
    },
    progress: 66,
  },
  {
    key: 'b2plus' as const,
    level: 'B2+',
    icon: Headphones,
    featureKeys: ['academic', 'uni_prep', 'media_analysis'] as const,
    colorClasses: {
      accent: 'bg-violet-600',
      accentLight: 'bg-violet-50',
      text: 'text-violet-600',
      tag: 'bg-violet-50 text-violet-700',
      cta: 'bg-violet-600 hover:bg-violet-700',
      progressBg: 'bg-violet-100',
      progressFill: 'bg-violet-600',
    },
    progress: 100,
  },
]

const featureIcons: Record<string, typeof BookOpen> = {
  small_groups: Users,
  listening: Headphones,
  certificate: Trophy,
  speaking: Video,
  exam_prep: BookOpen,
  partner_exercises: Users,
  academic: BookOpen,
  uni_prep: Trophy,
  media_analysis: Video,
}

const faqKeys = ['how', 'book', 'miss'] as const

export default function Courses() {
  const { t } = useTranslation()

  return (
    <div>
      {/* Page header */}
      <section className="bg-lighter border-b border-border-light">
        <div className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-3 block">
            {t('courses_page.subtitle_label')}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-dark tracking-tight mb-4">
            {t('courses.title')}
          </h1>
          <p className="text-muted max-w-xl leading-relaxed">
            {t('courses.subtitle')}
          </p>
        </div>
      </section>

      {/* Course cards */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="space-y-8">
            {courses.map(({ key, level, colorClasses, icon: Icon, featureKeys, progress }) => (
              <div
                key={key}
                className="bg-white rounded-2xl border border-border-light overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className={`h-1.5 ${colorClasses.accent}`} />

                <div className="p-6 sm:p-8">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left: main info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${colorClasses.tag}`}>
                          {level}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-dark tracking-tight mb-2">
                        {t(`courses.levels.${key}.name`)}
                      </h2>
                      <p className="text-[15px] text-muted leading-relaxed mb-6 max-w-lg">
                        {t(`courses.levels.${key}.description`)}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${colorClasses.tag}`}>
                          <Clock className="w-3.5 h-3.5" />
                          {t(`courses.levels.${key}.duration`)}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-primary-50 text-primary-700">
                          <Video className="w-3.5 h-3.5" />
                          {t('courses.online')}
                        </span>
                      </div>

                      {/* Feature pills */}
                      <div className="flex flex-wrap gap-3 mb-6">
                        {featureKeys.map((fKey) => {
                          const FIcon = featureIcons[fKey]
                          return (
                            <div key={fKey} className={`flex items-center gap-2 px-3.5 py-2 rounded-xl ${colorClasses.accentLight}`}>
                              <FIcon className={`w-4 h-4 ${colorClasses.text}`} />
                              <span className="text-sm font-medium text-dark">{t(`courses.features.${fKey}`)}</span>
                            </div>
                          )
                        })}
                      </div>

                      <Accordion title={t('courses.program')} className="mb-3">
                        <ul className="space-y-2.5">
                          {(t(`courses.levels.${key}.program`, { returnObjects: true }) as string[]).map((item, j) => (
                            <li key={j} className="flex items-start gap-2.5">
                              <div className={`w-5 h-5 rounded-full ${colorClasses.accentLight} flex items-center justify-center shrink-0 mt-0.5`}>
                                <Check className={`w-3 h-3 ${colorClasses.text}`} />
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </Accordion>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Accordion title={t('courses.schedule')}>
                          <p>{t(`courses.levels.${key}.schedule`)}</p>
                        </Accordion>
                        <Accordion title={t('courses.price')}>
                          <p className={`${colorClasses.text} font-medium`}>{t('courses.price_info')}</p>
                        </Accordion>
                      </div>
                    </div>

                    {/* Right: CTA sidebar */}
                    <div className="lg:w-64 shrink-0">
                      <div className={`rounded-2xl ${colorClasses.accentLight} p-6 flex flex-col items-center text-center lg:sticky lg:top-24`}>
                        <div className={`w-14 h-14 rounded-2xl ${colorClasses.accent} flex items-center justify-center mb-4`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="font-bold text-dark mb-1">{t(`courses.levels.${key}.name`)}</h3>
                        <p className="text-sm text-muted mb-1">{t(`courses.levels.${key}.duration`)}</p>

                        <div className={`w-full h-1.5 rounded-full ${colorClasses.progressBg} my-4`}>
                          <div className={`h-1.5 rounded-full ${colorClasses.progressFill}`} style={{ width: `${progress}%` }} />
                        </div>
                        <p className="text-xs text-muted mb-6">{t('courses.difficulty')}</p>

                        <a
                          href={TELEGRAM_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 ${colorClasses.cta} text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-sm`}
                        >
                          {t('courses.signup')}
                          <ArrowRight className="w-4 h-4" />
                        </a>
                        <p className="text-xs text-muted mt-3">{t('courses.first_free')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-lighter border-t border-border-light">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
              <Headphones className="w-5 h-5 text-primary-600" />
            </div>
            <h2 className="text-xl font-bold text-dark tracking-tight">{t('courses.faq')}</h2>
          </div>
          <div className="space-y-3">
            {faqKeys.map((key) => (
              <Accordion key={key} title={t(`courses.faq_items.${key}`)} className="bg-white">
                <p>{t(`courses.faq_items.${key}_answer`)}</p>
              </Accordion>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
