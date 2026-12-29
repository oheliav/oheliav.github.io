import { fade, part, place, show } from "../dom"
import { ramp } from "../math"
import { TURN } from "../timeline"
import type { Actor } from "../types"

/** Nearer layers move more, with the mouse and with the climb. */
const layers = [
  { name: "city-far", speed: 0.82, mouseX: 4, mouseY: 2, scale: 1.008 },
  { name: "city-mid", speed: 0.92, mouseX: 8, mouseY: 3, scale: 1.016 },
  { name: "city-roof", speed: 1, mouseX: 15, mouseY: 5, scale: 1.032 },
  { name: "lights-far", speed: 0.82, mouseX: 4, mouseY: 2, scale: 1.008, night: true },
  { name: "lights-mid", speed: 0.92, mouseX: 8, mouseY: 3, scale: 1.016, night: true },
]

export function city(root: HTMLElement): Actor {
  const drawn = layers.map((layer) => ({ ...layer, element: part(root, layer.name) }))
  const night = part(root, "night")

  return ({ scroll, drop, returning, mouse }, { city, height }) => {
    const inView = drop < height * 1.3
    for (const { element, speed, mouseX, mouseY, scale, night: nightOnly } of drawn) {
      show(element, inView && (returning || !nightOnly))
      place(element, city.x - mouse.x * mouseX, city.y + drop * speed - mouse.y * mouseY, `scale(${scale})`)
    }
    fade(night, returning ? ramp(TURN, TURN + 0.45, scroll) : 0)
  }
}
