import { fade, part, place, show } from "../dom"
import { ramp } from "../math"
import { HOME } from "../timeline"
import type { Actor } from "../types"

export const endingShown = (scroll: number) => ramp(HOME - 0.75, HOME - 0.12, scroll)

export function ending(root: HTMLElement): Actor {
  const section = part(root, "ending")
  const collaborate = part(section, "collaborate")
  const footer = part(section, "footer")
  const note = part(root, "stand-note")

  return ({ scroll, drop, returning, mouse }, { city, height }) => {
    const shown = endingShown(scroll)
    show(section, shown > 0)
    fade(section, shown)
    place(collaborate, 0, (shown - 1) * height * 0.12)
    place(footer, 0, (1 - shown) * height * 0.12)

    place(note, city.x - mouse.x * 15, city.y + drop - mouse.y * 5)
    fade(note, returning ? ramp(HOME - 0.35, HOME - 0.05, scroll) : 0)
  }
}
