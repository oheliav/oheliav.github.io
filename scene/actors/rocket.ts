import { part, parts, place, show } from "../dom"
import { mix, ramp } from "../math"
import { rocketPose } from "../rocket-pose"
import type { Actor } from "../types"

/** The steel stand stays on the roof, so the flying rocket ends above it. */
const STAND = 20.7

export function rocket(root: HTMLElement): Actor {
  const ship = part(root, "rocket")
  const painted = part(root, "rocket-painted")
  const sketches = parts(root, "rocket-sketch")

  return (frame, layout) => {
    const { scroll, time, age, returning, calm } = frame
    const pose = rocketPose(frame, layout)

    show(ship, pose.visible)
    ship.style.transformOrigin = `${pose.pivot.x}px ${pose.pivot.y}px`
    place(ship, pose.x, pose.y, `scale(${pose.scale})`)

    // How much of the rocket is still a drawing, in percent from the top.
    const opening = mix(100, 39, calm ? 1 : ramp(300, 2100, age))
    const unbuilt = mix(opening, 0, ramp(0.02, 0.6, scroll))
    painted.style.clipPath = `inset(${unbuilt}% 0 ${STAND}% 0)`

    // Three drawings take turns, so the lines look alive.
    const turn = calm ? 0 : Math.floor(time / 190) % sketches.length
    sketches.forEach((sketch, i) => {
      sketch.style.display = i === turn && unbuilt > 0 && !returning ? "" : "none"
      sketch.style.clipPath = `inset(0 0 ${Math.max(STAND, 100 - unbuilt)}% 0)`
    })
  }
}
