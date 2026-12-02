import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { Github, Linkedin } from './brand-icons'
import CountUp from './components/rb/CountUp/CountUp.jsx'
import AnimatedContent from './components/rb/AnimatedContent/AnimatedContent.jsx'
import Magnet from './components/rb/Magnet/Magnet.jsx'
import GradientText from './components/rb/GradientText/GradientText.jsx'
import RotatingText from './components/rb/RotatingText/RotatingText.jsx'
import ClickSpark from './components/rb/ClickSpark/ClickSpark.jsx'
import { awards, experience, languages, profile, projects, research, skills, stats } from './data'

const NAV = [
  { href: '#research', label: 'Research' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
]

// Candy accent rotation used across cards.
const ACCENTS = [
  { solid: 'var(--color-pink)', soft: 'var(--color-pink-soft)' },
  { solid: 'var(--color-sky)', soft: 'var(--color-sky-soft)' },
  { solid: 'var(--color-sun)', soft: 'var(--color-sun-soft)' },
  { solid: 'var(--color-mint)', soft: 'var(--color-mint-soft)' },
  { solid: 'var(--color-grape)', soft: 'var(--color-grape-soft)' },
]

const AWARD_ICONS = ['🏆', '🎓', '⚡', '🌏']

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

const ROTATING = ['LLM agents', 'RAG pipelines', 'medical AI', 'research']

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <AnimatedContent distance={28} duration={0.65} ease="back.out(1.6)" delay={delay} threshold={0.12} className={className}>
      {children}
    </AnimatedContent>
  )
}

function Star({ className = '', color = 'var(--color-sun)', size = 28, style }: { className?: string; color?: string; size?: number; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 1.5c.6 4.6 1.9 7.4 4 8.6 1.7 1 4 1.4 6.5 1.9-4.6.6-7.4 1.9-8.6 4-1 1.7-1.4 4-1.9 6.5-.6-4.6-1.9-7.4-4-8.6-1.7-1-4-1.4-6.5-1.9 4.6-.6 7.4-1.9 8.6-4 1-1.7 1.4-4 1.9-6.5Z"
        fill={color}
        stroke="var(--color-ink)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Metric({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <div className="mt-4 inline-flex w-fit items-baseline gap-2.5 rounded-2xl border-[2.5px] border-ink px-4 py-2 shadow-[3px_3px_0_0_var(--color-ink)]" style={{ background: color }}>
      <span className="font-display text-[28px] font-bold leading-none text-ink">{value}</span>
      <span className="text-[14px] font-bold text-ink-soft">{label}</span>
    </div>
  )
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border-2 border-ink/15 bg-paper px-2.5 py-0.5 font-mono text-[12px] leading-5 text-ink-soft">
      {children}
    </span>
  )
}

