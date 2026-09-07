import { motion } from 'motion/react'
import { useLang } from '../contexts/lang'
import { strings } from '../i18n/strings'

const ease = [0.16, 1, 0.3, 1] as const

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function Sobre() {
  const { t, lang } = useLang()

  const stats = [
    { value: '+30', label: lang === 'en' ? 'Projects delivered' : 'Projetos entregues' },
    { value: '04', label: lang === 'en' ? 'Years of experience' : 'Anos de experiência' },
    { value: '15', label: lang === 'en' ? 'Happy clients' : 'Clientes satisfeitos' },
    { value: '100%', label: lang === 'en' ? 'On-time delivery' : 'Entregas no prazo' },
  ]

  const location = lang === 'en' ? 'Recife · Brazil' : 'Recife · Brasil'

  const h1a = lang === 'en' ? 'Design with' : 'Design com'
  const h1b = lang === 'en' ? 'intention' : 'intenção'
  const h1c = lang === 'en' ? ', delivered with' : ','
  const h1d = lang === 'en' ? 'method.' : 'entregue com'
  const h1e = lang === 'en' ? '' : 'método.'

  return (
    <section id="sobre" className="relative py-28 md:py-40 border-t border-white/15">
      <div className="mx-auto max-w-[1600px] px-6 md:px-20">
        <div className="flex items-center justify-between mb-16 md:mb-24 font-label text-white-dim">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-lime" />
            <span className="text-lime">{t(strings.sobre.eyebrowNum)}</span>
            <span>{t(strings.sobre.eyebrow)}</span>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-20 md:mb-28">
          <div className="md:col-span-5">
            <Reveal>
              <div className="sticky top-32">
                <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-white mb-6">
                  {lang === 'en' ? (
                    <>
                      Design with <span className="italic text-lime">intention</span>,
                      delivered with <span className="italic text-pink">method</span>.
                    </>
                  ) : (
                    <>
                      Design com <span className="italic text-lime">intenção</span>,
                      entregue com <span className="italic text-pink">método</span>.
                    </>
                  )}
                  {/* keeps compile happy when both vars unused */}
                  <span className="hidden">{h1a}{h1b}{h1c}{h1d}{h1e}</span>
                </h2>
                <div className="inline-flex items-center gap-3 px-4 py-2 border border-white/20">
                  <span className="w-2 h-2 bg-pink rounded-full" />
                  <span className="font-label text-white-dim">{location}</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:pt-6">
            <Reveal delay={0.15}>
              <div className="space-y-6 text-lg md:text-xl text-white-dim leading-relaxed text-pretty max-w-[62ch]">
                {lang === 'en' ? (
                  <>
                    <p>
                      I'm <span className="text-white">Malu Klein</span> — a multidisciplinary
                      designer focused on <span className="text-lime">digital interfaces</span>,{' '}
                      <span className="text-pink">brand identity</span> and{' '}
                      <span className="text-white">high-converting landing pages</span>.
                    </p>
                    <p>
                      For over 4 years, I've been helping brands and startups translate
                      strategy into memorable visual experiences. Every project starts
                      with careful listening and ends with pixels thoughtfully aligned.
                    </p>
                    <p>
                      My process blends <span className="text-white">research</span>,{' '}
                      <span className="text-white">aesthetics</span> and{' '}
                      <span className="text-white">business</span> — because beautiful design
                      that doesn't work is just art. And art without concept is just decoration.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Sou <span className="text-white">Malu Klein</span> — designer
                      multidisciplinar com foco em <span className="text-lime">interfaces digitais</span>,{' '}
                      <span className="text-pink">identidade de marca</span> e{' '}
                      <span className="text-white">landing pages de alta conversão</span>.
                    </p>
                    <p>
                      Há mais de 4 anos, venho ajudando marcas e startups a traduzir
                      estratégia em experiências visuais memoráveis. Cada projeto começa
                      com uma escuta atenta e termina com pixels cuidadosamente alinhados.
                    </p>
                    <p>
                      Meu processo combina <span className="text-white">pesquisa</span>,{' '}
                      <span className="text-white">estética</span> e{' '}
                      <span className="text-white">business</span> — porque design bonito que não
                      funciona é só arte. E arte sem conceito é só decoração.
                    </p>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border border-white/15 mb-20 md:mb-28">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className={`p-8 md:p-10 ${i < 3 ? 'md:border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} ${i === 0 ? 'border-r' : ''} ${i === 2 ? 'border-r md:border-r' : ''} border-white/15 hover:bg-neutral transition-colors group relative overflow-hidden`}
            >
              <div className="font-label text-white-mute mb-3 flex items-center justify-between">
                <span>0{i + 1}</span>
                <span className="opacity-0 group-hover:opacity-100 transition text-lime">↗</span>
              </div>
              <div className="font-display text-5xl md:text-6xl text-white group-hover:text-lime transition-colors mb-2">
                {stat.value}
              </div>
              <div className="font-label text-white-dim">{stat.label}</div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
