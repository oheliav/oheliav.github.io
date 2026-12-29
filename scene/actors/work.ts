import { fade, part, parts, place, show } from "../dom"
import { ramp } from "../math"
import { WORK } from "../timeline"
import type { Actor } from "../types"

const tilt = [-5, 4, -3, 6, -4]

/** All patches float in, each at its own speed. */
export function work(root: HTMLElement): Actor {
  const section = part(root, "work")
  const words = parts(section, "work-words")
  const patches = parts(section, "work-patch")

  return ({ scroll, time, calm }, { height }) => {
    const ahead = WORK - scroll
    const distance = Math.abs(ahead)
    const visible = distance < 1.05
    show(section, visible)
    if (!visible) return

    const shift = -Math.sign(ahead) * Math.max(0, distance - 0.22) ** 1.15 * height * 1.5
    for (const element of words) {
      place(element, 0, shift)
      fade(element, 1 - ramp(0.35, 0.7, distance))
    }
    patches.forEach((patch, i) => {
      const sway = calm ? 0 : Math.sin(time * 0.0009 + i * 1.7) * height * 0.007
      const turn = calm ? 0 : Math.sin(time * 0.0006 + i) * 1.6 + ahead * (i % 2 ? 14 : -14)
      place(patch, 0, shift * (1 + i * 0.12) + sway, `rotate(${tilt[i % tilt.length] + turn}deg)`)
    })
  }
}
