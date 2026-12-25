import { useEffect, useRef, useState } from 'react'
import critHitPng from '../assets/fx/crit-hit.png'
import critHitJson from '../assets/fx/crit-hit.json'
import hurtHitPng from '../assets/fx/hurt-hit.png'
import hurtHitJson from '../assets/fx/hurt-hit.json'
import plasmaPng from '../assets/fx/plasma-explosion.png'
import plasmaJson from '../assets/fx/plasma-explosion.json'
import slashPng from '../assets/fx/sword-slash.png'
import slashJson from '../assets/fx/sword-slash.json'

/** Aseprite-style sheet JSON as exported by pixelfx (`render.mjs --sheet`). */
interface SheetJson {
  frames: { frame: { x: number; y: number; w: number; h: number }; duration: number }[]
  meta: { size: { w: number; h: number } }
}

interface FxDef {
  image: string
  sheet: SheetJson
  /** Pixel inside a frame that lands on the anchor point (the effect's visual core). */
  focus: readonly [x: number, y: number]
}

/** Pixel-art VFX from pixelfx (MIT, see THIRD_PARTY_NOTICES.md). */
export const FX = {
  slash: { image: slashPng, sheet: slashJson, focus: [60, 60] },
  crit: { image: critHitPng, sheet: critHitJson, focus: [88, 82] },
  hurt: { image: hurtHitPng, sheet: hurtHitJson, focus: [64, 50] },
  defeat: { image: plasmaPng, sheet: plasmaJson, focus: [112, 100] },
} satisfies Record<string, FxDef>

export type FxName = keyof typeof FX

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

interface Props {
  name: FxName
  /** Anchor position inside the positioned parent, as CSS lengths. */
  left: string
  top: string
  onDone?: () => void
}

/** Plays a pixelfx sprite sheet once, centred on (left, top), then calls onDone. */
export default function SpriteFx({ name, left, top, onDone }: Props) {
  const def: FxDef = FX[name]
  const { frames, meta } = def.sheet
  const [index, setIndex] = useState(0)
  const done = useRef(onDone)
  done.current = onDone

  useEffect(() => {
    if (prefersReducedMotion()) {
      done.current?.()
      return
    }
    const ends: number[] = []
    let total = 0
    for (const f of frames) ends.push((total += f.duration))
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = now - start
      if (t >= total) {
        done.current?.()
        return
      }
      let i = 0
      while (ends[i] <= t) i++
      setIndex(i)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [frames])

  if (prefersReducedMotion()) return null
  const { x, y, w, h } = frames[index].frame

  return (
    <div className="sprite-fx" style={{ left, top }} aria-hidden>
      <div
        className="sprite-fx-frame"
        style={{
          left: -def.focus[0],
          top: -def.focus[1],
          width: w,
          height: h,
          backgroundImage: `url(${def.image})`,
          backgroundSize: `${meta.size.w}px ${meta.size.h}px`,
          backgroundPosition: `${-x}px ${-y}px`,
        }}
      />
    </div>
  )
}
