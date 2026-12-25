import { useEffect, useRef, useState } from 'react'
import combatBg from '../assets/combat-bg.png'
import heroArt from '../assets/hero.png'
import { BOSS_ART } from '../game/bestiary'
import type { BossEncounter } from '../game/encounters'
import SpriteFx, { type FxName } from './SpriteFx'

type Side = 'hero' | 'foe'

interface Beat {
  /** How long this beat stays on screen before the next one, in ms. */
  hold: number
  caption: (boss: BossEncounter) => string
  tone: 'info' | 'win' | 'lose'
  fx?: { name: FxName; on: Side }
  damage?: number | 'rest'
  heal?: number
  uptimeLost?: number
}

/** One scripted fight, replayed against each boss in turn. HP: 100 → 65 → 73 → 43 → 0. */
const BEATS: Beat[] = [
  { hold: 1400, tone: 'info', caption: (b) => `${b.name} appears! ${b.threatType}` },
  {
    hold: 1600,
    tone: 'win',
    caption: () => 'Right trade-off · Critical hit! −35 HP',
    fx: { name: 'crit', on: 'foe' },
    damage: 35,
  },
  {
    hold: 1600,
    tone: 'lose',
    caption: () => 'Wrong call · Outage spike! Uptime −0.30% · Boss +8 HP',
    fx: { name: 'hurt', on: 'hero' },
    heal: 8,
    uptimeLost: 0.3,
  },
  {
    hold: 1500,
    tone: 'win',
    caption: () => 'Fix with a hint · Hit! −30 HP',
    fx: { name: 'slash', on: 'foe' },
    damage: 30,
  },
  {
    hold: 600,
    tone: 'win',
    caption: () => 'Final blow · Critical hit! −43 HP',
    fx: { name: 'crit', on: 'foe' },
    damage: 'rest',
  },
  {
    hold: 2200,
    tone: 'win',
    caption: () => 'Incident contained.',
    fx: { name: 'defeat', on: 'foe' },
  },
]

const MAX_HP = 100
const START_UPTIME = 99.95

interface DemoState {
  bossIndex: number
  step: number
  hp: number
  uptime: number
}

interface ActiveFx {
  id: number
  name: FxName
  on: Side
}

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** A self-playing mini fight for the home page: hero vs. each boss in turn. */
export default function DemoStrip({ bosses }: { bosses: BossEncounter[] }) {
  const [state, setState] = useState<DemoState>({
    bossIndex: 0,
    step: 0,
    hp: MAX_HP,
    uptime: START_UPTIME,
  })
  const [fx, setFx] = useState<ActiveFx[]>([])
  const fxSeq = useRef(0)
  const [still] = useState(reducedMotion)

  const boss = bosses[state.bossIndex % bosses.length]

  useEffect(() => {
    if (still || bosses.length === 0) return
    const timer = window.setTimeout(() => {
      const nextStep = state.step + 1
      if (nextStep >= BEATS.length) {
        setState((s) => ({
          bossIndex: (s.bossIndex + 1) % bosses.length,
          step: 0,
          hp: MAX_HP,
          uptime: START_UPTIME,
        }))
        return
      }
      const beat = BEATS[nextStep]
      setState((s) => ({
        ...s,
        step: nextStep,
        hp:
          beat.damage === 'rest'
            ? 0
            : Math.min(MAX_HP, Math.max(0, s.hp - (beat.damage ?? 0) + (beat.heal ?? 0))),
        uptime: +(s.uptime - (beat.uptimeLost ?? 0)).toFixed(2),
      }))
      if (beat.fx) {
        const { name, on } = beat.fx
        setFx((list) => [...list, { id: ++fxSeq.current, name, on }])
      }
    }, BEATS[state.step].hold)
    return () => window.clearTimeout(timer)
  }, [state.step, state.bossIndex, still, bosses.length])

  if (!boss) return null

  const beat = BEATS[state.step]
  const defeated = state.hp <= 0
  const fxOn = (side: Side) =>
    fx
      .filter((f) => f.on === side)
      .map((f) => (
        <SpriteFx
          key={f.id}
          name={f.name}
          left="50%"
          top={side === 'hero' ? '45%' : '55%'}
          onDone={() => setFx((list) => list.filter((x) => x.id !== f.id))}
        />
      ))

  return (
    <section
      className="demo-strip"
      style={{ backgroundImage: `url(${combatBg})` }}
      aria-label="Demo fight: answer system design questions to damage incident bosses"
    >
      <div className="demo-vignette" aria-hidden />
      <span className="demo-chip" aria-hidden>
        Demo fight
      </span>

      <div className="demo-fighter demo-hero" aria-hidden>
        <img src={heroArt} alt="" />
        <div className="uptime-chip">Uptime {state.uptime.toFixed(2)}%</div>
        {fxOn('hero')}
      </div>

      <div className={`demo-fighter demo-foe ${defeated ? 'defeated' : ''}`} aria-hidden>
        <div className="enemy-plate">
          <span className="enemy-name">{boss.name}</span>
          <div className="hp-track">
            <div className="hp-fill" style={{ width: `${state.hp}%` }} />
          </div>
          <span className="hp-label">
            {state.hp}/{MAX_HP}
          </span>
        </div>
        <img key={boss.id} src={BOSS_ART[boss.artKey]} alt="" />
        {fxOn('foe')}
      </div>

      <p className={`demo-caption ${beat.tone}`} aria-hidden>
        {beat.caption(boss)}
      </p>
    </section>
  )
}
