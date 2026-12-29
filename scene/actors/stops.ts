import { fade, parts, place, show } from "../dom"
import { ramp } from "../math"
import { stopAt } from "../timeline"
import type { Actor } from "../types"

/** Each stop comes down from above, holds, and leaves below. */
export function stops(root: HTMLElement): Actor {
  const cards = parts(root, "stop")

  return ({ scroll }, { height }) => {
    cards.forEach((card, i) => {
      const ahead = stopAt(i) - scroll
      const distance = Math.abs(ahead)
      const visible = distance < 0.6
      show(card, visible)
      if (!visible) return
      place(card, 0, -Math.sign(ahead) * Math.max(0, distance - 0.24) * height * 1.55)
      fade(card, 1 - ramp(0.3, 0.58, distance))
    })
  }
}
