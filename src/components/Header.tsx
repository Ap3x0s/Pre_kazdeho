import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MessageCircle, Menu, X, ChevronDown } from 'lucide-react'

const TELEGRAM_URL = 'https://t.me/your_admin_username'

const languages = [
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'sk', label: 'Slovensky', short: 'SK' },
]

function LangDropdown({ i18n }: { i18n: any }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = languages.find((l) => l.code === i18n.language) || languages[0]

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-lighter border border-border-light hover:border-border transition-all duration-200"
      >
        <span className="text-sm font-semibold text-dark">{current.short}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-44 bg-white rounded-xl border border-border-light shadow-lg shadow-black/5 py-1.5 z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                i18n.changeLanguage(lang.code)
                setOpen(false)
              }}
              className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between ${
                i18n.language === lang.code
                  ? 'text-primary-600 bg-primary-50 font-semibold'
                  : 'text-dark hover:bg-lighter font-medium'
              }`}
            >
              <span>{lang.label}</span>
              {i18n.language === lang.code && (
                <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { to: '/', label: t('nav.home') },
    { to: '/teachers', label: t('nav.teachers') },
    { to: '/courses', label: t('nav.courses') },
    { to: '/admission', label: t('nav.admission') },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border-light">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-between h-[72px]">

          {/* Left: Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-[72px] h-[72px] flex items-center justify-center overflow-hidden">
              <img src="/logoofschool.png" alt="" className="w-full h-full object-cover pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()} />
            </div>
            <span className="text-lg font-semibold text-dark tracking-tight group-hover:text-primary-600 transition-colors">
              Pre každého
            </span>
          </Link>

          {/* Center: Navigation (desktop) */}
          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-4 py-2 rounded-lg text-[15px] font-medium transition-all duration-200 ${
                  isActive(item.to)
                    ? 'text-primary-600 bg-primary-50'
                    : 'text-muted hover:text-dark hover:bg-lighter'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Language + CTA (desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <LangDropdown i18n={i18n} />
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-all duration-200 shadow-sm shadow-primary-600/20"
            >
              <MessageCircle className="w-4 h-4" />
              {t('nav.contact')}
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 text-muted hover:text-dark rounded-lg hover:bg-lighter transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden border-t border-border-light bg-white transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="px-6 py-5 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-[15px] font-medium transition-colors ${
                isActive(item.to)
                  ? 'text-primary-600 bg-primary-50'
                  : 'text-muted hover:text-dark hover:bg-lighter'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="px-6 pb-5 flex items-center justify-between border-t border-border-light pt-4">
          <LangDropdown i18n={i18n} />
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-xl hover:bg-primary-700 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {t('nav.contact')}
          </a>
        </div>
      </div>
    </header>
  )
}
