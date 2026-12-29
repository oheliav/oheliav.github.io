import { mix, ramp } from "./math"
import { IGNITION, WORK } from "./timeline"
import type { Frame, Layout } from "./types"

/** The rocket picture's box inside the city picture, from 0 to 1. Matches rocket.module.css. */
const BOX = { x: 0.71528, y: 0.19938, width: 0.14757, height: 0.78148 }
/** The part of the box above the steel stand. */
const NOZZLE = 0.785

/** Where the rocket is. The rocket picture and its smoke both read this, so they stay together. */
export function rocketPose({ scroll, time, mouse, calm }: Frame, { width, height, portrait, city }: Layout) {
  const flying = ramp(0.8, 1.9, scroll)
  const burning = scroll > IGNITION
  const gone = ramp(WORK - 1.15, WORK - 0.35, scroll) * height * 1.6

  // The point the rocket shrinks around, inside the city picture.
  const pivot = {
    x: (BOX.x + BOX.width / 2) * city.width,
    y: (BOX.y + BOX.height * 0.4) * city.height,
  }
  const nudge = 1 + 0.032 * (1 - flying)
  const scale = mix(1, portrait ? 0.46 : 0.7, flying) * nudge

  const shake = burning && !calm ? (Math.sin(time * 0.09) + Math.sin(time * 0.131)) * mix(1.5, 0.6, flying) : 0
  const targetX = portrait ? width * 0.8 - (city.x + pivot.x) : 0
  const targetY = height * (portrait ? 0.8 : 0.5) - (city.y + pivot.y)
  const strain = ramp(0.7, 0.95, scroll) * (1 - flying) * height * 0.02
  const bob = calm ? 0 : Math.sin(time * 0.0011) * flying * 7

  const x = city.x + targetX * flying + shake - mouse.x * 15 * (1 - flying)
  const y = city.y + targetY * flying + bob - strain - gone - mouse.y * 5 * (1 - flying)

  return {
    x,
    y,
    scale,
    pivot,
    flying,
    burning,
    visible: gone < height * 1.55,
    nozzle: {
      x: x + pivot.x,
      y: y + pivot.y + ((BOX.y + BOX.height * NOZZLE) * city.height - pivot.y) * scale,
    },
  }
}
