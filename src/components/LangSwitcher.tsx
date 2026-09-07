import { useLang } from '../contexts/lang'

interface Props {
  className?: string
  compact?: boolean
}

export default function LangSwitcher({ className = '', compact = false }: Props) {
  const { lang, setLang } = useLang()

  const base = 'font-label transition-colors'
  const active = 'text-lime'
  const inactive = 'text-white-mute hover:text-white'
  const size = compact ? 'text-[0.65rem]' : 'text-xs'

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`} role="group" aria-label="Language">
      <button
        type="button"
        onClick={() => setLang('pt')}
        className={`${base} ${size} ${lang === 'pt' ? active : inactive}`}
        aria-pressed={lang === 'pt'}
      >
        PT
      </button>
      <span className={`${base} ${size} text-white-mute/40`}>/</span>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`${base} ${size} ${lang === 'en' ? active : inactive}`}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
    </div>
  )
}
