import { HOME, LIFTOFF, TURN } from "./timeline"

/** The city is back in place a little before the page ends. */
const LANDED = HOME - 0.22

/** Screens climbed after `scroll` screens. Starts slow, then keeps a steady speed. */
const climbed = (scroll: number) => {
  const t = Math.max(0, scroll - LIFTOFF)
  return t < 1 ? 0.62 * t * t : 0.62 + 1.24 * (t - 1)
}

/** Screens left above the roof on the way home. Slows down before landing. */
const above = (scroll: number) => {
  const t = Math.max(0, LANDED - scroll)
  return 1.15 * t * t + 0.35 * t
}

export function camera(scroll: number, height: number) {
  const returning = scroll > TURN
  if (!returning) {
    const drop = climbed(scroll) * height
    return { returning, drop, skyDrop: drop }
  }
  // The city jumps closer while it is out of view, so the way home is short. The sky must not jump.
  return {
    returning,
    drop: above(scroll) * height,
    skyDrop: (climbed(TURN) - above(TURN) + above(scroll)) * height,
  }
}
