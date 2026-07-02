import { useTranslation } from 'react-i18next'
import Accordion from '../components/Accordion'

export default function Teachers() {
  const { t } = useTranslation()

  const teachers = [
    {
      name: t('teacher_egor.name'),
      title: t('teacher_egor.title'),
      years: '5+',
      rating: 5.0,
      reviewsCount: 22,
      avatar: null,
      education: t('teacher_egor.education', { returnObjects: true }) as string[],
      experience: t('teacher_egor.experience', { returnObjects: true }) as string[],
      bio: t('teacher_egor.bio'),
      educationLabel: t('teacher_egor.education_label'),
      experienceLabel: t('teacher_egor.experience_label'),
    },
  ]

  return (
    <div>
      {/* Page header */}
      <section className="bg-lighter border-b border-border-light">
        <div className="max-w-5xl mx-auto px-6 py-16 sm:py-20">
          <span className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-3 block">
            Команда
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-dark tracking-tight mb-4">
            {t('teachers.title')}
          </h1>
          <p className="text-muted max-w-xl leading-relaxed">
            {t('teachers.subtitle')}
          </p>
        </div>
      </section>

      {/* Teachers grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {teachers.map((teacher) => (
              <div
                key={teacher.name}
                className="group bg-white rounded-2xl border border-border-light overflow-hidden hover:border-border hover:shadow-lg transition-all duration-300"
              >
                {/* Avatar area */}
                <div className="relative h-40 overflow-hidden">
                  <div className="absolute inset-0 opacity-[0.07] bg-primary-600" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    {teacher.avatar ? (
                      <img src={teacher.avatar} alt={teacher.name} className="w-20 h-20 rounded-2xl object-cover shadow-lg" />
                    ) : (
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg bg-primary-600">
                        {teacher.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-dark text-[17px]">{teacher.name}</h3>
                  <p className="text-sm text-primary-600 font-medium mt-0.5">
                    {teacher.title}
                  </p>
                  <div className="flex items-center gap-3 mt-2 mb-4">
                    <span className="text-sm text-muted">
                      {teacher.years} {t('teachers.experience')}
                    </span>
                    <span className="text-sm text-amber-600 font-medium flex items-center gap-1">
                      ★ {teacher.rating} ({teacher.reviewsCount})
                    </span>
                  </div>

                  <Accordion title={t('teachers.bio')} className="!border-border-light mb-3">
                    <p className="leading-relaxed mb-4">{teacher.bio}</p>
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-sm font-semibold text-dark mb-1">{teacher.educationLabel}</h4>
                        <ul className="text-sm text-muted space-y-1">
                          {teacher.education.map((edu, i) => (
                            <li key={i}>• {edu}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-dark mb-1">{teacher.experienceLabel}</h4>
                        <ul className="text-sm text-muted space-y-1">
                          {teacher.experience.map((exp, i) => (
                            <li key={i}>• {exp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Accordion>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
