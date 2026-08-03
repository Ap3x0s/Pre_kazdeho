import { useTranslation } from 'react-i18next'
import { Camera, Send, MessageCircle, Tv } from 'lucide-react'

const SOCIALS = {
  instagram: 'https://instagram.com/your_profile',
  telegram: 'https://t.me/your_admin_username',
  whatsapp: 'https://wa.me/your_phone_number',
  channel: 'https://t.me/your_channel',
}

const socialLinks = [
  { key: 'instagram', icon: Camera, href: SOCIALS.instagram },
  { key: 'telegram', icon: Send, href: SOCIALS.telegram },
  { key: 'whatsapp', icon: MessageCircle, href: SOCIALS.whatsapp },
  { key: 'channel', icon: Tv, href: SOCIALS.channel },
]

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-border-light bg-lighter">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-16 h-16 flex items-center justify-center overflow-hidden">
              <img src="/logoofschool.png" alt="" className="w-full h-full object-cover pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()} />
            </div>
            <span className="text-base font-semibold text-dark tracking-tight">Pre každého</span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ key, icon: Icon, href }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-muted hover:text-primary-600 hover:border-primary-200 hover:bg-primary-50 transition-all duration-200"
                title={t(`footer.${key}`)}
              >
                <Icon className="w-[18px] h-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-center text-sm text-muted">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  )
}
