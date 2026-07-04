import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ru from './i18n/ru.json'
import en from './i18n/en.json'
import sk from './i18n/sk.json'

i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en },
    sk: { translation: sk },
  },
  lng: 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
})

export default i18n
