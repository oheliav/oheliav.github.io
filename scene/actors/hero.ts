import { fade, part, place, show } from "../dom"
import { ramp } from "../math"
import type { Actor } from "../types"

/** The name, and the notes that point at the towers. */
export function hero(root: HTMLElement): Actor {
  const name = part(root, "name")
  const notes = part(root, "tower-notes")

  return ({ scroll, drop, returning, age, mouse, calm }, { city, height }) => {
    show(name, !returning && drop < height * 1.1)
    place(name, -mouse.x * 2, drop * 0.93)

    place(notes, city.x - mouse.x * 15, city.y + drop - mouse.y * 5)
    fade(notes, returning ? 0 : (1 - ramp(0.25, 0.6, scroll)) * (calm ? 1 : ramp(1700, 2500, age)))
  }
}
