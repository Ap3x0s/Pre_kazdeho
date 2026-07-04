import { useTranslation } from 'react-i18next'
import { ArrowRight, FileText, Calendar, Building2, HelpCircle } from 'lucide-react'
import Accordion from '../components/Accordion'

const TELEGRAM_URL = 'https://t.me/your_admin_username'

const universities = [
  {
    key: 'uk',
    logo: '/comenius-university-in-bratislava-logo.png',
    alt: 'Univerzita Komenského',
    students: '26 000',
    founded: '1919',
  },
  {
    key: 'stu',
    logo: '/slovak-university-of-technology-in-bratislava-logo.png',
    alt: 'STU',
    students: '12 000',
    founded: '1937',
  },
  {
    key: 'euba',
    logo: '/university-of-economics-in-bratislava-logo.png',
    alt: 'EUBA',
    students: '8 000',
    founded: '1940',
  },
  {
    key: 'tuke',
    logo: '/technical-university-of-kosice-logo.png',
    alt: 'TUKE',
    students: '16 000',
    founded: '1952',
  },
  {
    key: 'uniza',
    logo: '/university-of-zilina-logo.png',
    alt: 'UNIZA',
    students: '7 500',
    founded: '1953',
  },
  {
    key: 'truni',
    logo: '/trnava-university-logo.png',
    alt: 'Trnava University',
    students: '15 000',
    founded: '1992',
  },
]

const requirementKeys = ['language', 'diploma', 'passport', 'medical'] as const
const deadlineKeys = ['when_apply', 'exams', 'start'] as const

export default function Admission() {
  const { t } = useTranslation()

  return (
    <div>
      {/* Page header */}
      <section className="bg-lighter border-b border-border-light">
        <div className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-3 block">
            {t('admission.page_label')}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-dark tracking-tight mb-4">
            {t('admission.title')}
          </h1>
          <p className="text-muted max-w-xl leading-relaxed">
            {t('admission.subtitle')}
          </p>
        </div>
      </section>

      {/* Universities — moved to top */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-dark tracking-tight">{t('admission.universities')}</h2>
              <p className="text-sm text-muted">{t('admission.universities_subtitle')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {universities.map((uni) => (
              <div
                key={uni.key}
                className="bg-white rounded-2xl border border-border-light p-6 hover:border-border hover:shadow-lg transition-all duration-300"
              >
                {/* Logo + Name */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={uni.logo}
                    alt={uni.alt}
                    className="w-14 h-14 object-contain rounded-lg bg-lighter p-1.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-bold text-dark text-[15px] leading-snug">
                      {t(`admission.universities_list.${uni.key}.name`)}
                    </h3>
                    <p className="text-sm text-primary-600 font-medium mt-0.5">
                      {t(`admission.universities_list.${uni.key}.city`)}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {t(`admission.universities_list.${uni.key}.description`)}
                </p>

                {/* Programs tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {t(`admission.universities_list.${uni.key}.programs`, { returnObjects: true }).map((prog: string) => (
                    <span
                      key={prog}
                      className="px-2.5 py-1 bg-lighter rounded-md text-xs font-medium text-muted"
                    >
                      {prog}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 pt-3 border-t border-border-light text-xs text-muted">
                  <span>~{uni.students} {t('admission.students_count')}</span>
                  <span>{t('admission.founded_in')} {uni.founded}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two-column: Requirements + Deadlines */}
      <section className="py-16 sm:py-20 bg-lighter border-t border-border-light">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Requirements */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary-600" />
                </div>
                <h2 className="text-xl font-bold text-dark tracking-tight">{t('admission.requirements')}</h2>
              </div>
              <div className="space-y-3">
                {requirementKeys.map((key) => (
                  <Accordion key={key} title={t(`admission.requirements_items.${key}.title`)} className="bg-white !border-transparent">
                    <p>{t(`admission.requirements_items.${key}.content`)}</p>
                  </Accordion>
                ))}
              </div>
            </div>

            {/* Deadlines */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                </div>
                <h2 className="text-xl font-bold text-dark tracking-tight">{t('admission.deadlines')}</h2>
              </div>
              <div className="space-y-3">
                {deadlineKeys.map((key) => (
                  <Accordion key={key} title={t(`admission.deadlines_items.${key}.title`)} className="bg-white !border-transparent">
                    <p>{t(`admission.deadlines_items.${key}.content`)}</p>
                  </Accordion>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-dark rounded-3xl px-8 sm:px-12 py-14 text-center relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary-600/20 rounded-full blur-[80px]" />
              <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-primary-400/10 rounded-full blur-[60px]" />
            </div>
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-sm text-white/60 mb-5 backdrop-blur-sm border border-white/10">
                <HelpCircle className="w-3.5 h-3.5" />
                {t('admission.cta_free')}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
                {t('admission.cta_title')}
              </h2>
              <p className="text-white/50 max-w-md mx-auto mb-8">
                {t('admission.cta_description')}
              </p>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-500 transition-all duration-200 shadow-lg shadow-primary-600/30"
              >
                {t('admission.cta_button')}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
