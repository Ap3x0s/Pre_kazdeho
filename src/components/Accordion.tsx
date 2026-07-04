import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface AccordionProps {
  title: string
  children: React.ReactNode
  defaultOpen?: boolean
  className?: string
}

export default function Accordion({ title, children, defaultOpen = false, className = '' }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className={`border border-border-light rounded-xl overflow-hidden transition-all duration-200 ${isOpen ? 'shadow-sm' : ''} ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-lighter/50 transition-colors group"
      >
        <span className="font-medium text-[15px] text-dark pr-4">{title}</span>
        <ChevronDown
          className={`w-[18px] h-[18px] text-muted shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        <div className="accordion-inner">
          <div className="px-5 py-4 text-[15px] text-muted leading-relaxed border-t border-border-light">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