function SectionHeading({ kicker, title, lead, color }: { kicker: string; title: ReactNode; lead?: string; color: string }) {
  return (
    <Reveal>
      <div className="mb-10 max-w-2xl">
        <span className="sticker mb-4 -rotate-2" style={{ background: color }}>
          ✦ {kicker}
        </span>
        <h2 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.01em] text-ink sm:text-[46px]">{title}</h2>
        {lead && <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{lead}</p>}
      </div>
    </Reveal>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4">
      <nav
        className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border-[2.5px] border-ink bg-white/90 pl-3 pr-2 backdrop-blur transition-shadow duration-200 ${
          scrolled || open ? 'shadow-[4px_4px_0_0_var(--color-ink)]' : 'shadow-[2px_2px_0_0_var(--color-ink)]'
        }`}
        aria-label="Main"
      >
        <a href="#top" className="flex items-center gap-2 font-display text-[17px] font-semibold text-ink">
          <img src="./favicon.svg" alt="" width={30} height={30} />
          Chi Vu
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="rounded-full px-3.5 py-2 text-[15px] font-bold text-ink-soft transition-colors hover:bg-sun-soft hover:text-ink">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} className="btn hidden !py-1.5 !text-[14px] md:inline-flex" style={{ background: 'var(--color-pink)', color: '#fff' }}>
          Say hi ✦
        </a>
        <button
          type="button"
          className="rounded-full p-2.5 text-ink md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <ul className="panel mx-auto mt-2 max-w-5xl p-3 md:hidden">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-[16px] font-bold text-ink hover:bg-sun-soft">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

function ProfileCard() {
  const rows = [
    { k: 'CLASS', v: 'AI Engineer' },
    { k: 'GUILD', v: 'HUST · Việt–Pháp' },
    { k: 'MAIN QUEST', v: 'Trustworthy LLM agents' },
    { k: 'LANGS', v: 'VI · EN · FR' },
  ]
  const bars = [
    { k: 'GPA', label: '3.47 / 4', pct: 87, color: 'var(--color-pink)' },
    { k: 'PROJECTS', label: '4 shipped', pct: 80, color: 'var(--color-sky)' },
    { k: 'IELTS', label: '7.0 / 9', pct: 78, color: 'var(--color-mint)' },
  ]
  return (
    <div className="relative mx-auto w-full max-w-[380px] pt-6">
      <div className="wiggle absolute -left-2 top-0 z-10 rounded-[18px] border-[2.5px] border-ink bg-white px-4 py-2 font-display text-[17px] font-semibold shadow-[3px_3px_0_0_var(--color-ink)]">
        Yoroshiku! ✦
        <span className="absolute -bottom-[10px] left-7 size-4 rotate-45 border-b-[2.5px] border-r-[2.5px] border-ink bg-white" aria-hidden="true" />
      </div>
      <div className="panel rotate-[2deg] overflow-hidden">
        <div
          className="relative h-36 border-b-[2.5px] border-ink"
          style={{ background: 'linear-gradient(135deg, var(--color-sky) 0%, var(--color-grape) 55%, var(--color-pink) 100%)' }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{ backgroundImage: 'radial-gradient(#fff 1.4px, transparent 1.5px)', backgroundSize: '12px 12px' }}
            aria-hidden="true"
          />
          <span className="absolute right-3 top-3 rounded-full border-2 border-ink bg-sun px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">LV. 21</span>
          <div className="absolute -bottom-10 left-5 grid size-20 place-items-center rounded-full border-[2.5px] border-ink bg-sun font-display text-[28px] font-bold text-ink shadow-[3px_3px_0_0_var(--color-ink)]">
            VU
          </div>
        </div>
        <div className="px-5 pb-5 pt-12">
          <p className="font-display text-[24px] font-semibold leading-tight">{profile.name}</p>
          <p className="text-[14px] font-bold text-ink-muted">@Chivu171 · {profile.location}</p>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[13px]">
            {rows.map((r) => (
              <div key={r.k} className="contents">
                <dt className="font-mono text-[11px] leading-5 text-ink-muted">{r.k}</dt>
                <dd className="font-bold leading-5 text-ink">{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 space-y-2.5">
            {bars.map((b) => (
              <div key={b.k}>
                <div className="mb-1 flex justify-between font-mono text-[11px] text-ink-soft">
                  <span>{b.k}</span>
                  <span>{b.label}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full border-2 border-ink bg-paper">
                  <div className="h-full rounded-full border-r-2 border-ink" style={{ width: `${b.pct}%`, background: b.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const reduced = useReducedMotion()
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <Star className="floaty absolute left-[6%] top-28 hidden md:block" color="var(--color-sun)" size={34} />
      <Star
        className="floaty absolute right-[7%] top-24"
        color="var(--color-pink)"
        size={26}
        style={{ animationDelay: '-1.5s', '--r': '15deg' } as CSSProperties}
      />
      <Star className="floaty absolute bottom-16 left-[46%] hidden md:block" color="var(--color-sky)" size={22} style={{ animationDelay: '-3s' }} />
      <div className="pointer-events-none absolute -right-24 top-10 -z-10 size-[420px] rounded-full bg-pink-soft blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 bottom-0 -z-10 size-[380px] rounded-full bg-sky-soft blur-3xl" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-16 pt-32 sm:px-8 md:pt-40 lg:grid-cols-[1.25fr_1fr] lg:pb-24">
        <div>
          <span className="sticker -rotate-1 bg-mint-soft">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-mint" />
            </span>
            {profile.available}
          </span>
          <h1 className="mt-6 text-[46px] font-semibold leading-[1.04] tracking-[-0.02em] text-ink sm:text-[64px] lg:text-[72px]">
            <span className="block">
              Hi, I'm{' '}
              <GradientText colors={['#ff4fa3', '#8b5cf6', '#3cc4ff', '#ff4fa3']} animationSpeed={6} className="!inline-flex">
                Vu
              </GradientText>
              !
            </span>
            <span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[30px] leading-tight sm:text-[40px] lg:text-[44px]">
              I build
              {reduced ? (
                <span className="rounded-2xl border-[2.5px] border-ink bg-sun px-3 py-0.5 shadow-[4px_4px_0_0_var(--color-ink)] sm:px-4">
                  {ROTATING[0]}
                </span>
              ) : (
                <RotatingText
                  texts={ROTATING}
                  mainClassName="overflow-hidden rounded-2xl border-[2.5px] border-ink bg-sun px-3 py-0.5 shadow-[4px_4px_0_0_var(--color-ink)] sm:px-4"
                  staggerFrom="last"
                  staggerDuration={0.025}
                  rotationInterval={2200}
                  splitLevelClassName="overflow-hidden pb-1"
                />
              )}
            </span>
            <span className="mt-1 block text-[30px] leading-tight sm:text-[40px] lg:text-[44px]">you can actually trust.</span>
          </h1>
          <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-ink-soft sm:text-[18px]">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Magnet padding={50} magnetStrength={4}>
              <a href="#projects" className="btn" style={{ background: 'var(--color-pink)', color: '#fff' }}>
                See my work <ArrowUpRight size={17} strokeWidth={2.6} />
              </a>
            </Magnet>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
              <Github size={17} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn text-ink" style={{ background: 'var(--color-sky-soft)' }}>
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
        </div>
        <Reveal delay={0.15}>
          <ProfileCard />
        </Reveal>
      </div>
    </section>
  )
}

function Marquee() {
  const words = ['LLM AGENTS', 'RAG', 'MULTI-AGENT', 'NLP', 'COMPUTER VISION', 'FASTAPI', 'LANGGRAPH', 'RESEARCH']
  const row = [...words, ...words]
  return (
    <div className="relative -mx-4 -rotate-[1.5deg] overflow-hidden border-y-[2.5px] border-ink bg-sun py-3" aria-hidden="true">
      <div className="marquee-track flex w-max">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-6 px-3 font-display text-[22px] font-semibold text-ink">
            {w}
            <Star size={20} color={i % 2 ? 'var(--color-pink)' : '#fff'} />
          </span>
        ))}
      </div>
    </div>
  )
}

function Stats() {
  const reduced = useReducedMotion()
  return (
    <section aria-label="Highlights" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => {
          const a = ACCENTS[i % ACCENTS.length]
          return (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="panel panel-hover h-full p-5" style={{ background: a.soft }}>
                <p className="font-display text-[38px] font-bold leading-none tabular-nums text-ink">
                  {reduced ? s.value.toLocaleString('en-US', { minimumFractionDigits: s.decimals, maximumFractionDigits: s.decimals }) : <CountUp to={s.value} decimals={s.decimals} duration={1.6} separator="," />}
                  <span style={{ color: i === 2 ? 'var(--color-ink)' : a.solid }}>{s.suffix}</span>
                </p>
                <p className="mt-2 text-[14px] font-bold leading-snug text-ink-soft">{s.label}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Research() {
  return (
    <section id="research" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        kicker="Research arc"
        color="var(--color-pink-soft)"
        title={
          <>
            I test ideas properly,{' '}
            <span className="marker" style={{ '--mk': 'var(--color-pink-soft)' } as CSSProperties}>
              even when they fail.
            </span>
          </>
        }
        lead="My research is about evaluating LLM systems honestly: fix the plan first, compare fairly, and report what actually happened."
      />
      <div className="grid gap-6 lg:grid-cols-5">
        {research.map((r, i) => {
          const a = ACCENTS[i === 0 ? 4 : 1]
          return (
            <Reveal key={r.title} delay={i * 0.08} className={i === 0 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <article className="panel panel-hover flex h-full flex-col overflow-hidden">
                <div className="border-b-[2.5px] border-ink px-6 py-3" style={{ background: a.soft }}>
                  <p className="font-mono text-[12px] text-ink-soft">{r.tag}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[23px] font-semibold leading-snug text-ink">{r.title}</h3>
                  <p className="mt-1 text-[14px] font-bold text-ink-muted">{r.subtitle}</p>
                  {r.metric && <Metric value={r.metric.value} label={r.metric.label} color={a.soft} />}
                  <ul className="mt-5 space-y-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                        <Star size={16} color={a.solid} className="mt-1 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {r.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

const PIPELINE = [
  { step: 'Lab report photo', note: 'image or scan of the result sheet', color: 'var(--color-sky)' },
  { step: 'OCR + Vision-LLM', note: 'extract test values and ranges', color: 'var(--color-grape)' },
  { step: 'Hybrid retrieval', note: 'keyword + dense search (RAG)', color: 'var(--color-mint)' },
  { step: 'LangGraph agent', note: 'explain each result in context', color: 'var(--color-sun)' },
  { step: 'Human review', note: 'safeguard against unreliable answers', color: 'var(--color-pink)' },
  { step: 'Plain-language result', note: 'readable by patients, not just doctors', color: 'var(--color-ink)' },
]

function Pipeline() {
  return (
    <figure className="rounded-[18px] border-[2.5px] border-dashed border-ink/40 bg-paper p-5" aria-label="LumiLab pipeline">
      <figcaption className="mb-4 font-mono text-[12px] text-ink-muted">how LumiLab works ↓</figcaption>
      <ol className="relative space-y-3">
        <span className="absolute bottom-4 left-[11px] top-4 w-[2.5px] bg-ink/20" aria-hidden="true" />
        {PIPELINE.map((s, i) => (
          <li key={s.step} className="relative flex items-start gap-3">
            <span
              className="relative grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink font-mono text-[11px] font-medium"
              style={{ background: s.color, color: s.color === 'var(--color-ink)' ? '#fff' : 'var(--color-ink)' }}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div>
              <p className="text-[15px] font-extrabold text-ink">{s.step}</p>
              <p className="text-[13px] text-ink-muted">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  )
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        kicker="Main quests & side quests"
        color="var(--color-sky-soft)"
        title={
          <>
            Things I've{' '}
            <span className="marker" style={{ '--mk': 'var(--color-sky-soft)' } as CSSProperties}>
              built and shipped.
            </span>
          </>
        }
        lead="From agentic medical AI to retrieval systems and security tooling, built in teams and on my own."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const a = ACCENTS[i % ACCENTS.length]
          return (
            <Reveal key={p.name} delay={(i % 3) * 0.08} className={p.featured ? 'md:col-span-2 lg:col-span-3' : ''}>
              <article className={`panel panel-hover h-full p-6 ${p.featured ? 'grid gap-8 md:p-8 lg:grid-cols-[1.35fr_1fr] lg:items-center' : 'flex flex-col'}`}>
                <div className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="sticker" style={{ background: a.soft }}>
                        {p.featured ? '★ featured · ' : ''}
                        {p.kicker}
                      </span>
                      <h3 className={`mt-3 font-semibold leading-tight text-ink ${p.featured ? 'text-[36px] sm:text-[44px]' : 'text-[26px]'}`}>{p.name}</h3>
                    </div>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.name} on GitHub`}
                        className="grid size-10 shrink-0 place-items-center rounded-full border-[2.5px] border-ink bg-white shadow-[2px_2px_0_0_var(--color-ink)] transition-transform hover:-rotate-12"
                      >
                        <ArrowUpRight size={18} strokeWidth={2.6} />
                      </a>
                    )}
                  </div>
                  {p.metric && <Metric value={p.metric.value} label={p.metric.label} color={a.soft} />}
                  <p className={`mt-4 leading-relaxed text-ink-soft ${p.featured ? 'max-w-3xl text-[17px]' : 'text-[15px]'}`}>{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.highlights.map((h) => (
                      <span key={h} className="rounded-full border-2 border-ink px-2.5 py-0.5 text-[12px] font-extrabold text-ink" style={{ background: a.soft }}>
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {p.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
                {p.featured && <Pipeline />}
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        kicker="Story so far"
        color="var(--color-sun-soft)"
        title={
          <>
            Where I've <span className="marker">worked and studied.</span>
          </>
        }
      />
      <ol className="relative space-y-5 pl-10">
        <span className="absolute bottom-2 left-[13px] top-2 w-[3px] rounded-full bg-ink" aria-hidden="true" />
        {experience.map((e, i) => {
          const a = ACCENTS[i % ACCENTS.length]
          return (
            <li key={e.role + e.period} className="relative">
              <span className="absolute -left-10 top-6 size-7 rounded-full border-[2.5px] border-ink" style={{ background: a.solid }} aria-hidden="true" />
              <Reveal delay={i * 0.05}>
                <div className="panel panel-hover p-6">
                  <p className="font-mono text-[12px] text-ink-muted">{e.period}</p>
                  <h3 className="mt-1 text-[21px] font-semibold text-ink">{e.role}</h3>
                  <p className="text-[14px] font-extrabold text-ink-soft">
                    <span className="marker" style={{ '--mk': a.soft } as CSSProperties}>
                      {e.org}
                    </span>
                  </p>
                  <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-ink-soft">{e.detail}</p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function SkillsAndAwards() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            kicker="Inventory"
            color="var(--color-mint-soft)"
            title={
              <>
                What I{' '}
                <span className="marker" style={{ '--mk': 'var(--color-mint-soft)' } as CSSProperties}>
                  work with.
                </span>
              </>
            }
          />
          <Reveal>
            <div className="panel space-y-5 p-6">
              {skills.map((g) => (
                <div key={g.group}>
                  <p className="mb-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-ink-muted">{g.group}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              ))}
              <div>
                <p className="mb-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-ink-muted">Languages</p>
                <div className="flex flex-wrap gap-2">
                  {languages.map((l, i) => (
                    <span key={l.name} className="sticker" style={{ background: ACCENTS[i + 1].soft }}>
                      {l.name} · {l.level}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
        <div>
          <SectionHeading
            kicker="Achievements unlocked"
            color="var(--color-grape-soft)"
            title={
              <>
                Awards{' '}
                <span className="marker" style={{ '--mk': 'var(--color-grape-soft)' } as CSSProperties}>
                  & events.
                </span>
              </>
            }
          />
          <ul className="space-y-4">
            {awards.map((a, i) => (
              <li key={a.title + a.org}>
                <Reveal delay={i * 0.05}>
                  <div className="panel panel-hover flex items-center gap-4 p-4">
                    <span
                      className="grid size-12 shrink-0 place-items-center rounded-2xl border-[2.5px] border-ink text-[22px]"
                      style={{ background: ACCENTS[(i + 2) % ACCENTS.length].soft }}
                      aria-hidden="true"
                    >
                      {AWARD_ICONS[i % AWARD_ICONS.length]}
                    </span>
                    <div>
                      <p className="text-[16px] font-extrabold text-ink">
                        {a.title} {a.year !== '—' && <span className="font-mono text-[12px] font-medium text-ink-muted">· {a.year}</span>}
                      </p>
                      <p className="text-[14px] leading-snug text-ink-soft">{a.org}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-20 pt-6 sm:px-8">
      <Reveal>
        <div
          className="panel relative overflow-hidden px-7 py-14 text-center sm:px-14 sm:py-20"
          style={{ background: 'linear-gradient(135deg, var(--color-pink-soft), var(--color-grape-soft) 50%, var(--color-sky-soft))' }}
        >
          <Star className="floaty absolute left-8 top-8" size={30} color="var(--color-sun)" />
          <Star className="floaty absolute bottom-10 right-10" size={24} color="var(--color-pink)" style={{ animationDelay: '-2s' }} />
          <h2 className="mx-auto max-w-2xl text-[34px] font-semibold leading-[1.1] text-ink sm:text-[50px]">
            Let's build something <span className="marker">cool</span> together!
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-soft">
            I'm looking for AI / ML internships and research collaborations. The fastest way to reach me is email.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Magnet padding={50} magnetStrength={4}>
              <a href={`mailto:${profile.email}`} className="btn" style={{ background: 'var(--color-ink)', color: '#fff' }}>
                <Mail size={17} /> {profile.email}
              </a>
            </Magnet>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
              <Linkedin size={17} /> LinkedIn
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-10 text-[14px] font-bold text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>© {new Date().getFullYear()} Tran Chi Vu · made with ✦ in Hanoi</p>
      <div className="flex gap-5">
        <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-pink">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-pink">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="hover:text-pink">
          Email
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <ClickSpark sparkColor="#ff4fa3" sparkSize={12} sparkRadius={26} sparkCount={10} duration={450} shape="star">
      <a
        href="#research"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Marquee />
        <Stats />
        <Research />
        <Projects />
        <Experience />
        <SkillsAndAwards />
        <Contact />
      </main>
      <Footer />
    </ClickSpark>
  )
}
