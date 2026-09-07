import { motion } from 'motion/react'
import { useLang } from '../../contexts/lang'

const ease = [0.16, 1, 0.3, 1] as const

const palette = [
  { name: 'PRIMARY', hex: '#FFB6A8' },
  { name: 'ACCENT', hex: '#FF6B6B' },
  { name: 'SUPPORT', hex: '#FFE5DA' },
  { name: 'INK', hex: '#1A1A1A' },
]

function SectionHeader({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-10 font-label text-white-dim">
      <span className="w-8 h-px bg-lime" />
      <span className="text-lime">[ {index} ]</span>
      <span>{label}</span>
    </div>
  )
}

export default function CatMatchCaseStudy({ coverUrl }: { coverUrl: string }) {
  const { lang } = useLang()

  const features = lang === 'en'
    ? [
        {
          n: '01',
          title: 'Search shelters by location',
          body: 'Users can search for shelters near their geographic area, making it easier to find a convenient one.',
        },
        {
          n: '02',
          title: 'Browse available kittens',
          body: 'Inside the platform, users can see which cats are available at each shelter, with basic info like age and traits.',
        },
        {
          n: '03',
          title: 'Adopt a new pet',
          body: 'Once a suitable cat is found, the user can follow the procedures inside the platform itself to take the pet home.',
        },
        {
          n: '04',
          title: 'Tips on caring for your new pet',
          body: 'Cards with info on cat care, especially designed for people with no prior experience.',
        },
      ]
    : [
        {
          n: '01',
          title: 'Procurar abrigos com base na localização',
          body: 'Os usuários podem pesquisar por abrigos próximos à sua área geográfica, tornando mais fácil encontrar um abrigo conveniente.',
        },
        {
          n: '02',
          title: 'Visualizar os gatinhos disponíveis',
          body: 'Dentro da plataforma, é possível ver quais gatos estão disponíveis em cada abrigo, com informações básicas como idade e características.',
        },
        {
          n: '03',
          title: 'Adotar um novo pet',
          body: 'Ao encontrar um gato adequado, o usuário pode seguir os procedimentos necessários pela própria plataforma para levar o pet para casa.',
        },
        {
          n: '04',
          title: 'Dicas de como cuidar do seu novo pet',
          body: 'Cards com informações sobre cuidados com gatos, especialmente desenvolvidos para pessoas sem experiência prévia.',
        },
      ]

  const l = lang === 'en'
    ? {
        problem: 'THE PROBLEM',
        goal: 'GOAL',
        palette: 'COLOR PALETTE',
        features: 'FEATURES',
        prototype: 'PROTOTYPE',
        problemH1a: 'Many',
        problemH1b: 'cats',
        problemH1c: 'few homes.',
        problemP1: 'In Recife, there are many cat shelters. However, these shelters struggle to sustain themselves due to',
        problemP2: 'the large number of cats yet to be adopted',
        problemP3: ', the',
        problemP4: 'lack of financial resources',
        problemP5: ', and',
        problemP6: 'difficult access to information',
        problemP7: 'about the cats living in these spaces.',
        goalH1: 'Connect cats in need of a home with people',
        goalH1Highlight1: 'willing to adopt',
        goalH1Middle: '— reducing the number of animals in shelters through an',
        goalH1Highlight2: 'accessible and convenient',
        goalH1End: 'platform.',
        paletteH1a: 'Warm',
        paletteH1b: 'welcoming',
        paletteH1c: 'tones.',
        paletteP: 'Palette inspired by warm tones that evoke warmth, without falling into the childlike look typical of the pet space.',
        featuresH1a: 'What the app',
        featuresH1b: 'does',
        featuresLabel: 'FEATURE',
        prototypeH1a: 'High',
        prototypeH1b: 'fidelity',
        prototypeP: 'Navigable prototype with full flows for search, cat profile, and adoption process. Primary research with veterinarians fed the information architecture and copy decisions.',
        prototypeAlt: 'CatMatch — prototype',
      }
    : {
        problem: 'O PROBLEMA',
        goal: 'OBJETIVO',
        palette: 'PALETA DE CORES',
        features: 'FEATURES',
        prototype: 'PROTÓTIPO',
        problemH1a: 'Muitos',
        problemH1b: 'gatos',
        problemH1c: 'poucos lares.',
        problemP1: 'No Recife, existe um grande número de abrigos para felinos. No entanto, esses abrigos enfrentam dificuldades em manter-se devido à',
        problemP2: 'grande quantidade de gatos ainda não adotados',
        problemP3: ', à',
        problemP4: 'falta de recursos financeiros',
        problemP5: ' e ao',
        problemP6: 'difícil acesso a informações',
        problemP7: 'sobre os felinos que habitam esses espaços.',
        goalH1: 'Conectar gatos que precisam de um lar com pessoas',
        goalH1Highlight1: 'dispostas a adotar',
        goalH1Middle: '— reduzindo o número de animais em abrigos por meio de uma plataforma',
        goalH1Highlight2: 'acessível e conveniente',
        goalH1End: '.',
        paletteH1a: 'Tons',
        paletteH1b: 'aconchegantes',
        paletteH1c: '.',
        paletteP: 'Paleta inspirada em tons quentes que evocam acolhimento, sem cair na infantilização típica do segmento pet.',
        featuresH1a: 'O que o app',
        featuresH1b: 'faz',
        featuresLabel: 'FEATURE',
        prototypeH1a: 'Alta',
        prototypeH1b: 'fidelidade',
        prototypeP: 'Protótipo navegável com fluxos completos de busca, perfil do gato e processo de adoção. Pesquisa primária com veterinários alimentou a arquitetura de informação e as decisões de copy.',
        prototypeAlt: 'CatMatch — protótipo',
      }

  return (
    <div className="relative bg-ink text-cream">
      <section className="relative py-24 md:py-36 border-t border-white/10">
        <div className="mx-auto max-w-[1600px] px-6 md:px-20">
          <SectionHeader index="01" label={l.problem} />

          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
            <div className="md:col-span-5">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease }}
                className="font-humane uppercase text-lime leading-[0.85]"
                style={{ fontSize: 'clamp(3.5rem, 9vw, 9rem)', letterSpacing: '0.025em' }}
              >
                {l.problemH1a}<br />
                <span className="text-pink italic font-display">{l.problemH1b}</span>,<br />
                {l.problemH1c}
              </motion.h2>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease, delay: 0.2 }}
                className="text-lg md:text-xl leading-relaxed text-white-dim"
              >
                {l.problemP1}{' '}
                <span className="text-white">{l.problemP2}</span>{l.problemP3}{' '}
                <span className="text-white">{l.problemP4}</span>{l.problemP5}{' '}
                <span className="text-white">{l.problemP6}</span>{' '}{l.problemP7}
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-36 border-t border-white/10 bg-[#0F0F0F]">
        <div className="mx-auto max-w-[1600px] px-6 md:px-20">
          <SectionHeader index="02" label={l.goal} />

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease }}
            className="font-display text-white leading-[0.95] tracking-tight max-w-5xl"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)' }}
          >
            {l.goalH1}{' '}
            <span className="italic text-lime">{l.goalH1Highlight1}</span>{' '}
            {l.goalH1Middle}{' '}
            <span className="italic text-pink">{l.goalH1Highlight2}</span>{l.goalH1End}
          </motion.h2>
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/10">
        <div className="mx-auto max-w-[1600px] px-6 md:px-20">
          <SectionHeader index="03" label={l.palette} />

          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end">
            <div className="md:col-span-4">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease }}
                className="font-humane uppercase text-white leading-[0.9]"
                style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', letterSpacing: '0.025em' }}
              >
                {l.paletteH1a}<br />
                <span className="italic text-lime">{l.paletteH1b}</span>{l.paletteH1c}
              </motion.h3>
              <p className="mt-6 text-white-dim leading-relaxed max-w-md">
                {l.paletteP}
              </p>
            </div>

            <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {palette.map((c, i) => (
                <motion.div
                  key={c.hex}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease, delay: i * 0.1 }}
                  className="group"
                >
                  <div
                    className="aspect-square w-full border-2 border-ink group-hover:border-lime transition-colors duration-300"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="mt-3 flex items-center justify-between font-label">
                    <span className="text-white">{c.name}</span>
                    <span className="text-white-mute">{c.hex}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-36 border-t border-white/10 bg-[#0F0F0F]">
        <div className="mx-auto max-w-[1600px] px-6 md:px-20">
          <SectionHeader index="04" label={l.features} />

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease }}
            className="font-humane uppercase text-white leading-[0.85] mb-16 md:mb-24"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 9rem)', letterSpacing: '0.025em' }}
          >
            {l.featuresH1a}<br />
            <span className="italic text-lime">{l.featuresH1b}</span>.
          </motion.h3>

          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {features.map((f, i) => (
              <motion.div
                key={f.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease, delay: i * 0.08 }}
                className="group relative p-7 md:p-9 border border-white/15 hover:border-lime transition-colors duration-300 bg-ink"
              >
                <div className="flex items-baseline justify-between mb-6 font-label">
                  <span className="text-lime text-base">{f.n} /</span>
                  <span className="text-white-mute">{l.featuresLabel}</span>
                </div>
                <h4 className="font-display text-2xl md:text-3xl text-white leading-tight mb-4">
                  {f.title}
                </h4>
                <p className="text-white-dim leading-relaxed">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 md:py-32 border-t border-white/10">
        <div className="mx-auto max-w-[1600px] px-6 md:px-20">
          <SectionHeader index="05" label={l.prototype} />

          <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start mb-16">
            <div className="md:col-span-5">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, ease }}
                className="font-humane uppercase text-white leading-[0.85]"
                style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', letterSpacing: '0.025em' }}
              >
                {l.prototypeH1a}<br />
                <span className="italic text-pink">{l.prototypeH1b}</span>.
              </motion.h3>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="text-white-dim leading-relaxed text-lg">
                {l.prototypeP}
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1, ease }}
            className="relative w-full overflow-hidden border border-white/10"
          >
            <img
              src={coverUrl}
              alt={l.prototypeAlt}
              className="w-full h-auto block"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
