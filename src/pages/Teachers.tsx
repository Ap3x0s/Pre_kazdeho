import { useTranslation } from 'react-i18next'
import Accordion from '../components/Accordion'

const teachers = [
  { name: 'Jana Nováková', years: 5, color: '#8b5cf6' },
  { name: 'Martin Kováč', years: 3, color: '#3b82f6' },
  { name: 'Eva Horváthová', years: 7, color: '#10b981' },
  { name: 'Peter Štúr', years: 4, color: '#ec4899' },
  { name: 'Lucia Majerová', years: 6, color: '#f59e0b' },
  { name: 'Tomáš Veselý', years: 2, color: '#f97316' },
]

export default function Teachers() {
  const { t } = useTranslation()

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
                  <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{ backgroundColor: teacher.color }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                      style={{ backgroundColor: teacher.color }}
                    >
                      {teacher.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-semibold text-dark text-[17px]">{teacher.name}</h3>
                  <p className="text-sm text-primary-600 font-medium mt-0.5 mb-4">
                    {teacher.years} {t('teachers.experience')}
                  </p>

                  <Accordion title={t('teachers.bio')} className="!border-border-light">
                    <p className="leading-relaxed">{t('teachers.placeholder_bio')}</p>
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
