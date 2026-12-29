import { stops } from "@/content/stops"
import { part, place, show } from "../dom"
import { stopAt } from "../timeline"
import type { Actor } from "../types"

const screensUntil = (name: "satellite" | "moon", scroll: number) => {
  const index = stops.findIndex((stop) => stop.scenery === name)
  return index < 0 ? Infinity : stopAt(index) - scroll
}

/** Things that pass by behind the stops. */
export function scenery(root: HTMLElement): Actor {
  const satellite = part(root, "satellite")
  const moon = part<SVGSVGElement>(root, "moon")

  return ({ scroll, time, calm }, { width, height, portrait }) => {
    const toSatellite = screensUntil("satellite", scroll)
    const satelliteNear = Math.abs(toSatellite) < 1.2
    show(satellite, satelliteNear)
    if (satelliteNear) {
      const x = width * (portrait ? 0.04 : 0.46) - toSatellite * width * 0.05
      const y = height * (portrait ? 0.5 : 0.13) - toSatellite * height * 0.95
      const float = calm ? 0 : Math.sin(time * 0.0008) * 6
      place(satellite, x, y + float, `rotate(${-7 + toSatellite * 5}deg)`)
    }

    const toMoon = screensUntil("moon", scroll)
    const moonNear = Math.abs(toMoon) < 1.6
    show(moon, moonNear)
    if (moonNear) {
      place(moon, width * (portrait ? -0.12 : 0.45), height * (portrait ? 0.52 : 0.04) - toMoon * height * 0.7)
    }
  }
}
