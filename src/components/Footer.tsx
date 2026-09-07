import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import LangSwitcher from './LangSwitcher'
import { useLang } from '../contexts/lang'
import { strings } from '../i18n/strings'

const marqueeItems = ['UI/UX', '✦', 'BRANDING', '✦', 'LANDING PAGES', '✦', 'DESIGN SYSTEMS', '✦']

export default function Footer() {
  const { t, localizePath, lang } = useLang()

  const navLabel = lang === 'en' ? 'NAVIGATION' : 'NAVEGAÇÃO'
  const socialLabel = 'SOCIAL'
  const directLabel = lang === 'en' ? 'DIRECT CONTACT' : 'CONTATO DIRETO'
  const availableLabel = lang === 'en' ? 'AVAILABLE Q2/2026' : 'DISPONÍVEL Q2/2026'
  const rightsLabel = lang === 'en'
    ? '© 2026 · MALU KLEIN · ALL RIGHTS RESERVED'
    : '© 2026 · MALU KLEIN · TODOS OS DIREITOS RESERVADOS'
  const designedInLabel = lang === 'en'
    ? 'DESIGNED & BUILT IN RECIFE · PE'
    : 'DESIGNED & BUILT IN RECIFE · PE'
  const backToTopLabel = lang === 'en' ? 'BACK TO TOP' : 'VOLTAR AO TOPO'

  return (
    <footer className="relative border-t border-white/15 overflow-hidden">
      <div className="relative py-6 md:py-8 border-b border-white/15 overflow-hidden">
        <div className="flex whitespace-nowrap marquee-inner">
          {[...Array(4)].map((_, loop) => (
            <div key={loop} className="flex items-center gap-6 md:gap-10 pr-6 md:pr-10">
              {marqueeItems.map((item, i) => (
                <span
                  key={`${loop}-${i}`}
                  className={`font-display text-[clamp(1.5rem,3.5vw,3rem)] leading-none ${
                    item === '✦' ? 'text-pink' : 'text-white italic'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-20">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <Logo className="w-full max-w-[26rem] h-auto" strokeWidth={14} />
              </motion.div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <p className="font-label text-white-mute mb-4">{navLabel}</p>
                <ul className="space-y-3 font-display text-xl text-white">
                  <li><Link to={localizePath('/#sobre')} className="link-underline hover:text-lime transition">{t(strings.nav.sobre)}</Link></li>
                  <li><Link to={localizePath('/#portfolio')} className="link-underline hover:text-lime transition">{t(strings.nav.portfolio)}</Link></li>
                  <li><Link to={localizePath('/#servicos')} className="link-underline hover:text-lime transition">{t(strings.nav.servicos)}</Link></li>
                  <li><Link to={localizePath('/#processo')} className="link-underline hover:text-lime transition">{t(strings.nav.processo)}</Link></li>
                </ul>
              </div>
              <div>
                <p className="font-label text-white-mute mb-4">{socialLabel}</p>
                <ul className="space-y-3 font-display text-xl text-white">
                  <li><a href="https://www.behance.net/marialusak" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-lime transition">Behance ↗</a></li>
                  <li><a href="https://www.linkedin.com/in/mlkb/" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-lime transition">LinkedIn ↗</a></li>
                  <li><a href="https://instagram.com/designedbyklein" target="_blank" rel="noopener noreferrer" className="link-underline hover:text-lime transition">Instagram ↗</a></li>
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1">
                <p className="font-label text-white-mute mb-4">{directLabel}</p>
                <p className="font-display italic text-xl text-lime mb-3">
                  mlkbdesigner@gmail.com
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/20 font-label text-white-dim mb-4">
                  <span className="w-1.5 h-1.5 bg-lime rounded-full blink" />
                  {availableLabel}
                </div>
                <div className="mt-2">
                  <LangSwitcher />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-label text-white-mute">
            <span>{rightsLabel}</span>
            <span>{designedInLabel}</span>
            <Link to={localizePath('/')} className="link-underline hover:text-lime transition flex items-center gap-2">
              {backToTopLabel} <span>↑</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
