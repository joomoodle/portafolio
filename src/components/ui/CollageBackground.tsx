import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import type { ReactNode } from 'react'

/* ---------- Tiles: small code-drawn mockups that echo the work on the site ---------- */

function Frame({ children, label, className = '' }: { children: ReactNode; label?: string; className?: string }) {
  return (
    <div className={`rounded-2xl border border-line bg-surface p-2 ${className}`}>
      {label && (
        <div className="flex items-center gap-1.5 px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
          <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
          <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
          <span className="ml-1.5 font-mono text-[10px] text-neutral-500">{label}</span>
        </div>
      )}
      <div className="rounded-xl bg-ink p-3">{children}</div>
    </div>
  )
}

const TerminalTile = () => (
  <Frame label="deploy.log">
    <ul className="space-y-1.5 font-mono text-[10px] text-neutral-400">
      <li>$ docker build -t api .</li>
      <li>$ gitlab-ci → stage: test <span className="text-emerald-400">ok</span></li>
      <li>$ cloud-run deploy <span className="text-emerald-400">ok</span></li>
      <li className="text-neutral-600">› 3 servicios en línea</li>
    </ul>
  </Frame>
)

const CodeTile = () => (
  <Frame label="OfertaService.cs">
    <pre className="font-mono text-[10px] leading-relaxed text-neutral-500">
      <span className="text-neutral-300">public async</span> Task&lt;Oferta&gt;{'\n'}
      {'  '}Generar(Solicitud s){'\n'}
      {'{'}{'\n'}
      {'  '}var score = <span className="text-emerald-400">await</span> _eval{'\n'}
      {'    '}.Calcular(s);{'\n'}
      {'  '}return Oferta.De(score);{'\n'}
      {'}'}
    </pre>
  </Frame>
)

const ChatTile = () => (
  <Frame label="whatsapp">
    <div className="space-y-2 text-[10px]">
      <p className="w-4/5 rounded-lg rounded-tl-none bg-raised px-2.5 py-1.5 text-neutral-300">Tu crédito fue aprobado ✓</p>
      <p className="ml-auto w-3/5 rounded-lg rounded-tr-none bg-emerald-400/15 px-2.5 py-1.5 text-emerald-300">¡Gracias!</p>
      <p className="w-2/3 rounded-lg rounded-tl-none bg-raised px-2.5 py-1.5 text-neutral-300">Firma aquí tu contrato</p>
    </div>
  </Frame>
)

const IdScanTile = () => (
  <Frame label="ocr.extraer(INE)">
    <div className="relative flex gap-3 overflow-hidden rounded-lg border border-line p-2.5">
      <div className="h-12 w-10 shrink-0 rounded-md bg-raised" />
      <div className="flex-1 space-y-1.5 pt-1">
        <div className="h-1.5 w-full rounded bg-line-strong" />
        <div className="h-1.5 w-4/5 rounded bg-line-strong" />
        <div className="h-1.5 w-3/5 rounded bg-emerald-400/40" />
        <div className="h-1.5 w-2/3 rounded bg-line-strong" />
      </div>
      <div className="absolute inset-x-0 top-1/2 h-px bg-emerald-400/60" />
    </div>
  </Frame>
)

const ChartTile = () => (
  <Frame label="dashboard">
    <div className="flex h-16 items-end gap-1.5">
      {[38, 52, 44, 70, 58, 82, 66, 94].map((h, i) => (
        <div key={i} className={`flex-1 rounded-sm ${i === 7 ? 'bg-emerald-400/70' : 'bg-line-strong'}`} style={{ height: `${h}%` }} />
      ))}
    </div>
    <p className="mt-2 font-mono text-[10px] text-neutral-500">solicitudes / semana</p>
  </Frame>
)

const PhoneTile = () => (
  <div className="mx-auto w-32 rounded-[22px] border border-line bg-surface p-1.5">
    <div className="space-y-2 rounded-[16px] bg-ink p-3">
      <div className="mx-auto h-1 w-8 rounded-full bg-line-strong" />
      <div className="mx-auto mt-2 h-10 w-10 rounded-full border-2 border-emerald-400/50" />
      <div className="mx-auto h-1.5 w-16 rounded bg-line-strong" />
      <div className="mx-auto h-1.5 w-12 rounded bg-line" />
      <div className="mt-3 rounded-full bg-white/90 py-1 text-center text-[9px] font-semibold text-black">Face ID</div>
    </div>
  </div>
)

const ChipsTile = () => (
  <div className="flex flex-wrap gap-1.5">
    {['ASP.NET Core', 'React Native', 'Docker', 'AWS', 'OCR', 'Veridas', 'SQL Server'].map((t) => (
      <span key={t} className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] text-neutral-400">
        {t}
      </span>
    ))}
  </div>
)

const StatusTile = () => (
  <Frame>
    <ul className="space-y-2 font-mono text-[10px]">
      {[
        ['registro', '201'],
        ['biometría', 'ok'],
        ['oferta', 'ok'],
        ['firma', 'ok'],
      ].map(([k, v]) => (
        <li key={k} className="flex justify-between text-neutral-400">
          {k}
          <span className="text-emerald-400">{v}</span>
        </li>
      ))}
    </ul>
  </Frame>
)

const TILES = [TerminalTile, PhoneTile, CodeTile, ChipsTile, ChatTile, ChartTile, IdScanTile, StatusTile]

// Each column starts at a different tile so neighbours never line up
const COLUMNS = [0, 3, 5, 2, 6].map((offset) => [...TILES.slice(offset), ...TILES.slice(0, offset)])

/* ---------- Layout ---------- */

function Column({
  tiles,
  progress,
  direction,
  distance,
  className = '',
}: {
  tiles: typeof TILES
  progress: MotionValue<number>
  direction: 1 | -1
  distance: number
  className?: string
}) {
  const range = direction === -1 ? ['0%', `-${distance}%`] : [`-${distance}%`, '0%']
  const y = useTransform(progress, [0, 1], range)
  // Repeat the set so the column always covers the viewport while it travels
  const repeated = [...tiles, ...tiles, ...tiles]

  return (
    <motion.div style={{ y }} className={`flex flex-col gap-4 will-change-transform ${className}`}>
      {repeated.map((Tile, i) => (
        <Tile key={i} />
      ))}
    </motion.div>
  )
}

export function CollageBackground() {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 30, mass: 0.4 })
  const progress = reduceMotion ? scrollYProgress : smooth
  const distance = reduceMotion ? 0 : 60

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{
        // Dim the center so text stays readable, without erasing it
        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(0,0,0,0.3) 0%, black 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(0,0,0,0.3) 0%, black 80%)',
      }}
    >
      <div className="absolute -inset-x-[15%] -top-[20%] grid h-[140%] -rotate-6 grid-cols-2 gap-4 opacity-[var(--collage-opacity)] sm:grid-cols-3 lg:grid-cols-5">
        {COLUMNS.map((tiles, i) => (
          <Column
            key={i}
            tiles={tiles}
            progress={progress}
            direction={i % 2 === 0 ? -1 : 1}
            distance={distance - (i % 3) * 8}
            className={i >= 3 ? 'hidden lg:flex' : i === 2 ? 'hidden sm:flex' : ''}
          />
        ))}
      </div>
    </div>
  )
}
